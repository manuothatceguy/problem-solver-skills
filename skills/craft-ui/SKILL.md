---
name: craft-ui
description: "Standalone modular UI design studio: locks surface intent mode (Persuade, Operate, Read, Experience), burns category AI clichés via anti-convergence divergence, enforces 19 tactile micro-craft laws and 5-state completeness, supports strict 1:1 reference fidelity, and writes living DESIGN.md specs. Use for /craft-ui, designing apps, landings, dashboards, or visual artifacts."
disable-model-invocation: true
---

# Craft-UI

## Mandate

Demand 100x visual craft, domain specificity, and functional honesty. Default AI UI templates fail both taste and utility. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): run 100% standalone using the bundled design references (detecting optional local visual tools only as an extra signal), classify EVERY surface by visitor intent before drawing, burn the category's AI default looks, and verify every live state.

## Entry Gate

1. Check lazily for `TASTE.md`, `DESIGN.md`, `PRODUCT.md`, and `GLOSSARY.md`.
2. **Mode Check:** Determine immediately whether the user is asking for:
   - **Original / New Design or Redesign:** Follow Steps 1-5.
   - **1:1 Mockup / Screenshot Fidelity (`image-to-ui`):** Lock strict 1:1 recreation — forbid "helpful redesigns" or layout drift. Compare side-by-side visually against the reference and fix every visible mismatch before closing.
   - **Targeted Refinement:** Route directly to [sculpt](../sculpt/SKILL.md) or [unslop](../unslop/SKILL.md) rather than smuggling a silent rewrite.
3. **HARD STOP on blind coding:** Never generate UI code before locking Surface Intent Mode and naming/burning the category's spent AI defaults.

## AI Responsibilities

The AI acts as both principal design director and detail-obsessed design engineer:
- Classify each surface (or section on hybrid pages) using [INTENT-MODES.md](references/INTENT-MODES.md). Never let a landing page look like a dashboard or documentation read like an ad.
- Break training-data clustering: explicitly name 3 category cliché aesthetics and refuse them before proposing directions.
- Enforce all 19 tactile engineering laws in [TACTILE-CRAFT.md](references/TACTILE-CRAFT.md), full 5-state coverage (`loading`, `empty`, `error`, `success`, `disabled`), and progressive enhancement.
- Never invent fake social proof, fake stats, or dead `"LIVE"` telemetry dots — mark gaps `[Needs proof: <item>]`.
- Opportunistically detect any local browser/screenshot/lint tools if installed; fall back cleanly to standalone HTML/CSS inspection without requiring external plugins.

## Protocol

1. **Lock Surface Intent Mode:** Read [INTENT-MODES.md](references/INTENT-MODES.md) and classify each surface: `Persuade` | `Operate` | `Read` | `Experience` (or `Hybrid` per region). Confirm the single most memorable design goal.
2. **Anti-Convergence Exploration (Skip if 1:1 mode):**
   - Explicitly name 3 AI default looks for this category and ban them.
   - If greenfield or redesigning, propose **3 genuinely non-interchangeable directions** (passing the Swap-the-Headline Test), extract 1 structural discipline from rejected challengers to raise the lead, and keep one honest conventional **Standing Exit**.
   - Inspect 0-3 real-world referents if relevant; separate structural observations from brand elements **NOT to copy**.
3. **Establish `DESIGN.md` Contract (Safe Choices vs Deliberate Risks):** Read [DESIGN-SYSTEM.md](references/DESIGN-SYSTEM.md). Decide tokens, typography (ban overused display clichés like `Inter`/`Space Grotesk`/`Instrument Serif` as display voices), color strategy, and record `Safe Choices` vs `Deliberate Risks` (`gain / cost`). On greenfield creative worlds, finalize `DESIGN.md` once behavior settles so tokens describe proven reality.
4. **Build Against Craft Floor & Tactile Laws:** Apply every applicable rule in [TACTILE-CRAFT.md](references/TACTILE-CRAFT.md). Implement all 5 interactive states and real copy (with explicit `[Needs proof: ...]` placeholders where owner data is pending).
5. **Post-Build Anti-Slop & Independent Audit:** Run [unslop](../unslop/SKILL.md) (checking the proposed 20-item ban list + Real-State Test) and [audit](../audit/SKILL.md) (`overall = min(axes)`). If visual preview/screenshots are available, run atomic 1-fix-per-commit verification; otherwise inspect rendered HTML/CSS carefully before handoff.

## Output Contract

```markdown
## Craft-UI Delivery
- **Surface Mode(s):** `<Persuade | Operate | Read | Experience>` + primary user job
- **Spent Clichés Burned:** <3 category defaults explicitly avoided>
- **Direction / Safe vs Risk:** <chosen thesis + deliberate risks accepted>
- **Craft & State Verification:** <5 interactive states covered, `[Needs proof]` markers if any, tactile checks verified>
- **Unslop & Audit Score:** `min(axes) = <X>/10` (<what takes it to 10>) + artifacts updated (`DESIGN.md`, files)
```

## Failure and Exit Criteria

- **DONE:** Surface modes locked, category clichés rejected, all 5 interactive states implemented, [TACTILE-CRAFT.md](references/TACTILE-CRAFT.md) + [unslop](../unslop/SKILL.md) passed clean, and `DESIGN.md` synchronized.
- **BLOCKED:** Missing product truth (`PRODUCT.md` / primary conversion action / real assets); tag `[Needs proof]` or route to [frame](../frame/SKILL.md) / [ask-others](../ask-others/SKILL.md).
- **Self-Rejection Trap:** Automatically reject if any unwaived item from the proposed 20-item ban list leaked in, a mockup recreation silently redesigned the reference, `empty`/`error` states were omitted, or you invented fake metrics/testimonials.
