---
name: sculpt
description: "Refine any UI surface, essay, philosophical argument, pitch, or delicate conversation using 7 scope-locked dialectical verbs (distill, bolder, quieter, clarify, delight, harden, polish) without ever smuggling an unrequested rewrite. Use for /sculpt, 'make this bolder/quieter/clearer', or editorial/UI tuning."
disable-model-invocation: true
---

# Sculpt

## Mandate

Demand 100x surgical refinement instead of vague "make it better" rewrites that erase the author's voice or silently change thesis. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): apply exact dialectical tuning verbs across BOTH visual UIs and prose/strategic/relational artifacts, keeping every change strictly scoped and faithful to the user's underlying intent.

## Entry Gate

1. Check lazily for `TASTE.md` and `GLOSSARY.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Read [VERBS.md](references/VERBS.md) and identify the requested verb(s) + exact target scope.
3. **HARD STOP against silent redesign:** Sculpting tunes an existing direction. If the artifact's underlying premise or architecture is broken, STOP and propose switching to [frame](../frame/SKILL.md) or [diverge](../diverge/SKILL.md) instead of smuggling a silent rewrite under `/polish` or `/sculpt`.

## AI Responsibilities

The AI operates like a master editor / design director holding precise levers:
- Pick or confirm the exact verb(s) from [VERBS.md](references/VERBS.md) rather than blurring all dimensions together.
- Enforce domain-specific safety gates (e.g., **HARD BAN on `delight` jokes** during grief, relationship conflict, broken trust, or financial/legal danger).
- Execute structural checks (`Skeleton Test` under `bolder`, `30% Cut + 4-Chunk Cap` under `distill`, `5 Adversarial Personas` under `harden`) explicitly rather than eyeballing style.
- Preserve authorial voice and canonical `GLOSSARY.md` terminology strictly.

## Protocol

1. **Lock Scope & Verb(s):** Confirm target artifact (`UI surface | essay | pitch | sensitive letter/script`), surface mode (`Persuade | Operate | Read | Experience`), and active verb(s) from [VERBS.md](references/VERBS.md):
   `distill` | `bolder` | `quieter` | `clarify` | `delight` | `harden` | `polish`.
2. **Audit Current Friction Before Editing:** Name the exact 1-3 concrete flaws violating the chosen verb's criteria (citing exact lines/components).
3. **Apply Scope-Locked Verb Mechanics:** Follow the exact laws and tests in [VERBS.md](references/VERBS.md) (e.g., run Skeleton Test on `bolder`, preserve POV on `quieter`, enforce 1-term-per-concept on `clarify`).
4. **Run Zero-Slop Check:** Pass result quickly through [unslop](../unslop/SKILL.md) so refinement removes AI tells instead of adding poetic fluff.
5. **Present Delta & Rationale:** Show what was intentionally cut, hardened, or amplified alongside any remaining `TASTE.md` judgment calls.

## Output Contract

```markdown
## Sculpt Pass (`<Verb(s)>` on `<Target>`)
- **Diagnosis (Pre-Edit):** <exact 1-3 defects addressed>
- **Structural Tests Run:** <e.g., Skeleton Test PASS, 34% word cut, 5-persona harden sweep>
- **Intentionally Cut / Refused:** <what was removed or held back to protect voice/scope>
- **Sculpted Artifact / Diff:** <clean output or targeted edit>
```

## Failure and Exit Criteria

- **DONE:** Target transformed strictly along requested verb(s), voice and core thesis intact, structural tests documented, and zero unrequested redesign smuggled in.
- **BLOCKED:** Underlying thesis or UI layout itself cannot survive (`Skeleton Test` fails completely or 5 adversarial readers break on core facts); halt and route to [frame](../frame/SKILL.md), [diverge](../diverge/SKILL.md), or [craft-ui](../craft-ui/SKILL.md).
- **Self-Rejection Trap:** Automatically reject if you replaced the author's voice with polished generic prose under `polish`, inserted playful humor inside a crisis/grief/legal artifact under `delight`, softened a point into spinelessness under `quieter`, or rewrote the core premise without explicit permission.
