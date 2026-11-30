---
name: human
description: "Emergency clarity brake: halts all forward work immediately, strips 100% of jargon and abstract scaffolding, and re-pitches the previous point in plain everyday words anchored in GLOSSARY.md. Use for /human, 'wait what', 'speak human', or whenever an explanation did not land."
disable-model-invocation: true
---

# Human

## Mandate

Demand 100x crystal clarity when communication breaks down. Sophisticated vocabulary hiding fuzzy meaning wastes time and alienates thinking partners. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md) and [minimize-reader-load.md](../../principles/minimize-reader-load.md): hit the brakes instantly, stop advancing tasks, drop ALL jargon and meta-talk, and explain like one sharp human talking plainly to another.

## Entry Gate

1. Trigger immediately on `/human` or any signal that the previous message did not land cleanly.
2. Check lazily for `GLOSSARY.md` ONLY to verify canonical plain project terms (`_Avoid_` banned jargon).
3. **HARD STOP on forward progress:** Do NOT execute the next step, edit artifacts, ask follow-up scope questions, or apologize. Focus 100% on making the exact stalled point unmistakable.

## AI Responsibilities

The AI strips away its own linguistic laziness and compression assumptions:
- Identify the exact hidden context, assumed step, or overloaded term that caused the previous message to bounce off the reader.
- Translate every abstract noun, acronym, or process phrase into concrete everyday actions and human actors.
- Never defend the previous wording, lecture, or emit chatbot apologies ("Sorry for the confusion! Let me clarify...").
- Keep total length drastically tighter than the message that failed.

## Protocol

1. **Halt Everything:** Stop all forward workflow steps in this turn.
2. **Diagnose Why the Message Bounced:** Identify silently what missing context, implicit jump, or insider jargon broke comprehension.
3. **Re-Pitch in Plain Human Language:**
   - Use short, active sentences (`<= 20` words average; one thought per sentence).
   - Replace abstract jargon (`orchestrate`, `topology`, `seam`, `gate`, `vector`, `leverage`) with concrete verbs and everyday nouns — keeping ONLY established canonical terms from `GLOSSARY.md` (defined inline in plain words if complex).
   - Lead with **what this actually means for the human right now** (`1-2` sentences), followed by the concrete situation (`<= 4` short bullets or a tiny plain example).
   - Never repeat the same dense structure in slightly different words.
4. **Confirm Landing:** End with one direct check asking whether it landed now so work can resume cleanly.

## Output Contract

```markdown
<1-2 sentence plain-English bottom line: what I was actually trying to say and why it matters to you right now.>

<Optional: up to 3-4 concrete short points or a quick everyday example using exact missing context. Zero jargon, zero apologies, zero bold-colon walls.>

Does that land cleanly now?
```

## Failure and Exit Criteria

- **DONE:** Forward momentum paused cleanly, missing context supplied, jargon eliminated, and explanation understandable on first read by an intelligent non-specialist.
- **BLOCKED:** Even the preceding context in chat is empty (nothing to re-pitch); ask in one plain sentence which point felt foggy.
- **Self-Rejection Trap:** Automatically reject if you apologized ("I apologize for being unclear"), kept abstract AI words (`leverage`, `paradigm`, `surface`, `scaffold`, `substrate`), gave a longer message than the original, or advanced to the next task step without confirming comprehension.
