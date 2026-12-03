import importlib.util
import shutil
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("validate_repo", ROOT / "scripts" / "validate_repo.py")
validate_repo = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(validate_repo)


def copy_repo(dest: Path) -> Path:
    repo = dest / "repo"
    shutil.copytree(ROOT, repo, ignore=shutil.ignore_patterns(".git", "__pycache__", ".pytest_cache"))
    return repo


class ValidateRepoTests(unittest.TestCase):
    def test_live_repo_passes_cleanly(self) -> None:
        self.assertEqual(validate_repo.validate_all(ROOT), [])

    def test_catches_frontmatter_name_mismatch_and_missing_description(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            skill_md = repo / "skills" / "frame" / "SKILL.md"
            text = skill_md.read_text(encoding="utf-8").replace("name: frame", "name: wrong-name", 1)
            skill_md.write_text(text, encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("wrong-name" in err for err in errors))

            skill_md.write_text("---\nname: frame\n---\n## Mandate\n", encoding="utf-8")
            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("description" in err for err in errors))

    def test_catches_invocation_policy_parity_drift(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            openai_yaml = repo / "skills" / "frame" / "agents" / "openai.yaml"
            openai_yaml.write_text(
                'interface:\n  display_name: "Frame"\n  short_description: "Test"\n',
                encoding="utf-8",
            )

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("parity mismatch" in err for err in errors))

    def test_catches_broken_relative_link(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            readme = repo / "README.md"
            readme.write_text(
                readme.read_text(encoding="utf-8") + "\nSee [ghost](does-not-exist.md).\n",
                encoding="utf-8",
            )

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("does-not-exist.md" in err for err in errors))

    def test_catches_relative_link_and_parent_path_in_skill(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            skill_md = repo / "skills" / "human" / "SKILL.md"
            skill_md.write_text(
                skill_md.read_text(encoding="utf-8") + "\nSee [other](../frame/SKILL.md).\n",
                encoding="utf-8",
            )

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("forbidden" in err for err in errors))

    def test_catches_missing_bundled_reference(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            skill_md = repo / "skills" / "human" / "SKILL.md"
            skill_md.write_text(
                skill_md.read_text(encoding="utf-8") + "\nRead `references/MISSING-GUIDE.md`.\n",
                encoding="utf-8",
            )

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("MISSING-GUIDE.md" in err for err in errors))

    def test_catches_synced_reference_drift(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            bundled = repo / "skills" / "human" / "references" / "KERNEL.md"
            bundled.write_text("# drifted\n", encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("out of sync" in err and "human/references/KERNEL.md" in err for err in errors))

    def test_catches_missing_mandatory_h2_section(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            skill_md = repo / "skills" / "compass" / "SKILL.md"
            text = skill_md.read_text(encoding="utf-8").replace("## Output Contract", "## Outputs")
            skill_md.write_text(text, encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("Output Contract" in err for err in errors))

    def test_catches_oversized_kernel(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            kernel = repo / "core" / "KERNEL.md"
            kernel.write_text("x" * (validate_repo.KERNEL_MAX_BYTES + 1), encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("KERNEL.md" in err and "exceeds" in err for err in errors))

    def test_catches_orphan_principle_missing_from_registry(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            (repo / "principles" / "unregistered-rule.md").write_text("# Unregistered\n", encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("unregistered-rule.md" in err for err in errors))

    def test_catches_banned_ai_slop_leak(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            readme = repo / "README.md"
            readme.write_text(
                readme.read_text(encoding="utf-8") + "\nLet us delve into this vibrant tapestry.\n",
                encoding="utf-8",
            )

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("slop" in err for err in errors))

    def test_catches_unreferenced_local_reference(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            orphan = repo / "skills" / "human" / "references" / "ORPHAN.md"
            orphan.write_text("# Orphan\n", encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("ORPHAN.md" in err and "unreferenced" in err for err in errors))

    def test_unreferenced_local_reference_edge_cases(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            repo = copy_repo(Path(tmp))
            skill_dir = repo / "skills" / "human"
            skill_md = skill_dir / "SKILL.md"
            refs_dir = skill_dir / "references"

            # 1. Transitive chain SKILL.md -> A.md -> B.md passes cleanly.
            (refs_dir / "A.md").write_text("# A\nRead `references/B.md`.\n", encoding="utf-8")
            (refs_dir / "B.md").write_text("# B\nLeaf reference.\n", encoding="utf-8")
            orig_skill = skill_md.read_text(encoding="utf-8")
            skill_md.write_text(orig_skill + "\nSee `references/A.md`.\n", encoding="utf-8")
            self.assertEqual(validate_repo.validate_all(repo), [])

            # 2. Unreachable self-referential cycle CYC1 <-> CYC2 is caught.
            (refs_dir / "CYC1.md").write_text("# C1\nSee `references/CYC2.md`.\n", encoding="utf-8")
            (refs_dir / "CYC2.md").write_text("# C2\nSee `references/CYC1.md`.\n", encoding="utf-8")
            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("CYC1.md" in err and "unreferenced" in err for err in errors))
            self.assertTrue(any("CYC2.md" in err and "unreferenced" in err for err in errors))
            (refs_dir / "CYC1.md").unlink()
            (refs_dir / "CYC2.md").unlink()

            # 3. Frontmatter-only and fenced-only mentions do not count as reachable or syncable.
            (refs_dir / "FM.md").write_text("# FM\n", encoding="utf-8")
            (refs_dir / "FENCED.md").write_text("# FENCED\n", encoding="utf-8")
            fm_skill = orig_skill.replace(
                "disable-model-invocation: true",
                "disable-model-invocation: true\nnote: \"`references/FM.md`\"",
                1,
            )
            fm_skill += "\n```markdown\n`references/FENCED.md`\n`references/MEMORY-SCHEMAS.md`\n```\n"
            skill_md.write_text(fm_skill, encoding="utf-8")

            errors = validate_repo.validate_all(repo)
            self.assertTrue(any("FM.md" in err and "unreferenced" in err for err in errors))
            self.assertTrue(any("FENCED.md" in err and "unreferenced" in err for err in errors))
            expected_sync = validate_repo.sync_repo.__globals__["compute_expected_sync_map"](repo, skill_dir)
            self.assertNotIn(refs_dir / "MEMORY-SCHEMAS.md", expected_sync)


if __name__ == "__main__":
    unittest.main()
