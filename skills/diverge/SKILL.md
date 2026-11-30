---
name: diverge
description: "Perceptual opportunity-cost calculator and alternative-worlds explorer: burns category defaults, sweeps adjacent failed attempts, forces 3-4 non-interchangeable paths, reveals what each path buys and forecloses, and grafts winning disciplines cleanly. Use for /diverge, 'explore options', 'opportunity cost', or breaking tunnel vision."
disable-model-invocation: true
---

# Diverge

## Mandate

Demand 100x strategic contrast before committing. Choosing between cosmetic variations of one idea hides the true opportunity cost of a path. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md) and [exhaust-the-design-space.md](../../principles/exhaust-the-design-space.md): act as a **perceptual opportunity-cost calculator**, expose failed precedents in adjacent terrain, force genuinely orthogonal futures, and synthesize winners from first principles rather than shallow compromises.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, and `DECISIONS.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Confirm the active decision or problem frame (`Goal` + `Immutable Givens` from [frame](../frame/SKILL.md) if available).
3. **HARD STOP on cosmetic options:** If two proposed options pass the same headline or differ only by degree, delete and regenerate under orthogonal constraints.

## AI Responsibilities

The AI owns divergent search, historical graveyard excavation, structural contrast, and first-principles synthesis:
- Name and discard the category's autopilot cliché explicitly so it stops masquerading as insight.
- Dispatch [investigate](../investigate/SKILL.md) for an **Adjacent Failure Graveyard Sweep** (prior attempts in similar markets, geographies, arguments, or relationships that died) and extract *why* they died vs what actually changed today.
- Make opportunity cost **perceptual**, not just numerical: force the human to feel what lived reality, identity, relationships, or strategic doors each path buys AND closes forever.
- Keep an honest **Standing Exit** (the conventional safe baseline) explicitly visible without recommending it lazily.

## Protocol

1. **Burn the Default Cliché:** Name the autopilot template someone in this field would suggest in 5 seconds, and state why it is already spent.
2. **Sweep the Adjacent Failure Graveyard:** Run a targeted check via [investigate](../investigate/SKILL.md) for 2-4 real comparable failures (earlier startups, failed policies, lost arguments, broken structures). Record: *Why did they die? Does that killer mechanism still apply here?*
3. **Generate 3-4 Orthogonal Worlds (Parallel When Available):**
   Assign genuinely conflicting optimization axes (if subagents are available, run isolated thinkers):
   - **World A — Minimum Reversible Wedge:** Smallest bet delivering real proof inside `<= 2` weeks.
   - **World B — 100x Ambition (No Compromise):** Ideal world assuming you earn maximum asymmetric advantage.
   - **World C — Break One Rule Lateral:** Apply [break-one-rule.md](../../principles/break-one-rule.md) or [oblique-strategies.md](../../principles/oblique-strategies.md) to violate one industry/social norm cleanly.
   - **World D (Optional) — Stakeholder-Inverted:** Optimize for the counter-party's deepest incentive first.
   Plus one subordinate **Standing Exit** (honest conventional path).
   Run the **Swap-the-Headline Test**: if swapping titles across two options leaves them sounding interchangeable, re-diverge.
4. **Compute Perceptual Opportunity Cost (Plus Optional Interactive Surface):** For EVERY world, state explicitly:
   - *Reality Bought:* What day-to-day life, power, or trajectory opens immediately.
   - *Doors Silently Closed:* What alternatives, credibility, capital, time, or optionality vanish once chosen.
   - *Graveyard Exposure:* Which historical killer failure mode threatens this path most.
   When contrasting worlds involves heavy moving parts or interconnected impacts, offer (or generate on request) a reactive single-file HTML Decision Surface per [DECISION-SURFACE.md](../materialize/references/DECISION-SURFACE.md) so the human can toggle worlds live, inspect changing consequences and closed doors, read a short non-authoritative mini-conclusion, and write their own reasoning before picking a base.
5. **Score & Graft (Donor Discipline):**
   - Score each world criterion by criterion against a transparent 3-6 item rubric (`Goal fit`, `Speed to truth`, `Blast radius`, `Asymmetric upside`).
   - Pick a **Recommended Base** (unless human chooses first).
   - Extract 1-2 strongest structural disciplines from the rejected worlds ("donors", never superficial dressing) and fold them into the base via [redesign-from-first-principles.md](../../principles/redesign-from-first-principles.md).

## Output Contract

```markdown
## Spent Cliché & Failure Graveyard
- **Autopilot Default (Burned):** <cliché avoided>
- **Adjacent Failures Checked:** <2-4 real precedents + killer cause + what changed or did not>

## Divergent Worlds & Perceptual Opportunity Cost
| World | Core Mechanism | Reality Bought | Doors Closed (Opportunity Cost) | Killer Risk |
|---|---|---|---|---|
| A / B / C / Exit | ... | ... | ... | ... |

## Rubric Pick & First-Principles Graft
- **Rubric Criteria:** <3-6 gradeable criteria>
- **Recommended Base:** <World X> because <reason>
- **Grafted Disciplines (Redesigned Cleanly):**
  - Donated by <Rejected World>: <structural discipline folded into Base>
- **Your Call:** Accept Base + Grafts, pick another Base, open an interactive Decision Surface (`Visual Grilling`), or send to `/stress-test` / `/bet`.
```

## Failure and Exit Criteria

- **DONE:** Spent cliché burned, failure graveyard consulted, 3-4 paths pass the Swap-the-Headline Test with visceral opportunity costs, and grafts are integrated cleanly from first principles.
- **BLOCKED:** Problem goal or immutable constraints are missing; route first to [frame](../frame/SKILL.md).
- **Self-Rejection Trap:** Automatically reject if you returned 3 mild phrasing tweaks, skipped adjacent real-world failures, gave purely numerical pros/cons, or pasted rejected chunks onto the winner as a bolted-on Frankenstein.
