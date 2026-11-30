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


if __name__ == "__main__":
    unittest.main()
