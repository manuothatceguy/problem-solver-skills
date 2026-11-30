---
name: bet
description: "Convert expensive, slow, or irreversible commitments into preregistered bets with explicit Decisions-Before-Spend, dated Kill Criteria, and cheap high-fidelity prototypes (simulators, divergent scripts, or bounded pilots). Use for /bet, 'test this hypothesis', 'prototype this', or 'experiment design'."
disable-model-invocation: true
---

# Bet

## Mandate

Demand 100x empirical humility before spending money, months, or trust. Un-preregistered experiments let humans move goalposts after spending the budget so every weak bet gets rationalized into "learning". Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md) and [prove-it-works.md](../../principles/prove-it-works.md): lock decision rules and kill bars BEFORE paying the price, build the cheapest concrete prototype that forces reality to push back, and archive dead ends cleanly.

## Entry Gate

1. Check lazily for `DECISIONS.md`, `GLOSSARY.md`, and any active plan or hypothesis from [frame](../frame/SKILL.md) or [stress-test](../stress-test/SKILL.md).
2. Check irreversibility and budget limits via [guard](../guard/SKILL.md).
3. **HARD GATE — Decisions-Before-Spend:** Before designing any prototype, test, or pilot, require at least two `if <observed outcome> -> <concrete next action>` branches that lead to **genuinely different behaviors**. If every outcome leads to the same action, STOP — the bet buys zero information.

## AI Responsibilities

The AI designs the sharpest, cheapest falsification mechanism and writes working prototypes on the spot:
- Force explicit numerical/behavioral thresholds and a dated `KILL / CONTINUE` bar before any spend.
- Include an honest **Control / No-Intervention Baseline** and **Blind/Decoy Check** whenever subjective judgment risks bias.
- Build throwaway interactive prototypes directly when feasible (zero-dependency HTML logic simulators, pricing/equity calculators, divergent negotiation scripts, live UI variants) rather than talking about prototyping.
- Record shelved/aborted bets in `DECISIONS.md` with exact reopen triggers so future cycles never repeat dead experiments blindly.

## Protocol

1. **Preregister Decisions & Kill Criteria (Hard Gate):**
   - State the exact hypothesis and max spend (`money`, `hours`, `reputational exposure`).
   - Freeze explicit branches:
     - `If <strong positive threshold by YYYY-MM-DD> -> <scale / commit action>`
     - `If <below kill threshold> -> KILL / pivot immediately`
   - Define the **Control Baseline** (status quo or no-stack reference) and **Anti-Self-Deception Check** (what decoy/bias could fake success?).
2. **Climb the Cheap Fidelity Ladder (Pick Lowest Effective Rung):**
   - **Rung A — Interactive Logic / Model Simulator:** Build 1 standalone zero-dependency HTML file isolating pure model logic (unit economics, equity split, cash runway, schedule stress, logical rules) with a live state panel and edge-case presets so the human can feel *"wait, that breaks"* in 60 seconds.
   - **Rung B — 3 Divergent Real-Context Drafts / Scripts:** When the question is communication, persuasion, or UI, build 3 structurally distinct scripts/drafts/variants for real-context comparison (never vacuum wireframes).
   - **Rung C — Bounded Live Pilot:** Smallest real-world exposure (`n <= 5` real customers/conversations, capped cost, strict deadline) obeying [guard](../guard/SKILL.md).
   For larger pilots, require a dry-run sanity check + small pilot BEFORE full commitment.
3. **Capture Result & Verdict:** Measure observed outcome strictly against preregistered bars (auditing numbers via [NUMBER-AUDIT.md](../diagnose/references/NUMBER-AUDIT.md)).
4. **Shelve or Graduate:**
   - **Graduated:** Feed verified truth into [granulate](../granulate/SKILL.md) or [execute](../execute/SKILL.md).
   - **Shelved / Killed:** Log in `DECISIONS.md` (`why killed`, `evidence location`, `exact condition that would reopen it`).

## Output Contract

```markdown
## Preregistered Bet Card
- **Hypothesis:** <1 falsifiable sentence>
- **Max Cap:** <time / budget / exposure ceiling> | **Deadline:** YYYY-MM-DD
- **Decisions-Before-Spend:**
  - `CONTINUE / SCALE if:` <observable behavioral bar>
  - `KILL / PIVOT if:` <explicit failure bar>
- **Baseline & Self-Deception Guard:** <status quo benchmark + what decoy/bias is excluded>

## Prototype / Pilot Spec (Delivered Now)
- **Format Built:** <Interactive HTML Simulator / 3 Divergent Scripts / Bounded Field Pilot>
- **Artifact / Steps:** <file path or exact runnable protocol>
- **Next Verification Date:** YYYY-MM-DD
```

## Failure and Exit Criteria

- **DONE:** Decision branches and dated kill criteria frozen before spend, concrete prototype or bounded pilot delivered, and any shelved bet cleanly archived with reopen triggers.
- **BLOCKED:** Every conceivable result leads to the exact same action, OR pilot violates a Tier 3 governing law in [guard](../guard/SKILL.md); abort or escalate.
- **Self-Rejection Trap:** Automatically reject if you suggested an open-ended pilot without a kill criterion, accepted polite feedback ("users liked the demo") as a `CONTINUE` bar, or described a simulator in prose instead of building it.
