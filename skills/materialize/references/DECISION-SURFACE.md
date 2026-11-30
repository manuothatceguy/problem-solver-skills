# Interactive Decision Surface (Visual Grilling Mode)

Shared contract for [frame](../../frame/SKILL.md), [diverge](../../diverge/SKILL.md), [stress-test](../../stress-test/SKILL.md), and [materialize](../SKILL.md).

## When to Offer or Build

Offer (or generate immediately when the user asks) an Interactive Decision Surface whenever a grilling question, tradeoff, or multi-option fork satisfies ANY of:
- Heavy domain context that overflows linear chat (`>= 3` interdependent consequences, rules, or stakeholder incentives).
- Parallel worlds or structural options whose differences are spatial, temporal, relational, or economic rather than purely verbal.
- Moments where linear chat prose invites passive skimming or cognitive surrender ([no-cognitive-surrender.md](../../../principles/no-cognitive-surrender.md)).

Do NOT force an HTML file for quick, light questions that resolve cleanly in 3 lines of chat.

## Mandatory 5-Part Reactive HTML Contract

Deliver ONE self-contained, zero-dependency HTML file that opens cleanly offline via double-click (zero external CDN scripts required; crisp responsive CSS + plain vanilla JS):

1. **Pinned Context & Immutable Givens Strip:**
   - Top bar anchoring the active question, canonical `GLOSSARY.md` definitions, and unchangeable **Immutable Givens** so context never drifts while toggling choices.
2. **Neutral Option Switcher (+ Custom Variable / Rule Toggles):**
   - Clean buttons/tabs across all distinct paths plus the honest conventional **Standing Exit** (and optional [break-one-rule.md](../../../principles/break-one-rule.md) or scenario sliders).
   - **No bias styling:** Never hide tradeoffs or style one option with dark-pattern urgency to nudge blind clicks.
3. **Live Reactive Impact Surface:**
   - Selecting any option transforms the visible interface immediately to show real structural contrast:
     - **Visual State Preview:** Live flow diagram, timeline shift, stakeholder reaction matrix, runway/resource meter, or premise-to-consequence map specific to that choice.
     - **Doors Opened vs Doors Closed:** Explicit perceptual opportunity cost bought and foreclosed by picking this option.
     - **Universe-Law & Guard Check:** Active `Tier 1 / Tier 2 / Tier 3` irreversibility status and any constraint warnings.
     - **Honest Evidence Markers:** Explicit `[Needs proof: <item>]` badges where external truth is missing — zero invented metrics.
4. **Non-Authoritative Mini-Conclusion (Thinking Aid):**
   - A compact `2-3` sentence synthesis explaining the core tension of the currently selected option.
   - Explicitly labeled **Thinking Aid (Not a Verdict)** — frames the tradeoff sharply while leaving deliberate cognitive space for the human to agree, reject, or invent Option N+1.
5. **Human Reasoning Scratchpad & Copy-Back:**
   - Interactive textarea (`"My reasoning, objections, or rule I want to break"`) plus a one-click **`Copy Decision Brief`** button that serializes the selected option, toggled assumptions, and the human's own rationale for pasting back into the active chat session.

## Taste & Anti-Surrender Floor

- Strictly enforce [unslop](../../unslop/SKILL.md) (all 20 visual/copy bans — zero cream backgrounds, zero pulsing green dots, zero sparkle icons, zero made-up stats, zero card-in-card walls) and `Operate` / `Experience` micro-craft from [craft-ui](../../craft-ui/SKILL.md).
- Keep working memory capped (`<= 4` primary panels visible per state); hide non-selected variant noise cleanly until toggled.
