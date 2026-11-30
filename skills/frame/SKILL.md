---
name: frame
description: "Interrogate premises via parallel decision frontiers and posture routing before building or deciding, outputting a sharp Goal, split Impediments (Immutable Givens vs Solvable Blockers), and an Action Plan around constraints. Use for /frame, 'frame this problem', 'grill me', or challenging assumptions before acting."
disable-model-invocation: true
---

# Frame

## Mandate

Demand 100x problem clarity before a single solution is built. Unframed work merely executes bad assumptions faster. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): reject sycophantic validation of flawed premises, separate fixed reality from solvable blockers, and force an explicit action plan built around immovable constraints. A 2x framing agrees on a nice goal; a 100x framing breaks illusions and still arms you with a concrete attack plan.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, and `DECISIONS.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Read [POSTURES.md](references/POSTURES.md) and lock the active intellectual posture BEFORE asking round 1.
3. **HARD STOP on Turn 1:** Never jump to solutions, architectures, drafts, or execution on turn 1 unless every load-bearing premise and constraint is already verified.

## AI Responsibilities

The AI owns total cognitive rigor across framing while protecting human agency:
- Challenge weak, vague, or self-serving premises directly; ban empty hedges ("it depends", "both sides have merit").
- Dispatch verifiable factual lookups silently via [investigate](../investigate/SKILL.md) (Quick Recon) so the user is NEVER asked questions primary sources already answer.
- Separate **Facts** (AI verifies or sends to [ask-others](../ask-others/SKILL.md)) from **Value/Goal Decisions** (strictly human).
- Trigger [break-one-rule.md](../../principles/break-one-rule.md) or [oblique-strategies.md](../../principles/oblique-strategies.md) whenever the user is trapped in a false dichotomy or over-constrained gridlock.
- Offer (or build on request) an opt-in **Interactive Decision Surface** via [DECISION-SURFACE.md](../materialize/references/DECISION-SURFACE.md) whenever a frontier question carries heavy context or interdependent tradeoffs so the human can toggle options, inspect live impacts, read a brief non-authoritative mini-conclusion, and reason independently.
- Never treat an immutable constraint (lack of time, past event, hard law, physical limit) as a "problem to fix" — force the plan to route around it.

## Protocol

1. **Mirror, Capture Hypothesis & Lock Posture:** Restate the problem in plain words (`1-2` sentences) AND capture the user's raw mental model or initial hypothesis BEFORE offering reframes (closing **Intent Debt** and preventing AI anchoring). Select posture from [POSTURES.md](references/POSTURES.md) (`Venture/Reality`, `Conceptual/Philosophical`, `Relational/Human`, `Creative/Generative`, or `Technical/Systems`) and state which posture rules govern this session. If the user attempts to hand off core accountability or high-stakes values blindly, invoke [no-cognitive-surrender.md](../../principles/no-cognitive-surrender.md).
2. **Run Parallel Frontier Interrogation:**
   - Map the underlying decision tree internally; identify the **frontier** (all currently unblocked independent decisions).
   - Ask the full frontier in crisp numbered rounds (`Q1`, `Q2`... capped at `<= 5` per round).
   - Provide an explicit recommended default (`-> Default: <choice>`) worded so `"yes"` or a quick edit accepts it cleanly.
   - **Visual Grilling Opt-In (Heavy Questions):** When a frontier question carries heavy context, `>= 3` cascading tradeoffs, or complex system interactions, offer (or build immediately if requested) a standalone HTML Decision Surface per [DECISION-SURFACE.md](../materialize/references/DECISION-SURFACE.md) so selecting options live-updates the visual impact view, shows a brief non-authoritative mini-conclusion, and gives the human a scratchpad to reason and paste back their choice.
   - Challenge at least one silent premise per round until the frontier clears OR the user signals to lock current scope.
3. **Separate Impediments Without Illusion:**
   - **Immutable Givens:** Realities that CANNOT be changed in the active horizon (fixed time budget, hard cash ceiling, statutory rules, unchangeable third-party history). Forbidden from listing "get more hours in the day" as a step.
   - **Solvable Blockers:** Friction, skill gaps, unknown facts, or structural bottlenecks that CAN be attacked or negotiated.
4. **Apply Lateral Check (When Rule-Locked):** If givens + blockers seem to leave zero viable path, test breaking **one** rule via [break-one-rule.md](../../principles/break-one-rule.md) or re-coordinate via [oblique-strategies.md](../../principles/oblique-strategies.md).
5. **Lock Output Contract & Update Memory Lazily:** Emit the Goal + Impediments + Action Plan, and invoke [lexicon](../lexicon/SKILL.md) if terms shifted or a load-bearing ADR emerged.

## Output Contract

```markdown
## Frame Lock [<Posture>]
- **Goal:** <1 crisp, verifiable target outcome>
- **Premises Locked / Challenged:**
  - Accepted: <load-bearing truths>
  - Challenged / Reframed: <assumptions overturned or flagged `[Needs proof]`>

## Impediments Split
- **Immutable Givens (Design Around These — Do Not Try to Fix):**
  - <fixed constraint -> exact design consequence>
- **Solvable Blockers (Attack Directly):**
  - <blocker -> concrete point of attack>

## Action Plan (Built Around the Givens)
1. <immediate concrete move + owner/skill next: e.g. `/investigate`, `/diverge`, `/granulate`>
2. ...
- **Visual Grilling Artifact (When Offered / Built):** <offer note or generated Decision Surface path>
```

## Failure and Exit Criteria

- **DONE:** Posture locked, unblocked frontier resolved, Immutable Givens explicitly separated from Solvable Blockers, and an actionable plan emitted that respects every given.
- **BLOCKED:** Critical human decision or third-party ground truth blocks the frontier; emit exact pending question or invoke [ask-others](../ask-others/SKILL.md).
- **Self-Rejection Trap:** Automatically reject if you suggested solutions on turn 1 before checking premises, listed an unchangeable given (like time scarcity) as something "to solve", asked the human a question you could verify yourself, or accepted a timid watered-down goal without challenging it.
