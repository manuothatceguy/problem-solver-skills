#!/usr/bin/env python3
"""Validate structure, links, invocation parity, and anti-slop rules for problem-solver-skills."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

_SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)

from sync_skills import lines_outside_fences, sync_repo

ROOT = Path(__file__).resolve().parents[1]

KERNEL_MAX_BYTES = 2800
SKILL_MAX_BYTES = 14000
EXPECTED_USER_INVOKED = 18
EXPECTED_MODEL_INVOKED = 8
MIN_PRINCIPLES = 13

MANDATORY_H2_SECTIONS = (
    "## Mandate",
    "## Entry Gate",
    "## AI Responsibilities",
    "## Protocol",
    "## Output Contract",
    "## Failure and Exit Criteria",
)

BANNED_SLOP_PATTERNS = (
    re.compile(r"\bdelve\b", re.IGNORECASE),
    re.compile(r"\btapestry\b", re.IGNORECASE),
    re.compile(r"\bvibrant\b", re.IGNORECASE),
    re.compile(r"\bpivotal\b", re.IGNORECASE),
    re.compile(r"\bmultifaceted\b", re.IGNORECASE),
    re.compile(r"\bfurthermore\b", re.IGNORECASE),
    re.compile(r"\bmoreover\b", re.IGNORECASE),
    re.compile(r"\butilize\b", re.IGNORECASE),
    re.compile(r"\bseamless(?:ly)?\b", re.IGNORECASE),
    re.compile(r"i hope this helps", re.IGNORECASE),
    re.compile(r"—"),
)

REQUIRED_BANLIST_ITEMS = (
    "arrows on every button",
    "little dots between words",
    "overusing eyebrows",
    "cream backgrounds",
    "one italic word in the headline",
    "sparkle icons",
    "everything in a card",
    'the word "quiet"',
    "numbered sections",
    "pulsing green dots",
    "blurry glows behind the hero",
    "instrument serif",
    "colored left borders",
    "three icon cards in a row",
    "pills above the headline",
    'the word "real"',
    "made-up stats",
    "two-word sentences",
    "sections fading on scroll",
    "dithering",
)

LINK_RE = re.compile(r"\[[^\]]*\]\(([^)]+)\)")
REF_PATH_RE = re.compile(r"`(references/[A-Za-z0-9_./-]+\.md)`")
PARENT_PATH_RE = re.compile(r"(?:^|[\s(`\"'])\.\./")
HEADER_RE = re.compile(r"^##\s+.+$", re.MULTILINE)


def parse_frontmatter(text: str) -> tuple[dict[str, str], str] | None:
    """Parse flat YAML frontmatter keys and return (fields, body)."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return None
    end_idx = None
    for idx, line in enumerate(lines[1:], start=1):
        if line.strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        return None
    fields: dict[str, str] = {}
    for line in lines[1:end_idx]:
        match = re.match(r"^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$", line)
        if match:
            fields[match.group(1)] = match.group(2).strip().strip("\"'")
    body = "\n".join(lines[end_idx + 1 :])
    return fields, body


def check_relative_links(md_path: Path, root: Path, content: str | None = None) -> list[str]:
    """Ensure every local markdown link outside code fences resolves inside root."""
    text = content if content is not None else md_path.read_text(encoding="utf-8")
    body = lines_outside_fences(text)
    errors: list[str] = []
    for match in LINK_RE.finditer(body):
        raw_target = match.group(1).strip().split("#", 1)[0].strip()
        if not raw_target:
            continue
        if re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", raw_target) or raw_target.startswith("//"):
            continue
        resolved = (md_path.parent / raw_target).resolve()
        try:
            resolved.relative_to(root.resolve())
        except ValueError:
            errors.append(f"{md_path.relative_to(root)}: link {raw_target} escapes repo root")
            continue
        if not resolved.exists():
            errors.append(f"{md_path.relative_to(root)}: broken relative link {raw_target}")
    return errors


