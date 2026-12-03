# Design System Architecture, Tokens & Living `DESIGN.md`

Keep `DESIGN.md` concise, inspectable, and honest. Record proven tokens and intentional tradeoffs rather than aspirational fluff.

## 1. 3-Layer Token Architecture
Separate raw values from component styling across three strict tiers (no literal hex/font values in components):
1. **Primitive Tokens (Values Only):** Raw scale values named by hue/step (`--blue-600: oklch(...)`, `--space-4: 1rem`). Never applied directly in UI components.
2. **Semantic Tokens (Role Aliases):** Purpose-named bindings (`--color-bg-canvas`, `--color-text-secondary`, `--color-border-hairline`) pointing to primitives. Components consume Semantic tokens (or Layer 3 Component tokens below), never Primitives directly.
3. **Component Tokens (Scoped Overrides):** Optional per-component aliases (`--btn-primary-bg: var(--color-accent-solid)`) aliasing Semantic tokens when a component needs scoped state overrides.

### Component State Matrix
Define explicit semantic token mappings across all interactive states before coding components:

| Property | Default | Hover | Active | Focus-Visible | Disabled |
|---|---|---|---|---|---|
| Surface | `--bg-interactive` | `--bg-interactive-hover` | `--bg-interactive-press` | `--bg-interactive` | `--bg-muted` |
| Ink | `--ink-interactive` | `--ink-interactive-hover` | `--ink-interactive` | `--ink-interactive` | `--ink-disabled` |
| Border / Ring | `--border-interactive` | `--border-strong` | `--border-strong` | `3:1+` focus outline | `--border-muted` |

## 2. Color System & OKLCH Ramps
- **Notation Consistency:** Match the project's existing notation (hex, CSS vars, or `oklch()`). For greenfield systems, prefer `oklch()` so perceptual lightness (`L` from `0` to `1`) stays predictable across steps.
- **Minimal Ramp Budget:** Define **one neutral ramp**, **one accent ramp**, and **only status ramps actually rendered** (`error`, `warn`, `ok`). Earn a second accent hue only when two categories must be separated at a glance.
- **Hold Hue & Role Integrity:** Keep one hue end-to-end across a ramp, peaking chroma mid-ramp. Never borrow a separator token as text ink just because today's value happens to match; add a dedicated semantic token instead.
- **Contrast Measurement Rule:** Measure rendered contrast directly (never eyeball): `>= 4.5:1` for regular text (including muted/link/accent labels), `>= 3:1` for large text (`>= 24px` or `>= 18.7px` bold) and essential UI marks/borders/focus outlines. Composite translucent `rgba()` or `oklch(... / alpha)` colors over the exact surface behind them before testing contrast.

## 3. Living `DESIGN.md` Contract Template

```markdown
# Design Contract: <Product / Surface Name>

## 1. Memorable Core & Intent Mode(s)
- **What makes this unmistakably recognizable:** <1 concrete visual/interaction thesis>
- **Business Kind & Surface Modes:** `<Kind>` | `<Surface> -> <Persuade | Operate | Read | Experience>`

## 2. Safe Choices vs Deliberate Risks
- **Safe Choices (Earned Familiarity):** <e.g. standard keyboard nav, calm Operate spacing>
- **Deliberate Risks:** <risk taken> | **Gain:** <why it elevates> | **Cost:** <what must be guarded>

## 3. Core Tokens (5 Groups, Primitive -> Semantic)
- **Palette:** ground, surface, primary-ink, muted-ink, accent, semantic-error/warn/ok
- **Typography:** display voice + reading/UI face (<= 3 families) + strict `rem` scale + `tabular-nums`
- **Spacing & Geometry:** base unit, container max-widths (`60-75ch` prose), concentric radii rule
- **Elevation & Borders:** hairline borders vs 3-layer shadow levels
- **Motion:** duration range (`150-450ms` by size), `ease-out` / `cubic-bezier(0.2, 0, 0, 1)`, `prefers-reduced-motion`

## 4. Decisions Log & Waived Reflexes
- **[YYYY-MM-DD] <Exception>:** Waived <rule> on <surface> | Guard: <evidence> | Reason: <why>.
```

## 4. Design System Extraction (`Code` & `Live URL` Modes)
- **Source-Code Extraction (Zero Build Needed):** Read CSS `:root` blocks, Tailwind configs (`tailwind.config.*` / `@theme`), theme modules, typography imports, and shared UI primitives directly to synthesize `DESIGN.md` and reconcile conflicting token drift.
- **Live-URL Extraction:** When analyzing a live site without source code, inspect rendered computed styles (`getComputedStyle`), loaded `@font-face` families/weights, background/ink frequencies, layout max-widths, and interactive component states via available browser tooling.

## 5. UI Prompt Enhancement & Multi-Page Baton
- **Prompt Enhancement Pipeline:** When turning vague ideas into detailed build specs (for humans, code builders, or optional Stitch MCP tools), expand six explicit slots plus the locked `DESIGN.md` contract: `Platform` + `Page Type` + `Numbered Sections` + `Visual Atmosphere` + `Named Color Roles` + `Specific UI Component Keywords`.
- **Multi-Page Site Baton (`SITE.md` + `DESIGN.md`):** On multi-page sites, maintain `SITE.md` (site vision, completed sitemap so finished pages are never overwritten, open roadmap) alongside `DESIGN.md`, handing each next-page brief the exact token block and structural constraints.

## 6. Stack-Idiomatic Delivery & Optional Stitch MCP Hook
- Deliver clean code in the repository's native stack (plain HTML/CSS, React, Next.js, Tailwind, Vue, Svelte, Astro, or React Native) using existing component primitives rather than forcing foreign wrappers.
- **Opportunistic Tooling:** If a `stitch` MCP server is connected (`list_projects`, `list_screens`, `get_screen`, `generate_screen`), use it to inspect or generate Stitch screens and sync `DESIGN.md`. When absent, run 100% natively in local code with zero external dependencies.
