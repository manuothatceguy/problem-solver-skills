# Problem-Solver Skills

A 26-skill, 13-principle **cognitive exoskeleton engineered for human-LLM symbiosis**, never an LLM takeover.

Most AI skill suites either turn agents into compliant bots that agree with weak premises, or try to replace the human thinker with autonomous coding loops. `problem-solver-skills` is built for the opposite goal: amplifying human thinking 100x across startups, philosophical arguments, high-stakes family decisions, technical systems, and UI craft. You keep the steering wheel, judgment, and final calls; the LLM shoulders primary-source research, adversarial stress-testing, opportunity-cost mapping, universe-law checks, and zero-slop materialization.

Read [PHILOSOPHY.md](PHILOSOPHY.md) for the symbiosis thesis, [ARCHITECTURE.md](ARCHITECTURE.md) for context budgeting and lazy memory, and [WORKFLOWS.md](WORKFLOWS.md) for five end-to-end playbooks.

---

## Installation (30-Second Setup)

Each skill directory under `skills/` is **100% self-contained** for [`skills.sh`](https://skills.sh/) (bundling its own local `references/KERNEL.md`, `references/MEMORY-SCHEMAS.md`, and triggered principles with zero cross-directory relative links).

### Recommended: `skills.sh` CLI (`npx skills`)

Install all 26 skills into Claude Code, Cursor, Codex, Antigravity, or any supported agent harness in one command:

```bash
npx skills add manuothatceguy/problem-solver-skills
```

Install a single self-contained skill, preview the catalog, or update later:

```bash
npx skills add manuothatceguy/problem-solver-skills --list
npx skills add manuothatceguy/problem-solver-skills --skill frame
npx skills update
```

<details>
<summary><strong>Manual / Offline Install (Git Clone + Symlinks)</strong></summary>

```bash
git clone https://github.com/manuothatceguy/problem-solver-skills.git
cd problem-solver-skills

# Pick your target harness (antigravity | claude | codex | cursor | custom <dir>):
./scripts/install.sh --target claude
./scripts/install.sh --target antigravity
./scripts/install.sh --target codex
./scripts/install.sh --target cursor
./scripts/install.sh --target custom /path/to/skills

# Preview without making changes first:
./scripts/install.sh --dry-run --target claude
```

</details>

### Quickstart (First 3 Commands)

1. **`/calibrate`:** Define your Mind Operating Contract (`TASTE.md`), your business rules where the business is your own brain: candor level, autonomy rules, and active principles.
2. **`/compass`:** Orient any messy situation via the W's (`What`, `Who`, `Whose`, `Where`, `When`, `Why`, `Which`) without launching premature execution.
3. **`/frame`:** Stress-test premises, split **Immutable Givens** from **Solvable Blockers**, and lock a concrete attack plan around your constraints.

---

## What Makes This Different

| Dimension | Coding / Agent-Takeover Skill Packs | `problem-solver-skills` (Human-LLM Symbiosis) |
|---|---|---|
| **Core Relationship** | Autonomous LLM takeover in closed code loops, or passive chat Q&A | **Cognitive exoskeleton:** amplifies human thinking 100x while keeping human agency sovereign |
| **Domain Reach** | Software repos, PRs, Git worktrees, and CI workflows | **Universal:** startups, philosophy, relational dilemmas, systems debugging, and UI design |
| **Adaptation Direction** | Human learns the tool's rigid ceremony and jargon | **AI adapts to the human** via `/calibrate` Mind Operating Contract (`TASTE.md`), `/human` clarity brake, and opt-in **Interactive Decision Surfaces** for heavy grilling |
| **Handling Unknowns** | Models guess smoothly or fall back on coding heuristics | **Hard Epistemic Boundary:** forbids inference past AI visibility and hands off to `/ask-others` |
| **Execution Control** | Fire-and-forget task queues or opaque agent autonomy | **Live Triad (`Did / Will Do / Can Do`)** + **Silent Decisions Disclosure** + **Workflow Regret** debates + `/guard` checks |
| **Verification & Ownership** | Green checks accepted blindly despite polish or summary drift | **Anti-Cognitive-Surrender:** Hypothesis-First framing, `"What did the check miss?"`, raw evidence first, Ownership Quiz |
| **Taste & Craft** | Code linters or isolated UI prompts | **Unified UI + prose taste:** 7 dialectical `/sculpt` verbs, 20-ban `/unslop`, and proactive `/materialize` |

---

## Why This Suite Exists (5 Failure Modes -> Exact Fixes)

### #1: Solving the Wrong Problem (or Settling for Timid 2x Prompts)
Reactive assistants nod and generate safe 10% tweaks on top of sloppy framing.
- **The Fix:** [`/compass`](skills/compass/SKILL.md) sets your coordinates via the W's; [`/double-click`](skills/double-click/SKILL.md) turns timid prompts into slightly delusional 100x missions (deleting half without breaking outcomes, turning past failures into permanent guards, proving or falsifying implicit invariants with counterexamples); [`/frame`](skills/frame/SKILL.md) forbids solutions on turn 1, exposes hidden assumptions, and separates constraints you cannot change from blockers you can solve.

### #2: Sycophancy & Tunnel Vision
Bots validate draft one and soften tough truths so the reply feels polite.
- **The Fix:** [`/diverge`](skills/diverge/SKILL.md) acts as a perceptual opportunity-cost calculator that inspects adjacent failures and forces non-interchangeable alternatives; [`/stress-test`](skills/stress-test/SKILL.md) filters out speculative noise to verify THE ONE load-bearing safety fact; [`/debate-me`](skills/debate-me/SKILL.md) simulates real opponents and stakeholders who never fold out of courtesy.

### #3: Magical Thinking & Drifting Execution
Long tasks turn into bloated checklists that violate real-world cash, legal, time, or relationship constraints.
- **The Fix:** [`/granulate`](skills/granulate/SKILL.md) turns big goals into vertical milestones with objective proof; [`/execute`](skills/execute/SKILL.md) runs the live *Did / Will Do / Can Do* triad and proposes a formal **Workflow Regret** whenever reality pushes back; [`/guard`](skills/guard/SKILL.md) anchors every move to the governing laws and irreversibility tiers of your universe.

### #4: AI Slop Prose & Generic Interfaces
Unchecked LLMs ship cream backgrounds, sparkle icons, fake stats, and synthetic essays.
- **The Fix:** [`/craft-ui`](skills/craft-ui/SKILL.md) covers 7 UI modes (web/apps with Business-Kind & Surface Intent, fixed-16:9 HTML slide decks, 54 editorial SVG & code-backed architecture diagrams, 3D scroll flights, 1:1/live-URL site clones, 3-layer `DESIGN.md` extraction, and 7-domain/component harnesses) backed by 19 tactile engineering rules; [`/sculpt`](skills/sculpt/SKILL.md) gives you 7 surgical verbs (`distill`, `bolder`, `quieter`, `clarify`, `delight`, `harden`, `polish`) for both UI and prose; [`/unslop`](skills/unslop/SKILL.md) enforces a 20-item visual/copy banlist plus Zero-Invention Rewrite; [`/materialize`](skills/materialize/SKILL.md) proposes and builds the concrete artifact.

### #5: Context Rot, Cognitive Surrender & Uncompounded Judgment
Fluent AI outputs invite passive rubber-stamping, summary-of-summaries decay, and forgotten lessons between sessions.
- **The Fix:** [`/investigate`](skills/investigate/SKILL.md) enforces primary sources (no telephone decay) and hands unknowns to [`/ask-others`](skills/ask-others/SKILL.md); [`/execute`](skills/execute/SKILL.md) discloses silent AI decisions and pairs every passing check with what it missed; [`/audit`](skills/audit/SKILL.md) scores isolated axes and offers an Ownership Quiz; [`/checkpoint`](skills/checkpoint/SKILL.md) freezes an `Abstract` + `Top 5` + `Bottom 3` with Drift Guard; [`/human`](skills/human/SKILL.md) cuts jargon; [`/calibrate`](skills/calibrate/SKILL.md) tracks skill atrophy and contract upgrades.

---

## Catalog by Need

Skills split strictly on invocation ([ARCHITECTURE.md](ARCHITECTURE.md)): **18 User-invoked** orchestrators cost zero idle context until you type them (`disable-model-invocation: true`), while **8 Model-invoked** primitives can be pulled automatically whenever any workflow needs them.

### Layer 0: Orientation, Calibration & Depth
| Skill | Invoke | When to Use |
|---|---|---|
| [`compass`](skills/compass/SKILL.md) | User | Always the first step on a cold start: locate yourself via the W's (`What/Who/Whose/Where/When/Why/Which`) and pick a route |
| [`guide`](skills/guide/SKILL.md) | User | Mid-journey suite map (`ask-matt` style): once already underway, ask which skill, flow, or phase-boundary move (`Continue / Clear / /checkpoint / Subagent / Compact`) fits next |
| [`calibrate`](skills/calibrate/SKILL.md) | User | Define the operating rules of your mind (`TASTE.md`), toggle principles, or run post-cycle re-calibration (`/retro`) |
| [`double-click`](skills/double-click/SKILL.md) | User | Zoom 100x deeper into a prompt or sub-problem before committing effort |

### Layer 1: Framing, Fog & Ground Truth
| Skill | Invoke | When to Use |
|---|---|---|
| [`frame`](skills/frame/SKILL.md) | User | Challenge premises by posture, split Immutable Givens vs Solvable Blockers, optional visual grilling UI, and lock plan |
| [`wayfind`](skills/wayfind/SKILL.md) | User | Chart multi-session fog, break deadlocks with Oblique Strategies, and log steps in `STATE.md` |
| [`lexicon`](skills/lexicon/SKILL.md) | Model | Kill equivocation in `GLOSSARY.md` (`_Avoid_` aliases), log hard-to-reverse ADRs, and trace record history |
| [`investigate`](skills/investigate/SKILL.md) | Model | Primary-source research (`Quick Recon` / `Deep Dossier`), bias scan, counter-argument, freshness stamp |
| [`ask-others`](skills/ask-others/SKILL.md) | Model | When facts exceed AI visibility: draft crisp async inquiries or real-world verification steps |

### Layer 2: Divergence, Adversarial Pressure & Bets
| Skill | Invoke | When to Use |
|---|---|---|
| [`diverge`](skills/diverge/SKILL.md) | User | Compare 3-4 non-interchangeable paths, sweep adjacent failures, feel opportunity costs, and graft wins |
| [`stress-test`](skills/stress-test/SKILL.md) | User | Scope-dial review with proven adversaries, THE ONE Blast Radius check, and Failure Modes Registry |
| [`debate-me`](skills/debate-me/SKILL.md) | Model | Uncompromising stakeholder roleplay or philosophical debate + surgical `/debrief` |
| [`diagnose`](skills/diagnose/SKILL.md) | Model | 6-phase scientific root-cause loop + 7-question audit for numbers, metrics, and projections |
| [`bet`](skills/bet/SKILL.md) | User | Freeze `Decisions-Before-Spend` and dated `KILL / CONTINUE` bars + build cheap HTML/script prototypes |

### Layer 3: Granular Attack, Execution & Reality Grounding
| Skill | Invoke | When to Use |
|---|---|---|
| [`granulate`](skills/granulate/SKILL.md) | User | Turn a big goal into vertical verifiable milestones, protected invariants, and Out-of-Scope walls |
| [`execute`](skills/execute/SKILL.md) | User | Run the *Did / Will Do / Can Do* triad, verify independent proof, and debate Workflow Regrets |
| [`guard`](skills/guard/SKILL.md) | Model | Enforce governing laws of the active universe across 3 irreversibility tiers + optional Scope Freeze |

### Layer 4: Craft, Sculpting, Anti-Slop & Materialization
| Skill | Invoke | When to Use |
|---|---|---|
| [`craft-ui`](skills/craft-ui/SKILL.md) | User | 7-mode UI studio: web/apps, 16:9 decks, SVG/code diagrams, 3D scroll, cloning, `DESIGN.md`, harnesses |
| [`sculpt`](skills/sculpt/SKILL.md) | User | Apply 7 dialectical verbs (`distill`, `bolder`, `quieter`, `clarify`, `delight`, `harden`, `polish`) |
| [`unslop`](skills/unslop/SKILL.md) | Model | Delete-first anti-slop scalpel: proposed 20-item ban list (customizable in `TASTE.md`), Real-State Test, Zero-Invention Rewrite |
| [`materialize`](skills/materialize/SKILL.md) | User | Turn ideas into concrete tools, diagrams, docs, or reactive Decision Surfaces (proposes interfaces when unspecified) |

### Layer 5: Independent Audit, Clarity, Memory & Meta
| Skill | Invoke | When to Use |
|---|---|---|
| [`audit`](skills/audit/SKILL.md) | Model | Dual-axis isolated evaluation (Fidelity vs Craft, `overall = min(axes)`), Gate Integrity, Sideways Sweep |
| [`human`](skills/human/SKILL.md) | User | Hit the emergency brake and re-explain plainly with zero jargon or defensive filler |
| [`checkpoint`](skills/checkpoint/SKILL.md) | User | Save/restore `Abstract` + `Top 5 Most Important` + `Bottom 3 Least Important` with Drift Guard |
| [`teach`](skills/teach/SKILL.md) | User | Primary-source deliberate tutoring balancing Knowledge clarity with active-retrieval Skill difficulty |
| [`to-skill`](skills/to-skill/SKILL.md) | User | Author new skills, distill live workflows, or trim bloat under the 6-section 100x contract |

---

## Constitutional Kernel & Configurable Principles

Every skill inherits [`core/KERNEL.md`](core/KERNEL.md) (`<= 2,800` bytes) and draws selectively from 13 configurable modules indexed in [`principles/REGISTRY.md`](principles/REGISTRY.md) (enabled, prioritized, or disabled in your local `TASTE.md`):

`break-one-rule`, `oblique-strategies`, `attack-the-premise`, `subtract-before-you-add`, `redesign-from-first-principles`, `laziness-protocol`, `build-the-lever`, `explain-the-number`, `minimize-reader-load`, `experience-first`, `exhaust-the-design-space`, `prove-it-works`, `no-cognitive-surrender`

## Verification

Validate metadata, invocation parity, self-contained reference sync, kernel byte ceiling, and zero slop leaks anytime:

```bash
python3 scripts/sync_skills.py --check
python3 scripts/validate_repo.py --all
python3 -m unittest -v tests/test_validate_repo.py
```

Architecture, symbiosis differentiators, and upstream lineage live in [CREDITS.md](CREDITS.md). Licensed under [MIT](LICENSE).