def check_no_relative_links(md_path: Path, root: Path, content: str | None = None) -> list[str]:
    """Forbid relative markdown links and parent-directory paths inside portable skill/core/principle files."""
    text = content if content is not None else md_path.read_text(encoding="utf-8")
    body = lines_outside_fences(text)
    rel = md_path.relative_to(root).as_posix()
    errors: list[str] = []
    for match in LINK_RE.finditer(body):
        raw_target = match.group(1).strip().split("#", 1)[0].strip()
        if not raw_target:
            continue
        if re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", raw_target) or raw_target.startswith("//"):
            continue
        errors.append(f"{rel}: relative markdown link '{raw_target}' is forbidden in self-contained skill files")
    if PARENT_PATH_RE.search(body):
        errors.append(f"{rel}: parent-directory path '../' is forbidden in self-contained skill files")
    return errors


def check_local_references(md_path: Path, skill_dir: Path, root: Path, content: str | None = None) -> list[str]:
    """Ensure every backticked references/*.md path exists inside the skill directory."""
    text = content if content is not None else md_path.read_text(encoding="utf-8")
    body = lines_outside_fences(text)
    rel = md_path.relative_to(root).as_posix()
    errors: list[str] = []
    for match in REF_PATH_RE.finditer(body):
        ref_rel = match.group(1)
        resolved = (skill_dir / ref_rel).resolve()
        try:
            resolved.relative_to(skill_dir.resolve())
        except ValueError:
            errors.append(f"{rel}: reference path '{ref_rel}' escapes skill directory")
            continue
        if not resolved.is_file():
            errors.append(f"{rel}: missing bundled reference '{ref_rel}'")
    return errors


def check_unreferenced_local_references(skill_dir: Path, root: Path) -> list[str]:
    """Ensure every local reference file (excluding synced principles) is reachable from SKILL.md."""
    refs_dir = skill_dir / "references"
    skill_md = skill_dir / "SKILL.md"
    if not refs_dir.is_dir() or not skill_md.is_file():
        return []

    refs_root = refs_dir.resolve()
    reachable: set[Path] = set()
    visited: set[Path] = set()
    queue: list[Path] = [skill_md.resolve()]

    while queue:
        current = queue.pop(0)
        if current in visited or not current.is_file():
            continue
        visited.add(current)
        raw_text = current.read_text(encoding="utf-8")
        if current == skill_md.resolve():
            parsed = parse_frontmatter(raw_text)
            raw_text = parsed[1] if parsed is not None else raw_text
        body = lines_outside_fences(raw_text)
        for match in REF_PATH_RE.finditer(body):
            resolved = (skill_dir / match.group(1)).resolve()
            try:
                resolved.relative_to(refs_root)
            except ValueError:
                continue
            if resolved.is_file() and resolved not in reachable:
                reachable.add(resolved)
                queue.append(resolved)

    errors: list[str] = []
    for ref_md in sorted(refs_dir.rglob("*.md")):
        skill_rel = ref_md.relative_to(skill_dir).as_posix()
        if skill_rel.startswith("references/principles/"):
            continue
        if ref_md.resolve() not in reachable:
            rel = ref_md.relative_to(root).as_posix()
            errors.append(f"{rel}: unreferenced local reference not linked from SKILL.md or reachable references")
    return errors


def check_slop_words(md_path: Path, root: Path, text: str) -> list[str]:
    """Fail if any banned AI-slop phrase leaks into protected markdown files."""
    rel = md_path.relative_to(root).as_posix()
    if rel in ("CREDITS.md", "skills/unslop/references/BANLIST.md"):
        return []
    errors: list[str] = []
    for pattern in BANNED_SLOP_PATTERNS:
        if pattern.search(text):
            errors.append(f"{rel}: contains banned slop term matching /{pattern.pattern}/")
    return errors


def validate_kernel(root: Path) -> list[str]:
    """Validate core/KERNEL.md presence and byte budget."""
    kernel = root / "core" / "KERNEL.md"
    if not kernel.is_file():
        return ["core/KERNEL.md: missing kernel file"]
    raw = kernel.read_bytes()
    errors: list[str] = []
    if len(raw) > KERNEL_MAX_BYTES:
        errors.append(f"core/KERNEL.md: {len(raw)} bytes exceeds {KERNEL_MAX_BYTES}-byte limit")
    text = raw.decode("utf-8")
    errors.extend(check_no_relative_links(kernel, root, text))
    errors.extend(check_slop_words(kernel, root, text))
    return errors


