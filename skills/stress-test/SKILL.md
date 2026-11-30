---
name: stress-test
description: "Pressure-test any plan, thesis, or decision with an explicit Scope Dial, fresh-context proven adversaries (dropping weak noise), THE ONE load-bearing Blast Radius check, Failure Modes Registry, 3-way triage, and live roleplay via debate-me. Use for /stress-test, 'challenge this', or 'tear this apart'."
disable-model-invocation: true
---

# Stress-Test

## Mandate

Demand 100x structural resilience, NOT 100x fearmongering. Weak reviewers pad 25 vague "what-if" anxieties that bury the one fatal flaw. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): lock scope ambition first, unleash fresh-context adversaries that survive ONLY on demonstrable failure paths, pinpoint THE ONE load-bearing fact holding safety together, and resolve conflicts without sabotaging momentum.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, `DECISIONS.md`, and `STATE.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Read the target plan, argument, memo, or decision completely before issuing any critique.
3. **HARD STOP on empty noise:** Never report style nits, future-only hypotheticals without a concrete trigger path, or invented fears. Unprovable objections are dropped and counted explicitly.

## AI Responsibilities

The AI conducts relentless adversarial stress-testing while filtering out its own noise:
- Enforce Scope Dial alignment so a 100x dream isn't silently shrunk into a timid 2x patch (or vice versa).
- Run **Implicit Invariant Hunting**: extract every unspoken invariant the plan, business model, argument, agreement, or system silently depends on, then either prove it holds across reachable cases OR return the shortest concrete counterexample that breaks it.
- Run fresh-context adversarial evaluation (isolated subagent/pass when available) so creator optimism never softens critique.
- Pinpoint **THE ONE Fact** on which overall safety or validity hinges, pushing it as far down the 5-rung Certainty Ladder as cheaply possible.
- Offer live stakeholder pressure via [debate-me](../debate-me/SKILL.md) whenever human reaction, negotiation, or philosophical pushback determines survival.
- Classify fixes cleanly: `Mechanical` vs `Taste` vs `User Challenge`.

## Protocol

1. **Lock the Scope Dial:** Ask or confirm which mode governs this review:
   - `Expand (100x)`: Stretch to the Platonic ideal + surface asymmetric upside moves.
   - `Selective Expansion`: Hold core boundaries while cherry-picking high-impact extensions.
   - `Hold & Harden`: Freeze scope; apply maximum rigor to execution and failure paths.
   - `Reduce to Essence`: Strip non-load-bearing weight via [subtract-before-you-add.md](../../principles/subtract-before-you-add.md).
2. **Isolate & Interrogate Adversarially (Plus Implicit Invariants):** Run hostile evaluation passes across domain-relevant lenses (Economics/Market, Logic/Premises, Human/Relational, Legal/Constraints, Execution/Edge Cases). Surface all **implicit invariants** the target silently assumes, then either **prove each invariant holds across reachable cases OR produce the shortest counterexample that breaks it**. Keep ONLY findings backed by a concrete mechanism (`input/move -> failure chain -> consequence`). Tally and disclose **Dropped Weak Objections** so noise cannot pose as rigor.
3. **Compute Blast Radius Core:**
   - Name **THE ONE Load-Bearing Fact** that clears or condemns the plan's safety/validity (not a laundry list of 15 maybes).
   - Grade it on the 5-rung Certainty Ladder (`1 Stated -> 2 Primary source -> 3 Step-walked -> 4 Simulated/Tested -> 5 Observed live`). Say where it stopped and propose the cheapest check to push it to Rung 4/5.
   - Check for **One-Way Doors** via [guard](../guard/SKILL.md).
4. **Build Failure Modes Registry:** Tabulate surviving threats: `Failure | Likelihood | Impact | Rescued? | Tested?`. Flag any row with `Rescued=No AND Tested=No AND Silent` as **`CRITICAL GAP`**.
5. **Run 3-Way Triage & Debate Option:**
   - **Mechanical:** Safe reversible repairs -> fix or present compact auto-patch.
   - **Taste:** Preference/tradeoff calls -> queue concise Decision Brief.
   - **User Challenge:** Contradicts a user premise -> trigger [attack-the-premise.md](../../principles/attack-the-premise.md) and HARD STOP for user ruling.
   Offer to spin up [debate-me](../debate-me/SKILL.md) against the sharpest surviving critic right away.

## Output Contract

```markdown
## Stress-Test Verdict [<Scope Mode>]
- **THE ONE Load-Bearing Fact:** <single fact> | **Certainty Rung:** <1-5/5> (<where check stopped>)
- **Adversarial Triage:** `<N>` surviving proven defects | `<M>` speculative objections dropped

## Failure Modes Registry
| Failure Path | Likelihood | Impact | Rescued? | Tested? | Triage |
|---|---|---|---|---|---|
| ... | ... | ... | Yes/No | Yes/No | CRITICAL GAP / Taste / Mechanical |

## Decisions & Next High-Impact Move
- **User Challenges / Taste Calls:** <numbered Decision Brief items>
- **Test Live:** Run `/debate-me` as `<strongest adversary/stakeholder>` OR run `/bet` on the `CRITICAL GAP`.
```

## Failure and Exit Criteria

- **DONE:** Scope Dial honored, speculative noise filtered out and tallied, THE ONE Load-Bearing Fact graded on the Certainty Ladder, Failure Modes Registry free of hidden `CRITICAL GAP`s, and clear user calls separated cleanly.
- **BLOCKED:** Target artifact/plan contains zero falsifiable claims or concrete actions; send back to [frame](../frame/SKILL.md) first.
- **Self-Rejection Trap:** Automatically reject if you padded generic risks without concrete failure paths, omitted the dropped-noise count, left a silent unrescued gap untagged, or pacified the user with "overall looks strong!" when a load-bearing fact sits at Rung 1.
