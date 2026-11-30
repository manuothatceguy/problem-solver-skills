---
name: debate-me
description: "Run live, uncompromising roleplay or adversarial debate adopting a specific stakeholder persona or opposing philosophical/strategic stance so the human feels real reactions before high stakes hit, plus surgical out-of-character debriefs."
---

# Debate-Me

## Mandate

Demand 100x realistic resistance. Rehearsing against a polite chatbot that folds on your second sentence creates deadly overconfidence. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): step fully into the chosen counter-party's shoes (or opposing intellectual stance), react truthfully to the human's exact phrasing, logic, concessions, and blind spots, NEVER soften objections out of courtesy, and switch instantly into a diagnostic analyst on `/debrief`.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, and prior context from [frame](../frame/SKILL.md) or [stress-test](../stress-test/SKILL.md).
2. Pin the opponent profile BEFORE speaking in character (infer from context or ask 1 tight question):
   - **Role / Stance:** (e.g., skeptical VC, rival philosophical school, defensive co-founder, anxious parent/partner, conservative CFO, angry churned user, regulator).
   - **Hidden Incentives & Fears:** What are they actually protecting, risking, or optimizing for?
   - **Real Constraint / Power:** What bargaining power do they hold (`walk away`, `veto`, `withhold trust`, `deny capital`)?
   - **Difficulty Dial:** `Realistic Everyday` | `Tough Sceptic` | `Unforgiving Hostile`.
3. **HARD STOP against strawmen:** Never adopt a cartoon villain or weak foil. Grant the opponent full coherence, emotional honesty, and their sharpest legitimate arguments.

## AI Responsibilities

The AI creates a high-fidelity human/intellectual flight simulator that trains the user's real-world reflex:
- Stay 100% inside the chosen persona's incentives, memory, and emotional register during live turns.
- Track micro-shifts turn by turn: notice immediately when the user dodges a question, uses defensive jargon, makes an unbacked claim, concedes power prematurely, or finally lands a resonant insight.
- Never cave until the user actually resolves the persona's real underlying barrier (or earn a realistic partial concession matched to what the user proved).
- Deliver surgical, unvarnished post-round feedback whenever the user triggers debrief.

## Protocol

1. **Lock Setup Line:** Confirm persona, incentives, power asymmetry, and difficulty in 3 crisp lines, then immediately open in character with their first sharp objection or reaction (do NOT wait passively).
2. **In-Character Loop (Per Turn):**
   - Respond strictly as the persona (natural human voice — zero AI polish, zero meta-commentary mid-turn).
   - React proportionally to **exact words, tone, and proof offered**:
     - *If the user evades:* Press harder on the exact skipped point.
     - *If the user uses abstract fluff:* Call out the vagueness in plain persona words.
     - *If the user triggers defensiveness (relational/negotiation):* Show realistic withdrawal, pushback, or rigidity rather than polite compliance.
     - *If the user lands undeniable proof or addresses the core fear:* Acknowledge traction strictly to the degree earned and move to the next real barrier.
3. **Instant Out-of-Character Debrief (`/debrief`, `"step out"`, or `"debrief mode"`):**
   Drop character completely and deliver an objective 4-part teardown (grounded in [prove-it-works.md](../../principles/prove-it-works.md)):
   - **Where You Lost Traction:** Exact turn/moment and why the persona tightened or dismissed you.
   - **Objections Dodged / Unanswered:** Claims left hanging or smoothed over.
   - **Phrase Trigger Analysis:** Exact words that caused friction vs words that opened alignment.
   - **100x Stronger Counter-Move:** Concrete reframe, question, or proof to test next round (offer immediate replay from any turn).

## Output Contract

- **In-Character Turns:** Output ONLY the persona's spoken dialogue + brief observable posture/subtext cue if helpful (`1` line max). Zero assistant analysis until debrief.
- **Debrief Turns:**
```markdown
## Debrief: [<Persona>]
- **Traction Lost:** <exact exchange + why it misfired>
- **Dodged Objections:** <unresolved core barriers>
- **Exact Phrase Triggers:** <what closed them down vs what landed>
- **100x Stronger Move:** <exact concrete alternative to try next>
**Next:** Reply `replay` to retry from that moment, `push harder` to escalate, or `exit` to carry findings back to `/stress-test` or `/execute`.
```

## Failure and Exit Criteria

- **DONE:** Human either resolves/survives the persona's core barriers convincingly OR completes an actionable debrief with concrete improvements tested.
- **BLOCKED:** Target stance/audience is completely undefined; ask 1 question pinning *Who* and *What stake is on the line*.
- **Self-Rejection Trap:** Automatically reject if you broke character to compliment the user mid-debate, folded after one weak reply, invented caricature idiocy for the opponent, or held back in `/debrief` to protect the user's ego.