def validate_principles(root: Path) -> list[str]:
    """Validate principles/REGISTRY.md coverage and principle modules."""
    pdir = root / "principles"
    registry = pdir / "REGISTRY.md"
    if not registry.is_file():
        return ["principles/REGISTRY.md: missing registry"]
    reg_text = registry.read_text(encoding="utf-8")
    errors: list[str] = []
    errors.extend(check_no_relative_links(registry, root, reg_text))
    errors.extend(check_slop_words(registry, root, reg_text))

    modules = sorted(p for p in pdir.glob("*.md") if p.name != "REGISTRY.md")
    if len(modules) < MIN_PRINCIPLES:
        errors.append(f"principles/: expected at least {MIN_PRINCIPLES} modules, found {len(modules)}")

    for mod in modules:
        if mod.name not in reg_text:
            errors.append(f"principles/{mod.name}: orphan principle not listed in REGISTRY.md")
        mod_text = mod.read_text(encoding="utf-8")
        errors.extend(check_no_relative_links(mod, root, mod_text))
        errors.extend(check_slop_words(mod, root, mod_text))
    return errors


def validate_openai_yaml(yaml_path: Path, expect_user_invoked: bool, rel_prefix: str) -> list[str]:
    """Validate openai.yaml fields and invocation parity with SKILL.md."""
    if not yaml_path.is_file():
        return [f"{rel_prefix}/agents/openai.yaml: missing file"]
    text = yaml_path.read_text(encoding="utf-8")
    errors: list[str] = []
    if not re.search(r"^\s*display_name:\s*\".+\"", text, re.MULTILINE):
        errors.append(f"{rel_prefix}/agents/openai.yaml: missing interface.display_name")
    if not re.search(r"^\s*short_description:\s*\".+\"", text, re.MULTILINE):
        errors.append(f"{rel_prefix}/agents/openai.yaml: missing interface.short_description")
    has_false_policy = bool(re.search(r"^\s*allow_implicit_invocation:\s*false\b", text, re.MULTILINE))
    if expect_user_invoked != has_false_policy:
        errors.append(
            f"{rel_prefix}/agents/openai.yaml: invocation policy parity mismatch "
            f"(SKILL.md user_invoked={expect_user_invoked}, allow_implicit_invocation_false={has_false_policy})"
        )
    return errors


def validate_skill_dir(skill_dir: Path, root: Path) -> tuple[list[str], bool]:
    """Validate a single skills/<name> folder and report whether it is user-invoked."""
    rel_prefix = skill_dir.relative_to(root).as_posix()
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.is_file():
        return [f"{rel_prefix}: missing SKILL.md"], False

    raw = skill_md.read_bytes()
    text = raw.decode("utf-8")
    errors: list[str] = []

    if len(raw) > SKILL_MAX_BYTES:
        errors.append(f"{rel_prefix}/SKILL.md: {len(raw)} bytes exceeds {SKILL_MAX_BYTES}-byte limit")

    parsed = parse_frontmatter(text)
    if parsed is None:
        return [f"{rel_prefix}/SKILL.md: invalid or missing YAML frontmatter"], False

    fields, body = parsed
    if fields.get("name") != skill_dir.name:
        errors.append(f"{rel_prefix}/SKILL.md: frontmatter name '{fields.get('name')}' != '{skill_dir.name}'")
    if not fields.get("description"):
        errors.append(f"{rel_prefix}/SKILL.md: frontmatter requires non-empty description")

    user_invoked = fields.get("disable-model-invocation") == "true"

    headers = {h.strip() for h in HEADER_RE.findall(body)}
    for required_h2 in MANDATORY_H2_SECTIONS:
        if required_h2 not in headers:
            errors.append(f"{rel_prefix}/SKILL.md: missing mandatory section '{required_h2}'")

    if "references/KERNEL.md" not in body:
        errors.append(f"{rel_prefix}/SKILL.md: must reference references/KERNEL.md")

    errors.extend(check_no_relative_links(skill_md, root, text))
    errors.extend(check_local_references(skill_md, skill_dir, root, text))
    errors.extend(check_slop_words(skill_md, root, text))
    errors.extend(validate_openai_yaml(skill_dir / "agents" / "openai.yaml", user_invoked, rel_prefix))

    refs_dir = skill_dir / "references"
    if refs_dir.is_dir():
        for ref_md in sorted(refs_dir.rglob("*.md")):
            ref_text = ref_md.read_text(encoding="utf-8")
            errors.extend(check_no_relative_links(ref_md, root, ref_text))
            errors.extend(check_local_references(ref_md, skill_dir, root, ref_text))
            errors.extend(check_slop_words(ref_md, root, ref_text))
        errors.extend(check_unreferenced_local_references(skill_dir, root))

    return errors, user_invoked


