#!/usr/bin/env python3
"""Sync canonical core, principle, and shared reference files into each skill directory."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REF_PATH_RE = re.compile(r"`(references/[A-Za-z0-9_./-]+\.md)`")
FENCE_RE = re.compile(r"^\s*(```|~~~)")


def lines_outside_fences(text: str) -> str:
    """Return markdown lines outside fenced code blocks."""
    kept: list[str] = []
    active_fence: str | None = None
    for line in text.splitlines():
        match = FENCE_RE.match(line)
        if match:
            marker = match.group(1)
            if active_fence is None:
                active_fence = marker
            elif active_fence == marker:
                active_fence = None
            continue
        if active_fence is None:
            kept.append(line)
    return "\n".join(kept)


def strip_frontmatter(text: str) -> str:
    """Return markdown body after YAML frontmatter if present."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return text
    for idx, line in enumerate(lines[1:], start=1):
        if line.strip() == "---":
            return "\n".join(lines[idx + 1 :])
    return text

SHARED_SKILL_REFS: dict[str, tuple[str, Path]] = {
    "references/DECISION-SURFACE.md": ("materialize", Path("skills/materialize/references/DECISION-SURFACE.md")),
    "references/NUMBER-AUDIT.md": ("diagnose", Path("skills/diagnose/references/NUMBER-AUDIT.md")),
}


def resolve_canonical_source(root: Path, skill_name: str, ref_rel: str) -> Path | None:
    """Return the canonical source path for a synced reference, or None if skill-authored."""
    if ref_rel == "references/KERNEL.md":
        return root / "core" / "KERNEL.md"
    if ref_rel == "references/MEMORY-SCHEMAS.md":
        return root / "core" / "MEMORY-SCHEMAS.md"
    if ref_rel.startswith("references/principles/"):
        filename = ref_rel.removeprefix("references/principles/")
        if "/" not in filename:
            return root / "principles" / filename
    if ref_rel in SHARED_SKILL_REFS:
        owner, rel_source = SHARED_SKILL_REFS[ref_rel]
        if skill_name != owner:
            return root / rel_source
    return None


def is_managed_target(skill_name: str, rel_posix: str) -> bool:
    """Return True if a file under skills/<name>/references/ is managed by this sync script."""
    if rel_posix in ("references/KERNEL.md", "references/MEMORY-SCHEMAS.md"):
        return True
    if rel_posix.startswith("references/principles/"):
        return True
    if rel_posix in SHARED_SKILL_REFS and SHARED_SKILL_REFS[rel_posix][0] != skill_name:
        return True
    return False


def compute_expected_sync_map(root: Path, skill_dir: Path) -> dict[Path, Path]:
    """Compute {dest_path: canonical_source_path} needed by a single skill."""
    skill_name = skill_dir.name
    seed_files: list[Path] = []
    skill_md = skill_dir / "SKILL.md"
    if skill_md.is_file():
        seed_files.append(skill_md)

    refs_dir = skill_dir / "references"
    if refs_dir.is_dir():
        for existing in sorted(refs_dir.rglob("*.md")):
            rel_posix = existing.relative_to(skill_dir).as_posix()
            if not is_managed_target(skill_name, rel_posix):
                seed_files.append(existing)

    expected: dict[Path, Path] = {}
    scanned_sources: set[Path] = set()
    queue: list[Path] = list(seed_files)

    while queue:
        src = queue.pop(0)
        if src in scanned_sources or not src.is_file():
            continue
        scanned_sources.add(src)
        raw_text = src.read_text(encoding="utf-8")
        if src.name == "SKILL.md":
            raw_text = strip_frontmatter(raw_text)
        text = lines_outside_fences(raw_text)
        for match in REF_PATH_RE.finditer(text):
            ref_rel = match.group(1)
            canonical = resolve_canonical_source(root, skill_name, ref_rel)
            if canonical is None:
                continue
            dest = skill_dir / ref_rel
            if dest not in expected:
                expected[dest] = canonical
                queue.append(canonical)
            if ref_rel == "references/principles/REGISTRY.md":
                for mod in sorted((root / "principles").glob("*.md")):
                    mod_dest = skill_dir / "references" / "principles" / mod.name
                    if mod_dest not in expected:
                        expected[mod_dest] = mod
                        queue.append(mod)

    return expected


def sync_repo(root: Path = ROOT, check_only: bool = False) -> list[str]:
    """Sync all skills or check for drift; return list of drift/error messages."""
    issues: list[str] = []
    skills_root = root / "skills"
    if not skills_root.is_dir():
        return ["skills/: missing skills directory"]

    for skill_dir in sorted(p for p in skills_root.iterdir() if p.is_dir()):
        skill_name = skill_dir.name
        expected = compute_expected_sync_map(root, skill_dir)

        for dest, source in sorted(expected.items()):
            rel_dest = dest.relative_to(root).as_posix()
            if not source.is_file():
                issues.append(f"{rel_dest}: missing canonical source {source.relative_to(root).as_posix()}")
                continue
            src_bytes = source.read_bytes()
            if not dest.is_file() or dest.read_bytes() != src_bytes:
                if check_only:
                    status = "missing" if not dest.is_file() else "out of sync"
                    issues.append(f"{rel_dest}: {status} with {source.relative_to(root).as_posix()}")
                else:
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    dest.write_bytes(src_bytes)

        refs_dir = skill_dir / "references"
        if refs_dir.is_dir():
            for existing in sorted(refs_dir.rglob("*.md")):
                rel_posix = existing.relative_to(skill_dir).as_posix()
                if is_managed_target(skill_name, rel_posix) and existing not in expected:
                    rel_existing = existing.relative_to(root).as_posix()
                    if check_only:
                        issues.append(f"{rel_existing}: stale synced reference no longer referenced by {skill_name}")
                    else:
                        existing.unlink()
            principles_dir = refs_dir / "principles"
            if principles_dir.is_dir() and not any(principles_dir.iterdir()):
                if not check_only:
                    principles_dir.rmdir()

    return issues


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync shared references into self-contained skills.")
    parser.add_argument("--check", action="store_true", help="Verify bundled references are in sync without writing")
    parser.add_argument("--root", type=Path, default=ROOT, help="Repository root path")
    args = parser.parse_args(argv)

    root = args.root.resolve()
    issues = sync_repo(root, check_only=args.check)
    if issues:
        for item in issues:
            print(f"SYNC ERROR: {item}", file=sys.stderr)
        print(f"Sync check FAILED with {len(issues)} issue(s). Run: python3 scripts/sync_skills.py", file=sys.stderr)
        return 1

    if args.check:
        print("Sync check PASS: all bundled skill references match canonical sources.")
    else:
        print("Synced bundled references across all skills.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
