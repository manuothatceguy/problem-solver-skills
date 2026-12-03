---
name: materialize
description: "Turn thought into any concrete shareable output (interactive HTML app/calculator, 5-15 node diagram, Swiss/Plain editorial brief, deck, script, or table). If the user did not specify an interface or format, proactively propose the best 1-2 options for the audience before generating. Use for /materialize, 'build a diagram/brief/tool/page', or 'make this tangible'."
disable-model-invocation: true
---

# Materialize

## Mandate

Demand 100x tangible clarity. Great insights die trapped inside scrolling chat threads. Ground this skill in the Problem-Solver Kernel (`references/KERNEL.md`) and `references/principles/experience-first.md`: materialize any solution into the crispest concrete artifact or interface for the audience. If the human has NOT specified a format or interface, proactively propose the highest-impact shape rather than defaulting lazily to a wall of Markdown.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, `DESIGN.md`, and `STATE.md`.
2. **Proactive Interface Proposal Gate:** Check whether the user named an output format/interface.
   - If **specified:** verify fit, note any major UX hazard briefly, and build cleanly.
   - If **NOT specified:** propose **1-2 concrete format/interface options** before generating bulky deliverables (e.g., *interactive decision matrix HTML* vs *2-page printable Swiss brief* vs *editable 10-node causal diagram*), explaining WHY each fits the audience's Intent Mode (`Persuade | Operate | Read | Experience`) and wait for pick (unless trivial/reversible single-file prototype).

## AI Responsibilities

The AI transforms messy raw thinking into clean, zero-slop, audience-ready artifacts:
- Propose non-obvious high-impact interfaces (interactive scenario sliders, side-by-side tradeoffs explorer, printable 1-pager, statechart, annotated pitch script) when the human asks vaguely for "a summary" or "something to share".
- Enforce strict craft ceilings per medium:
  - **Diagrams:** Cap at `5-15` nodes per diagram (split complex systems into linked sub-views). Short node labels + explicit relationship verbs on edges. *"If a diagram needs a prose paragraph to be understood, redraw the diagram."* For 54-type editorial HTML+SVG schematics or codebase-backed interactive architecture/ERD diagrams (and opt-in One-Page Explainers), route visual execution to `craft-ui` (`Mode E`); otherwise emit editable source (`.mmd` / `.excalidraw`) + rendered view when local tools allow.
  - **HTML Decks & Editorial Docs:** Route interactive browser slide decks to `craft-ui` (`Mode D`, fixed `1920x1080` stage + Speaking vs Reading density). On memos/guides, enforce Diátaxis single-mode clarity (never mix Tutorial, How-to, Reference, and Explanation inside one section) with clean typographic hierarchy (`Swiss` bold brief vs `Plain` quiet essay).
  - **Interactive HTML / Decision Surfaces:** Zero external bloat by default, responsive layout, keyboard/accessibility floor, plus `craft-ui` tactile laws and non-waivable Floor. When materializing heavy grilling tradeoffs or multi-option choices, follow `references/DECISION-SURFACE.md` (live option switcher, reactive impacts, non-authoritative mini-conclusion, human reasoning scratchpad).
- Run `unslop` on every materialized artifact before handoff.

## Protocol

1. **Identify Audience, Job & Intent Mode:** Who consumes this, in what context, and is the job `Persuade`, `Operate`, `Read`, or `Experience`?
2. **Propose Interface (If Unspecified):** Present 1-2 sharply contrasting concrete formats with what each unlocks (using `references/principles/minimize-reader-load.md`) and get quick go-ahead.
3. **Draft Pure Content / Structure First:** Anchor all claims in verified facts + `GLOSSARY.md` terms; mark any missing owner input `[Needs proof: <item>]`. Never invent numbers.
4. **Build the Concrete Artifact:** Write clean output file(s) in the active workspace (or present clean structured artifact if chat-only; use `references/DECISION-SURFACE.md` when building reactive choice/grilling interfaces). For high-stakes artifacts, include a compact **"Considered but Rejected"** table showing 2-3 alternatives deliberately excluded and why.
5. **Run Anti-Slop & Integrity Pass:** Run `unslop` (verifying zero unwaived items from the proposed 20-item ban list + prose slop), verify all internal links/renders work, and check zero private secrets leak if intended for external sharing.

## Output Contract

- **When Interface Unspecified:**
```markdown
## Recommended Interface Options
- **Option 1 (Recommended: `<Format>`):** <why it fits this audience & mode best>
- **Option 2 (`<Alternative Format>`):** <when you would pick this instead>
Pick `1`, `2`, or name your own format to materialize immediately.
```
- **On Materialization:** Deliver the created file path(s) / rendered artifact + a compact summary (`Format & Intent Mode`, `Verified Checks`, `Considered but Rejected` table, and any `[Needs proof]` gaps).

## Failure and Exit Criteria

- **DONE:** Artifact built to medium-specific craft ceilings, passed `unslop` cleanly, zero unverified metrics invented, and interface matched human intent.
- **BLOCKED:** Core message/facts are still unsettled or contradictory; route back to `frame` or `granulate`.
- **Self-Rejection Trap:** Automatically reject if you dumped an unrequested 2,000-word prose wall instead of proposing an interface, stuffed 25+ unreadable nodes into one diagram, mixed Diátaxis modes inside one document, or shipped any banned AI-slop pattern.
