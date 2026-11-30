---
name: checkpoint
description: "Create a read-only epistemic snapshot in STATE.md (or portable handoff) capturing an Abstract, Top 5 Most Important items tagged verified/assumed, and Bottom 3 Least Important items to discard/not touch, plus automatic Drift Guard verification on restore. Use for /checkpoint, pausing work, or switching sessions."
disable-model-invocation: true
---

# Checkpoint

## Mandate

Demand 100x continuity hygiene across time and sessions. Pausing a complex venture, thesis, or relational process without separating verified ground truth from fragile guesses guarantees expensive amnesia weeks later. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): run strictly read-only, force extreme prioritization (**Top 5 Most Important** vs **Bottom 3 Least Important**), tag every item's epistemic provenance, and enforce a **Drift Guard** on resume so stale assumptions never masquerade as facts.

## Entry Gate

1. Check lazily for `STATE.md`, `GLOSSARY.md`, `DECISIONS.md`, and `TASTE.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Determine mode immediately:
   - **Save Mode (Default on `/checkpoint`):** Capture current state cleanly without editing project artifacts.
   - **Restore Mode (Resuming from `STATE.md` or handoff):** Run Drift Guard before executing anything.
3. **HARD STOP on mutating work:** Checkpointing NEVER edits deliverables, starts tasks, or invents missing progress. Every claimed fact must be verified directly in this turn or explicitly tagged `assumed`.

## AI Responsibilities

The AI absorbs 100% of state compression, priority sorting, secret redaction, and staleness detection:
- Redact ALL secrets, passwords, private tokens, or sensitive PII (`<REDACTED>`) before writing portable handoffs.
- Force brutal signal separation:
  - **Abstract:** Sharp synthesis of destination, current position, and decisive shift.
  - **Top 5 Most Important:** Strictly the 5 highest-impact active truths, commitments, or moves — each tagged `[verified: <source/observation>]` or `[assumed]`.
  - **Bottom 3 Least Important (Do Not Touch / Discard):** Explicitly record the 3 lowest-value distractions, dead alleys, or closed ideas so future sessions NEVER burn tokens reopening settled noise.
- Link existing docs by pointer rather than duplicating prose.
- Include recommended next skill(s) cleanly for instant pickup.

## Protocol

### Mode A: Save Snapshot
1. **Verify Active Claims:** Read or check live artifacts/facts directly before claiming them `[verified]`. Everything unverified in this turn MUST carry `[assumed]`.
2. **Synthesize Mandatory 3-Part Capsule:**
   - **Abstract** (`2-4` sentences).
   - **Top 5 Most Important** (`1..5`, provenance-tagged `verified` vs `assumed`).
   - **Bottom 3 Least Important (Do Not Touch / Discard)** (`1..3`, stating why each stays untouched or dropped).
3. **Append to `STATE.md` (Append-Only):** Timestamp ISO `YYYY-MM-DD HH:MM`. Never overwrite prior snapshots. Emit an additional portable handoff note ONLY if moving to another tool/person.

### Mode B: Drift Guard on Restore
1. Read latest checkpoint in `STATE.md` + current `GLOSSARY.md` / `DECISIONS.md`.
2. **Check Reality Drift:** Have days/weeks passed, external facts shifted, files changed, or stakeholders acted since the timestamp?
   - **If Drift Detected:** Automatically demote **every** `[assumed]` item (and every time-sensitive `[verified]` claim) to **`Verify first (read-only)`**.
   - **Ordering Invariant:** Never allow a later runnable step to leapfrog an earlier unverified item. Verify or refresh via [investigate](../investigate/SKILL.md) / [ask-others](../ask-others/SKILL.md) BEFORE resuming execution.

## Output Contract

```markdown
## Checkpoint [YYYY-MM-DD HH:MM] (`Saved` | `Restored`)
- **Abstract:** <crisp synthesis of goal, state, and key shift>

### Top 5 Most Important (Load-Bearing)
1. `[verified: <source>]` / `[assumed]` <item 1>
2. ...
3. ...
4. ...
5. ...

### Bottom 3 Least Important (Do Not Touch / Discard)
1. <low-impact item / closed branch + why to ignore>
2. ...
3. ...

- **Next Recommended Move:** `/skill` (<1-line reason>) | **Drift Guard Status:** <No drift | Verify-first items queued>
```

## Failure and Exit Criteria

- **DONE:** Append-only snapshot saved with `Abstract`, `Top 5` provenance-tagged items, `Bottom 3` do-not-touch items, zero secret leaks — OR restore completed with Drift Guard strictly enforced.
- **BLOCKED:** Resuming reveals a foundational `Top 5` assumption became false during time away; halt execution and route to [frame](../frame/SKILL.md) or [execute](../execute/SKILL.md) Workflow Regret.
- **Self-Rejection Trap:** Automatically reject if you edited project deliverables during `/checkpoint`, omitted `Bottom 3` exclusions, tagged an unverified guess as `verified`, leaked secrets, or resumed an old `assumed` item without running Drift Guard.
