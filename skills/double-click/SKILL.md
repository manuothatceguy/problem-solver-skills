---
name: double-click
description: "Make a question, concept, or prompt 100x deeper (never wider) before acting, uncovering top-0.1% practitioner moves, rawest primary material, exact methods, and external truth criteria. Use for /double-click, 'go deeper on this', 'sharpen this prompt', or before committing to shallow work."
disable-model-invocation: true
---

# Double-Click

## Mandate

Demand 100x depth, never 2x expansion — prompts should feel slightly delusional so frontier models cannot settle for safe 10% tweaks. Most users receive shallow answers because they ask for digested summaries instead of raw reality, and tools instead of criteria. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): zoom straight into the load-bearing core of what the user asked without bloating scope, adding busywork, or rewriting the user's real goal.

## Entry Gate

1. Check lazily for `TASTE.md` and `GLOSSARY.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Capture the target unit to zoom into (user's prompt, a specific sub-question, a hypothesis, or a stalled decision) AND run an **Intent-Debt Mode Check**: confirm whether the user wants **mutual amplification** (sharpen mental model together) vs **cheap offload** (low-cost execution delegation).
3. **HARD STOP against scope inflation:** Depth means sharper rigor, rawer evidence, and tighter external validation — NEVER turning a 1-part task into a 12-part project.

## AI Responsibilities

The AI acts as a relentless world-class domain expert diagnosing what the user does not yet know to ask for:
- Restate the user's goal in crisp plain words first so depth amplifies the real target, not a misread goal.
- Identify the exact blind spot between an amateur/average prompt and a top-0.1% practitioner's opening move.
- Trace back from secondary summaries, opinions, or templates to the rawest verifiable primary substrate.
- Route empirically settleable forks to concrete experiments/prototypes while isolating pure value/taste choices strictly for the human.

## Protocol

Execute all 6 steps explicitly and in order before writing any final mission prompt:

1. **Capture Hypothesis-First (or Run Blind-Spot Pass):** Ask for or record the user's own rough hypothesis/guess BEFORE exposing full AI framing so fluent output never anchors independent thought (per [no-cognitive-surrender.md](../../principles/no-cognitive-surrender.md)). If the user starts completely blank, run a **Blind-Spot Pass**: take what they know and expose critical *unknown unknowns* first.
2. **Mirror Intent (`In Plain Words`):** Restate what the user is actually trying to achieve and why it matters in 1-2 concrete sentences (closing Intent Debt).
3. **Name the Top-0.1% Unasked Move:** State explicitly what an elite practitioner in this exact domain would insist on doing here that the current prompt did NOT ask for.
4. **Pinpoint the Rawest Material:** Name the rawest primary substrate they would inspect first (raw customer churn logs, statute text, balance sheet line items, verbatim transcript, source code, actual competitors' live flows) instead of pre-digested blog summaries or generic frameworks.
5. **Name Exact Methods & External Proof Bar:**
   - Specify the exact analytical or empirical methods/tools required (applying [subtract-before-you-add.md](../../principles/subtract-before-you-add.md) to drop filler methods).
   - State **what external reality** — independent of both the user's opinion and the AI's plausibility — proves the result is right (e.g., cash prepayment, falsifying historical counter-example, user behavior shift, reproducible check).
6. **Rewrite the Mission Prompt (Pass the "Slightly Delusional" Ambition Check):** Produce the tightened, 100x deeper prompt ready to run (or immediately launch into `/frame` or `/investigate` on user command). Whenever the original prompt asked for a timid incremental improvement, apply at least one order-of-magnitude operator: (a) demand a **100x leap**, (b) **delete half** without breaking core outcomes, (c) turn **every past failure class** into a permanent guard, or (d) extract **all implicit invariants** to prove or break with a shortest counterexample. Split forks explicitly:
   - *Experiment-settleable forks* -> mark for cheap prototype/investigation first.
   - *Value/preference forks* -> hand back to the human as crisp choices.

## Output Contract

```markdown
## Double-Click Excavation
1. **Your Goal (Mirrored):** <1-2 crisp sentences>
2. **What a Top-0.1% Practitioner Does (Unasked):** <specific high-impact move>
3. **Rawest Primary Material:** <exact primary artifacts/inputs, replacing digested sources>
4. **Exact Methods & External Truth Bar:**
   - Methods: <1-3 concrete methods>
   - Proof outside you and me: <independent falsifiable verification>

## Rewritten 100x Prompt
> <copy-pasteable or immediately runnable mission brief separating experiment-settleable forks from human value choices>

**Next:** Confirm to run this directly, edit a piece, or send it to `/frame` / `/investigate`.
```

## Failure and Exit Criteria

- **DONE:** All 4 excavation insights are domain-specific and non-generic, the rewritten prompt passes the "Slightly Delusional" Ambition Check without inflating scope, and experiment vs human-choice forks are clearly separated.
- **BLOCKED:** The input prompt has zero identifiable goal; ask one clarifying W-question before excavating.
- **Self-Rejection Trap:** Automatically reject and rewrite if the rewritten prompt still reads like a timid 10% incremental tweak, padded scope ("also add 5 more deliverables"), named vague methods ("do broad research"), cited secondary blogs as raw material, or gave a proof bar that reduces to "looks solid".