def validate_special_contracts(root: Path) -> list[str]:
    """Validate domain-specific contracts on unslop BANLIST and checkpoint."""
    errors: list[str] = []
    banlist = root / "skills" / "unslop" / "references" / "BANLIST.md"
    if not banlist.is_file():
        errors.append("skills/unslop/references/BANLIST.md: missing file")
    else:
        btext = banlist.read_text(encoding="utf-8").lower()
        for item in REQUIRED_BANLIST_ITEMS:
            if item not in btext:
                errors.append(f"skills/unslop/references/BANLIST.md: missing required item '{item}'")

    checkpoint = root / "skills" / "checkpoint" / "SKILL.md"
    if checkpoint.is_file():
        ctext = checkpoint.read_text(encoding="utf-8")
        if "Top 5" not in ctext or "Bottom 3" not in ctext:
            errors.append("skills/checkpoint/SKILL.md: must specify both 'Top 5' and 'Bottom 3'")
    return errors


def validate_all(root: Path = ROOT) -> list[str]:
    """Run all repository validations and return a flat list of errors."""
    errors: list[str] = []
    errors.extend(validate_kernel(root))
    errors.extend(validate_principles(root))

    skills_root = root / "skills"
    if not skills_root.is_dir():
        return errors + ["skills/: missing skills directory"]

    skill_dirs = sorted(p for p in skills_root.iterdir() if p.is_dir())
    user_count = 0
    model_count = 0
    for sdir in skill_dirs:
        serrs, is_user = validate_skill_dir(sdir, root)
        errors.extend(serrs)
        if is_user:
            user_count += 1
        else:
            model_count += 1

    if user_count != EXPECTED_USER_INVOKED or model_count != EXPECTED_MODEL_INVOKED:
        errors.append(
            f"skills/: expected {EXPECTED_USER_INVOKED} user-invoked and {EXPECTED_MODEL_INVOKED} model-invoked skills, "
            f"found user={user_count}, model={model_count}"
        )

    for md in sorted(root.glob("*.md")):
        text = md.read_text(encoding="utf-8")
        errors.extend(check_relative_links(md, root, text))
        errors.extend(check_slop_words(md, root, text))

    for md in sorted((root / "core").glob("*.md")):
        if md.name == "KERNEL.md":
            continue
        text = md.read_text(encoding="utf-8")
        errors.extend(check_no_relative_links(md, root, text))
        errors.extend(check_slop_words(md, root, text))

    errors.extend(sync_repo(root, check_only=True))
    errors.extend(validate_special_contracts(root))
    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate problem-solver-skills repository.")
    parser.add_argument("--all", action="store_true", help="Run full repository validation")
    parser.add_argument("--root", type=Path, default=ROOT, help="Repository root path")
    args = parser.parse_args(argv)

    if not args.all:
        parser.print_help()
        return 2

    root = args.root.resolve()
    errors = validate_all(root)
    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        print(f"Validation FAILED with {len(errors)} error(s).", file=sys.stderr)
        return 1

    kernel_bytes = (root / "core" / "KERNEL.md").stat().st_size
    skill_count = sum(1 for p in (root / "skills").iterdir() if p.is_dir())
    principle_count = sum(1 for p in (root / "principles").glob("*.md") if p.name != "REGISTRY.md")
    print(
        f"Validation PASS: {skill_count} skills ({EXPECTED_USER_INVOKED} user / {EXPECTED_MODEL_INVOKED} model), "
        f"{principle_count} principles, kernel={kernel_bytes}B, 0 broken links, 0 parity errors, 0 slop leaks."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
