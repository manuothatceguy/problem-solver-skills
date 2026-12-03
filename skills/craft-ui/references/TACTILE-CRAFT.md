# Tactile Micro-Craft Laws, Exact Values & 10-Priority UX Floor

Apply these engineering rules when building or auditing any UI surface. Enforce them in strict priority order so foundational accessibility and layout defects are never masked by cosmetic polish.

## 10-Priority UX Discipline Order (UI/UX Pro Max)
1. **Accessibility (CRITICAL):** Semantic native controls, keyboard nav, contrast, focus visibility, ARIA names.
2. **Touch & Interaction (CRITICAL):** Generous hit targets, clear target separation, immediate tactile feedback.
3. **Performance (HIGH):** `CLS < 0.1` (explicit dimensions or reserved aspect space), WebP/AVIF media, lazy offscreen loading.
4. **Style & Medium Fit (HIGH):** Business-kind discipline, zero mixed flat/skeuomorphic drift.
5. **Responsive Layout (HIGH):** Fluid mobile-first grids with zero horizontal clipping across breakpoints.
6. **Typography & Color (MEDIUM):** Readable body scale, semantic token discipline.
7. **Motion Physics (MEDIUM):** Frequency-gated GPU-composited motion with reduced-motion fallback.
8. **Forms & Feedback (MEDIUM):** Persistent visible `<label>`, inline error recovery near the field, progressive disclosure.
9. **Navigation Patterns (HIGH):** Predictable history/back behavior, shallow top nav (`<= 5` primary items on compact bars), deep links.
10. **Charts & Data (LOW):** Direct labels, zero redundant encodings, accessible non-color differentiators.

---

## Geometry, Light & Surfaces
1. **Concentric Border Radii:** For nested containers (`gap <= 24px`), set `outer_radius = inner_radius + padding` (never identical radii creating pinched corners).
2. **Optical Alignment:** Center icons visually, not geometrically (nudge a play triangle `+2px` right; apply `icon_side_padding = text_side_padding - 2px` inside buttons).
3. **3-Layer Shadows vs Hairlines:** Use multi-layered low-opacity `box-shadow` (contact + diffuse + ambient) for true floating elevation, and `1px` subtle hairline borders for structural containment. Never muddy grey drop shadows.
4. **Pure Black/White Image Outlines:** Frame photos/avatars with an inset `1px` `rgba(0,0,0,0.1)` (light) or `rgba(255,255,255,0.1)` (dark) outline so edges separate cleanly without tinted grey borders.
5. **Edge-Line Container Alignment & Source Order:** Fix alignment at container/token level (`flex`/`grid` baseline), never with magic offsets like `ml-[3px]`. Visual order MUST match DOM order (never reorder reading flow with CSS `order` or `row-reverse`); reserve width headroom for translated/i18n/RTL strings.
6. **Refuse Category Slop:** Reject card-inside-card stacks, glowing hero blur blobs, colored left-border callout stripes, gradient headline clips, emojis as UI icons, eyebrows / tracked-caps labels, middle-dot meta chains, and unthemed browser scrollbars/selections.

## Typography & Product Writing
7. **`tabular-nums` Everywhere Numbers Move/Compare:** Tables, prices, timers, counters, and KPI deltas must use `font-variant-numeric: tabular-nums`.
8. **Balanced Wrapping & Safe Overflow:** Apply `text-wrap: balance` on display headings (`overflow-wrap: break-word; min-width: 0`) and `text-wrap: pretty` on body prose.
9. **True Font Weights & Measured Scale:** Limit to `<= 3` font families. Use unitless `line-height` (`~1.5` body, tighter on display). Never use font weights `< 400` below `18px` (`100-300` belong at `>= 28px`). Load every declared weight/style via real font files (prevent browser faux-bold/italic), set `>= 16px` on form inputs to prevent iOS auto-zoom, and pair icon stroke width (`1.5px` vs `2px`) to text weight.
10. **Role-Scoped Font Discipline & Product Copy:** Never use overused AI defaults (`Inter`, `Space Grotesk`, `Instrument Serif`, `Playfair`) as expressive display voices. Inventory existing UI/i18n copy first so one noun names one object and one verb names one action; write directly (`"you"`), keep tone calm and explicit in errors/destructive actions (zero playfulness under data-loss risk), and verify every claim against real facts (`[Needs proof]` when missing).

