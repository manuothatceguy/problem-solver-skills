# Architecture

`problem-solver-skills` is engineered to stay lean, deterministic, cross-harness portable, and strictly standalone outside the repository while remaining deeply composable inside.

## 1. Two-Load Context Economy

Every word loaded into an AI agent competes for finite reasoning attention (**Context Load**), and every redundant question drains human momentum (**Cognitive Load**). Following Matt Pocock and `pstack` discipline, the 26 skills split strictly into two invocation tiers:

| Tier | Count | Frontmatter (`SKILL.md`) | `agents/openai.yaml` | Idle Cost | Role |
|---|---|---|---|---|---|
| **User-invoked orchestrators** | `18` | `disable-model-invocation: true` | `policy.allow_implicit_invocation: false` | `0` tokens idle | Explicit workflows launched by the human (`/compass`, `/guide`, `/frame`, `/diverge`, `/execute`, etc.) |
| **Model-invoked primitives** | `8` | Omitted (implicit allowed) | No `policy` override | Minimal trigger `description` only | Shared atomic tools (`lexicon`, `investigate`, `ask-others`, `debate-me`, `diagnose`, `guard`, `unslop`, `audit`) |

The parity check in [`scripts/validate_repo.py`](scripts/validate_repo.py) guarantees `SKILL.md` and `agents/openai.yaml` never drift apart.

## 2. Three-Tier Disclosure Stack

```text
Level 1: Always-light trigger metadata (`SKILL.md` YAML + `agents/openai.yaml`)
   │
   ▼ on invocation
Level 2: Constitutional kernel (`core/KERNEL.md`, <= 2,800 bytes) + 6-section `SKILL.md` (<= 14 KB)
   │
   ▼ strictly conditional / when triggered
Level 3: Heavy rubrics (`skills/*/references/*.md`) + Configurable modules (`principles/*.md`)
```

- **[`core/KERNEL.md`](core/KERNEL.md)** holds universal laws shared by every skill once, eliminating copy-paste drift.
- **[`principles/REGISTRY.md`](principles/REGISTRY.md)** indexes 13 small modules loaded ONLY when their trigger fires or when prioritized in `TASTE.md`. Every time a principle alters output, the skill requires an explicit attribution line (`Applied <id> -> changed <specific choice>`).
- **Mandatory 6-Section Contract:** Every `SKILL.md` enforces exact structure (`Mandate`, `Entry Gate`, `AI Responsibilities`, `Protocol`, `Output Contract`, `Failure and Exit Criteria`) so nothing leaves room for model improvisation or quiet corner-cutting.

## 3. Four-File Lazy Working Memory

Instead of fragmenting state across Git hooks, SQLite databases, and scattered JSON logs, this suite relies on at most **4 plain Markdown files** in the active working directory ([`core/MEMORY-SCHEMAS.md`](core/MEMORY-SCHEMAS.md)), created ONLY when earned:

1. **`TASTE.md`:** Mind Operating Contract (the business rules of your own brain) maintained by [`calibrate`](skills/calibrate/SKILL.md) (candor, thinking bias, autonomy rules, configurable principle toggles, and anti-slop overrides).
2. **`GLOSSARY.md`:** Canonical conceptual definitions + `_Avoid_` banned aliases maintained inline by [`lexicon`](skills/lexicon/SKILL.md).
3. **`DECISIONS.md`:** Load-bearing 1-3 sentence ADRs, durable `Out of Scope` rejections, and `Shortcut Debt Ledger` entries with expiry triggers.
4. **`STATE.md`:** Append-only [`checkpoint`](skills/checkpoint/SKILL.md) snapshots (`Abstract` + `Top 5 Most Important` + `Bottom 3 Least Important`), [`wayfind`](skills/wayfind/SKILL.md) step trails, and pruned `Durable Learnings`.

Zero Git dependency: works equally inside a software repository, a startup planning folder, a personal study workspace, or a plain scratch directory.

## 4. Standalone Outward, Composable Inward (`skills.sh` Ready)

- **Zero mandatory external plugins:** Every skill runs 100% natively using files shipped inside its own directory. Where optional local tools (visual linters, diagram renderers, browsers) exist, skills detect them opportunistically and fall back cleanly when absent.
- **Self-contained packaging (zero relative links):** `npx skills add` installs individual `skills/<name>/` folders without the repo root. Canonical shared files live in `core/` and `principles/` as the single source of truth and are mirrored deterministically into each skill's local `references/` folder by [`scripts/sync_skills.py`](scripts/sync_skills.py). Inside `skills/`, local references use plain skill-root paths (`references/KERNEL.md`, `references/principles/<id>.md`), and sibling skills are referenced by skill name (`investigate`, `lexicon`, `guard`) rather than `../` links.

## 5. Mechanical Quality Gates

Prose discipline decays without structural checks. [`scripts/sync_skills.py`](scripts/sync_skills.py), [`scripts/validate_repo.py`](scripts/validate_repo.py), and [`tests/test_validate_repo.py`](tests/test_validate_repo.py) verify automatically:
- `core/KERNEL.md` stays within its strict `<= 2,800`-byte ceiling.
- All 13 modules in `principles/` are registered in `principles/REGISTRY.md` with zero orphans.
- Every `SKILL.md` passes YAML validation, contains all 6 mandatory H2 sections, references `references/KERNEL.md`, stays under `14 KB`, and matches `agents/openai.yaml` invocation parity 1:1.
- Zero relative Markdown links or `../` paths exist inside `skills/`, `core/`, or `principles/`, every backticked `references/*.md` path resolves inside its skill directory, and every bundled reference matches its canonical source byte-for-byte.
- Every relative Markdown link in root docs resolves on disk.
- Zero banned AI-slop filler words leak into skill specs or root docs, and `skills/unslop/references/BANLIST.md` preserves all 20 required bans intact.
