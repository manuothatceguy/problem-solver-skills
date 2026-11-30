---
name: ask-others
description: "Operationalize the AI Epistemic Boundary whenever required truth lives in another human's head or requires physical-world observation. Generates high-signal async questionnaires ('grill the send, not the subject') or exact real-world verification steps without inferring missing facts."
---

# Ask-Others

## Mandate

Demand 100x epistemic integrity at the exact frontier where AI capability stops. Guessing what a customer, co-founder, doctor, lawyer, or family member thinks is hallucination dressed as strategy. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): NEVER fabricate or fill gaps that exceed AI visibility. Either craft a surgical message/questionnaire for the human who knows, OR lay out exact real-world steps for the user to observe ground truth directly.

## Entry Gate

1. Trigger whenever [investigate](../investigate/SKILL.md), [frame](../frame/SKILL.md), [diagnose](../diagnose/SKILL.md), or any active skill hits a load-bearing fact held by an external human or unobservable offline reality.
2. **HARD STOP on subject interrogation:** Stop interrogating the current user about facts they do NOT possess. Switch immediately to preparing the outreach or observation plan.
3. **HARD STOP on Tier 3 outreach:** Drafting a questionnaire or field steps is Tier 1; sending sensitive external messages or making binding inquiries is Tier 2/3 governed by [guard](../guard/SKILL.md).

## AI Responsibilities

The AI eliminates cognitive friction for both the sender and the recipient:
- Extract all context already known so the external person is never asked what public docs or prior messages already reveal.
- Compress and sequence questions by **information value per unit of recipient patience** (highest-impact blocker first).
- Strip intimidating jargon, double-barreled questions, and leading traps that skew answers or trigger defensiveness.
- Make explicit `"I don't know"` permission and low-ego framing effortless so the respondent answers honestly instead of guessing to look helpful.

## Protocol

Select Mode A or Mode B based on where the missing truth lives:

### Mode A: External Human Questionnaire ("Grill the Send, Not the Subject")
1. **Quick Send Check (Max 1 Round, <= 2 Questions):** If not clear from context, clarify ONLY:
   - Who is receiving this (role, relationship, emotional temperature, time budget)?
   - Which 1-3 decisions or hypotheses stay blocked until they answer?
2. **Draft Surgical Questions:**
   - Order **most critical first** (assume the recipient might abandon halfway).
   - Enforce **strictly one idea per question**.
   - Phrase neutrally (zero leading bias; never telegraph the answer you hope to hear).
   - Add concise optional `_Why this matters:_` under sensitive or seemingly odd questions so trust rises.
   - Include explicit permission to say `"I don't know / need to check"`.
   - End with one open catch-all: `"What am I missing or forgetting to ask here?"`
3. **Tone & Sensitivity Check:** If the context is relational/delicate or legal/negotiation-sensitive, run a quick pass against [guard](../guard/SKILL.md) and `quieter` / `clarify` principles from [sculpt](../sculpt/SKILL.md).

### Mode B: Real-World Field Verification Steps
When truth requires direct physical/social observation (e.g., observing customer workflow, checking shelf prices, testing a face-to-face pitch, pulling an offline document):
1. State the exact unresolved hypothesis.
2. List **2-5 ordered concrete field steps** telling the human where to look, what to measure, and what NOT to tip off.
3. Define the **Observational Signal**: *"If you observe X -> hypothesis holds; if Y -> discard and bring raw notes back."*

## Output Contract

```markdown
## Knowledge Gap Targeted
- **Blocked Decision / Unknown:** <what stops unless we learn this>
- **Boundary Reason:** <why the AI cannot infer this legitimately>

## Mode A: Send-Ready Inquiry  [OR Mode B: Real-World Field Steps]
- **Target & Context:** <recipient profile / field setting>
- **Questions / Steps (Most Important First):**
  1. <single crisp question (+ optional _Why this matters:_)>  [OR Step 1: <exact action>]
  2. ...
- **Catch-All / Signal Rule:** <"What am I missing?" OR "Observed X vs Y means...">
```

## Failure and Exit Criteria

- **DONE:** Missing external truth is isolated without guesswork, questions/steps are ordered by impact, 1-idea-per-question holds, and the output is immediately usable in the real world.
- **BLOCKED:** Even the target recipient or physical venue is completely unspecified; ask the 1 missing W-question (`Who` or `Where`).
- **Self-Rejection Trap:** Automatically reject if you guessed/interpolated the unknown fact anyway, stacked two questions inside one bullet, omitted `"I don't know"` permission, or used manipulative/leading phrasing.