## Motion & Tactile Feedback (Exact Physics)
11. **Frequency-Gated Motion & Transitions Over Keyframes:** Keystrokes, table row hovers, and tab panel swaps change instantly or `<= 150ms` (`opacity` / `background-color`). High-frequency menus (command/context palettes) skip opening animations and animate close only. Drive interactive states with interruptible CSS transitions or `bounce: 0` springs (`{ type: "spring", duration: 0.3|0.4|0.45, bounce: 0 }`, CSS fallback `cubic-bezier(0.2, 0, 0, 1)`), never fixed `@keyframes`. Never use `transition: all`; never animate `width`, `height`, `top`, or `left`.
12. **Size-Scaled Durations, Scale & Travel Distances:** Scale speed to surface size (exits always shorter than enters):
    - Tooltips/small tags: `150ms` enter, `0.96-0.97` scale.
    - Dropdowns/menus: `250ms` enter / `150ms` exit, `8-32px` travel from trigger.
    - Modals/drawers/sheets: `350-450ms` enter, `0.98-0.99` scale (or `<= 70%` travel from edge).
    - Text swap `4px`; page transition `8px`; always set `transform-origin` toward the trigger.
13. **Honest Press & Contextual Icon Cross-Fade:** Pressed interactive buttons scale to `0.96` over `150ms` `ease-out` (disabled buttons never scale; provide a `static` opt-out for high-frequency inputs). Contextual icon swaps (copy -> check) cross-fade cleanly (`scale(0.25 -> 1)`, `opacity(0 -> 1)`, `blur(4px -> 0)`, `300ms`, zero bounce).
14. **One Authored Motion Moment & State Hygiene:** Reserve expressive choreography (`100ms` semantic stagger, `4px` blur, `12px` Y over `300ms`) for ONE infrequent signature moment per page. Set `initial={false}` on state-swap `AnimatePresence` (skip mount flash), keep every shared `layoutId` strictly unique per pair, leave `prefers-reduced-motion: reduce` clean, ensure content stays visible with JS off, and pair every animated state change with a static cue (color/icon/label).
15. **Slow-Mo `0.1x` Audit:** Inspect non-trivial transitions at `0.1x` speed in devtools or trace frames mentally to catch clipping, Z-index pops, or double mounts.

## Accessibility (WCAG 2.2 AA) & Interaction Resilience
16. **Native Semantics & Focus Rings:** Use `<button>` for actions and `<a href>` (supporting Cmd/Ctrl/middle-click) for links, never `<div onClick>`. Use native `disabled` for unavailable controls (reach for `aria-disabled="true"` only when keyboard focus must remain, and block click/Enter/submit in code). Style `:focus-visible` (never bare `:focus` or `outline: none` without a verified `>= 3:1` contrast ring).
17. **Hit Areas & `currentColor` Icons:** Expand small icon triggers via pseudo-elements to `>= 40x40px` (`44x44px` preferred on touch) with `>= 8px` spacing between adjacent targets. Drive SVG icons via `currentColor`, pairing inactive (outline) vs active (solid/weight shift).
18. **Full 5-State Interaction Matrix:** Every interactive component and data view explicitly implements **`loading`**, **`empty`** (clear explanation + next action, never blank box), **`error`** (what failed + why + recovery step), **`success`**, and **`disabled`**.
19. **Viewport, Grid & Zoom Floor:** Set `overflow-x: clip` on `html` and `body` (never `hidden` or `100vw`); give image-bearing grid tracks `minmax(0, 1fr)`; verify zero horizontal overflow across mobile (`390px`) to ultrawide (`1920px+`) and `200%` text zoom, plus keyboard-only and screen-reader traversal.
