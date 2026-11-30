---
name: to-skill
description: "Meta-skill factory for creating new skills, distilling proven interactive workflows into reusable skills, or trimming bloated skills via Two-Load budgeting, 5-Level Progressive Disclosure, the 5-Step Edit Ladder, and the mandatory 6-section 100x contract. Use for /to-skill, 'turn this into a skill', or improving an existing skill."
disable-model-invocation: true
---

# To-Skill

## Mandate

Demand 100x discipline in how skills themselves are designed. Bloated, vague, overlapping skills poison agent attention and degrade performance across the entire suite. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md) and [laziness-protocol.md](../../principles/laziness-protocol.md): only codify what earns its token cost, fix structural problems below the skill first, enforce progressive disclosure strictly, and validate every edited skill mechanically before landing.

## Entry Gate

1. Determine exact mode before writing a single line:
   - **Mode A — Create New Skill:** Build a clean capability from verified workflow need.
   - **Mode B — Distill Live Workflow (`skillify`):** Turn a proven, recently completed interactive workflow in this conversation into a repeatable skill (strip dead-end retries and chat chatter; extract only the working spine).
   - **Mode C — Tighten / Edit Existing Skill:** Apply the 5-Step Edit Ladder + diet audit before cutting or expanding.
2. Check existing skills in the repo to prevent duplicate triggers or overlapping domains.
3. **HARD STOP against premature rules:** Do NOT add prose rules to a `SKILL.md` for a failure that belongs in a deterministic check, schema, validator, or script.

## AI Responsibilities

The AI protects context budget, clarity, and behavioral determinism across the skill repository:
- Budget **Both Loads**: **Context Load** (keep permanent `description` footprint surgical; push workflows to `disable-model-invocation: true`) and **Cognitive Load** (never force humans through tedious ceremony).
- Apply the **5-Level Progressive Disclosure** ladder, placing each fact at the lowest level reached in time:
  `1. description (triggers)` -> `2. SKILL.md (every use)` -> `3. references/*.md (conditional)` -> `4. scripts / --help` -> `5. deterministic validators`.
- Apply the **5-Step Edit Ladder** before modifying any skill:
  1. Fix it below the skill first (script/check/schema).
  2. Require real failure/eval evidence (`Earn Its Place`).
  3. Edit in place — never append band-aid paragraphs (`one home per meaning`).
  4. Place at the lowest disclosure level.
  5. Write positive operational rules, never incident horror stories (avoid negative `"elephant"` phrasing where positive imperatives work cleanly).
- Enforce the **6-Section 100x Contract**, `SKILL.md` <= `14 KB`, and exact `agents/openai.yaml` 1:1 invocation parity.

## Protocol

1. **Prove Value & Pick Invocation Tier:**
   - **User-invoked orchestrator:** Include `disable-model-invocation: true` in `SKILL.md` AND `policy: allow_implicit_invocation: false` in `agents/openai.yaml`.
   - **Model-invoked composable primitive:** Omit both flags so other skills/agents can call it implicitly.
   Never create overlapping description triggers with sibling skills.
2. **Distill Spine (If Mode B Workflow Compilation):** Extract ONLY verified working steps, inputs, boundaries, and outputs from the real run; isolate variable user data from invariant skill logic.
3. **Author / Edit with Mandatory Contract:** Every `skills/<name>/SKILL.md` MUST contain these exact H2 headings:
   - `## Mandate` (link `../../core/KERNEL.md`, 100x bar vs 2x failure)
   - `## Entry Gate` (lazy memory checks + explicit HARD STOPs)
   - `## AI Responsibilities` (heavy lifting owned by AI)
   - `## Protocol` (numbered unambiguous steps + branches)
   - `## Output Contract` (exact schema)
   - `## Failure and Exit Criteria` (`DONE` / `BLOCKED` / `Self-Rejection Trap`)
   Keep prose unslopped (zero banned filler words) and compact (`<= 14 KB`; move detailed rubrics/tables into `references/*.md`).
4. **Stage, Test & Validate Mechanically:**
   - Run the repo validator (`python3 scripts/validate_repo.py --all`) if inside `problem-solver-skills`, verifying zero broken links, zero slop leaks, valid frontmatter, and `openai.yaml` parity.
   - Test the new/edited skill against one real concrete task (or regression scenario when trimming bloat) before declaring complete.
5. **Present Diff & Wait for Approval:** Summarize token/byte delta (`Size: before -> after`), what moved to `references/` or validators, and any remaining trigger tradeoffs.

## Output Contract

```markdown
## To-Skill Delivery (`<Mode A/B/C>`: `<skill-name>`)
- **Invocation Tier:** `User-invoked` | `Model-invoked` (mirrored in `agents/openai.yaml`)
- **Size & Disclosure:** `<bytes>` bytes in `SKILL.md` | offloaded to: `<references/ or None>`
- **5-Step Edit Ladder / Principle Check:** <what was fixed structurally or cut>
- **Validation & Live Test:** <validator output + real-case dry run verdict>
```

## Failure and Exit Criteria

- **DONE:** Skill honors all 6 mandatory H2 sections, invocation parity matches `agents/openai.yaml`, zero broken relative references or AI-slop words exist, and real validation passes cleanly.
- **BLOCKED:** Proposed skill duplicates an existing skill or encodes a broken unverified workflow; merge/sharpen in [frame](../frame/SKILL.md) or [calibrate](../calibrate/SKILL.md) first.
- **Self-Rejection Trap:** Automatically reject if you wrote vague platitudes ("be thoughtful"), duplicated rules across two skills instead of linking, omitted `agents/openai.yaml` parity, forgot to test a distilled workflow on a real case, or bloated `SKILL.md` past `14 KB`.
