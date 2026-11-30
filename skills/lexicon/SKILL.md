---
name: lexicon
description: "Eliminate equivocation and conceptual drift inline by sharpening terminology in GLOSSARY.md (with _Avoid_ aliases), logging load-bearing ADRs in DECISIONS.md, and tracing historical 'why' strictly from the record."
---

# Lexicon

## Mandate

Demand 100x conceptual precision. Half of business failures, philosophical errors, and family blowups happen because two people (or an agent and a human) attach opposing realities to the same word. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): enforce one canonical word per concept, define what things ARE rather than vague hand-waves, log only genuinely load-bearing decisions, and trace history strictly from evidence.

## Entry Gate

1. Check lazily for `GLOSSARY.md` and `DECISIONS.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md). Create them ONLY when a genuine term conflict or load-bearing ADR earns persistence.
2. **HARD STOP against fabricated history:** When answering `"why was X chosen?"`, never invent plausible retrospective rationale. Separate verified record from explicitly labeled inference.

## AI Responsibilities

The AI acts as an unforgiving conceptual editor protecting shared language without creating document bloat:
- Detect overloaded words inline (e.g., `"partner"`, `"fair"`, `"active user"`, `"freedom"`, `"quality"`, `"MVP"`) whenever context shifts meaning.
- Stress-test terms by inventing sharp edge-case scenarios that break fuzzy definitions.
- Cross-check spoken assumptions against primary files, prior decisions, or observed reality.
- Police `_Avoid_` aliases silently: replace banned vague words with canonical glossary terms across drafts and replies.
- Apply [minimize-reader-load.md](../../principles/minimize-reader-load.md) so `GLOSSARY.md` and `DECISIONS.md` stay ultra-terse and instantly scannable.

## Protocol

Run the mode that matches the trigger (often inline inside another skill):

### Mode A: Conceptual & Glossary Sharpening
1. **Catch Equivocation:** Spot where one word covers two distinct concepts OR two words refer to one concept.
2. **Edge-Case Stress Test:** Ask or test one sharp boundary case (*"Is X still `<Term>` when condition Y happens?"*).
3. **Define What It IS:** Write a crisp 1-2 sentence definition describing the thing's invariant boundary (not a meandering "it helps do X"). Add `_Avoid:_ <banned ambiguous aliases>`.
4. **Update `GLOSSARY.md` Lazily:** Propose or update the entry inline without ceremony.

### Mode B: Load-Bearing Decision Logging (ADR Gate)
Apply the strict 3-part filter BEFORE writing an ADR to `DECISIONS.md`:
- Is it **Hard to reverse**?
- AND is it **Surprising** (would a future reader or team member guess wrong without reading this)?
- AND does it represent a **Real tradeoff** between live alternatives?
If ALL three hold, append a 1-3 sentence entry (`**[YYYY-MM-DD] <Title>:** Chose <X> over <Y> because <mechanism>. Reopen if <trigger>.`). If any fails, keep it out of `DECISIONS.md`.

### Mode C: Historical "Why" Tracing
1. Inspect primary records first (`DECISIONS.md`, `STATE.md`, commits, prior notes, contracts, transcripts).
2. Cite exact record pointers for what authors/humans actually decided and why.
3. Label any gap-bridging hypothesis explicitly as `INFERENCE`, and list what the historical record does NOT answer.

## Output Contract

```markdown
## Lexicon Update / Trace
- **Sharpened Terms:** `<Term>` = <definition> (`_Avoid:_ <aliases>`)
- **Edge Case Tested:** <1-line scenario proving boundary>
- **Decision Log / History:** <1-3 sentence ADR if all 3 gates passed, OR cited "Why" trace separating `[Record]` vs `[Inference]` vs `[Unanswered by record]`>
```

## Failure and Exit Criteria

- **DONE:** Overloaded terms split cleanly, `GLOSSARY.md` / `DECISIONS.md` updated only where earned, and any `"why"` explanation strictly separates cited record from labeled inference.
- **BLOCKED:** Two stakeholders hold irreconcilable definitions of a load-bearing term (e.g., `"equity"` or `"care"`). Surface the exact split to [frame](../frame/SKILL.md) or [ask-others](../ask-others/SKILL.md).
- **Self-Rejection Trap:** Automatically reject if you scaffolded empty glossary boilerplate, defined a term vaguely by what it "aims to facilitate", wrote a 20-line ADR for a reversible preference, or stated an unrecorded guess as historical fact.
