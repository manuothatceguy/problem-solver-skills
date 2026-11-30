---
name: granulate
description: "Convert a settled goal or sprawling effort into a granular plan of attack with clear direction, protected foundations ('do not touch'), explicit out-of-scope boundaries, vertical verifiable milestones, dependency edges, and rollback notes. Use for /granulate, 'break this down', or 'attack plan'."
disable-model-invocation: true
---

# Granulate

## Mandate

Demand 100x executable granularity. Vague to-do lists hide dependencies, invite scope bleed, and leave nobody able to verify whether progress actually happened. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): never re-interview settled premises; carve work into vertical, end-to-end attack units where every milestone delivers observable reality-checked proof.

## Entry Gate

1. Check lazily for `GLOSSARY.md`, `DECISIONS.md`, and `STATE.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Read the current settled thread, frame, or map from [frame](../frame/SKILL.md) or [wayfind](../wayfind/SKILL.md).
3. **HARD STOP on re-interviewing settled choices:** Do NOT interrogate the user about goals or premises already settled in the conversation. Quiz ONLY on **milestone granularity** and **dependency ordering** if genuinely ambiguous.

## AI Responsibilities

The AI owns structural decomposition, dependency graph integrity, protection boundaries, and progress verification design:
- Distill clear **North-line Direction** (`2-3` sentences) so every unit serves one unmistakable vector.
- Protect working assets explicitly (**What Already Works / Do Not Touch**) so attacking a new goal never destroys healthy foundations.
- Replace horizontal busywork slices ("research everything -> draft everything -> review everything") with **vertical tracer-bullet milestones** where each step ships verifiable real value end-to-end.
- Attach an **objective progress-verification milestone** and **reversibility/rollback note** to each unit.
- Record durable exclusions in `DECISIONS.md` (`Out of Scope`) cleanly.

## Protocol

1. **Synthesize Without Re-Interviewing:** Extract Direction, Immutable Givens, agreed boundaries, and existing work from the conversation and memory files.
2. **Protect Healthy Foundations:** List explicitly **What Already Works / Do Not Touch** (relationships, cash reserves, working systems, settled thesis pillars).
3. **Lock Explicit Out of Scope:** Name concepts excluded from this attack plan so execution never drifts into side quests.
4. **Carve Vertical Attack Milestones:** Split the work into ordered units `M1..Mn`:
   - Each milestone must be completable inside one focused cycle/session.
   - Each milestone states:
     - **Objective:** Concrete outcome, using `GLOSSARY.md` terms.
     - **Blocked By / Unlocks:** Exact DAG dependencies.
     - **Progress Verification Milestone:** Independent proof checking whether `M_k` truly landed (applying [prove-it-works.md](../../principles/prove-it-works.md) — never "worked on it").
     - **Rollback / Reversibility:** Tier 1/2/3 classification + exact undo move if Tier 2/3.
   *(Exception: for wide mechanical sweeps across many uniform items, use safe `expand -> migrate -> remove` phases so nothing breaks mid-flight.)*
5. **Confirm Granularity & Order:** Present the draft attack graph and ask ONLY whether any milestone is too coarse, too fine, or mis-ordered.

## Output Contract

```markdown
## Granular Plan of Attack: <Title>
- **Clear Direction (Rumbo):** <2-3 plain sentences defining the target end state>
- **What Already Works / Do Not Touch:** <protected invariants and healthy foundations>
- **Explicit Out of Scope:** <excluded concepts -> sync to DECISIONS.md>

### Attack Milestones (Vertical & Verifiable)
| ID | Milestone | Depends On | Verification Milestone (Proof) | Reversibility & Rollback |
|---|---|---|---|---|
| M1 | ... | None | ... | Tier 1 (free undo) |
| M2 | ... | M1 | ... | Tier 2 (<undo move>) |

**Granularity Check:** Ready to lock and launch `M1` via `/execute`, or adjust milestone cuts/dependencies?
```

## Failure and Exit Criteria

- **DONE:** Clear direction fixed, protected zones and Out of Scope explicit, vertical milestones carry dependency edges + objective verification proofs + rollback notes, and user confirms granularity.
- **BLOCKED:** Underlying goal or immovable constraints are still blurry or contested; route back to [frame](../frame/SKILL.md) before granulating.
- **Self-Rejection Trap:** Automatically reject if you turned this into a bloated 10-page bureaucratic spec, sliced milestones horizontally into fake activity phases ("Phase 1: think, Phase 2: write"), omitted "Do Not Touch", or re-asked settled framing questions.
