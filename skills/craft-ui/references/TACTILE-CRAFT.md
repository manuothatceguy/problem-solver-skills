# Tactile Micro-Craft Laws (19 Engineering Rules) & Completeness Floor

Apply these laws directly when building or reviewing any UI surface.

## Geometry, Light & Surfaces
1. **Concentric Border Radii:** For nested containers (`gap <= 24px`), set `outer_radius = inner_radius + padding` (never identical radii creating awkward pinched corners).
2. **Optical Alignment:** Center icons visually, not geometrically (e.g., nudge a play triangle `+2px` right; apply `icon_side_padding = text_side_padding - 2px` inside buttons).
3. **3-Layer Shadows vs Borders:** Use multi-layered low-opacity transparent `box-shadow` (contact + diffuse + ambient) for elevation, and hairline borders (`1px` subtle opacity) for structural containment — avoid muddy grey drop shadows.
4. **Pure Black/White Image Outlines:** Frame photos/avatars with an inset `1px` `rgba(0,0,0,0.1)` (light) or `rgba(255,255,255,0.1)` (dark) outline so bright/dark edges blend cleanly without tinted grey borders.
5. **Edge-Line Container Alignment:** Fix mismatched element alignment at container/token level (`flex` / `grid` baseline), never with magic hacks like `ml-[3px]`.
6. **Refuse Category Slop:** Reject nested cards inside cards, glowing gradients behind text, side-stripe boxes, gradient headline clips, emoji icons in toolbars, and unthemed browser defaults (un-styled scrollbars, selection highlights, carets).

## Typography & Hierarchy
7. **`tabular-nums` Everywhere Numbers Move/Compare:** Tables, prices, timers, counters, and KPI deltas must use `font-variant-numeric: tabular-nums`.
8. **Balanced Wrapping:** Use `text-wrap: balance` on display headings and `text-wrap: pretty` on body copy to kill orphan words.
9. **Antialiased Display & Crisp Weight Pairing:** Tune font smoothing (`-webkit-font-smoothing: antialiased` on dark/dense grounds where appropriate) and pair icon stroke width (`1.5px` vs `2px`) to body text weight.
10. **Role-Scoped Font Discipline:** Never use overused AI defaults (`Inter`, `Space Grotesk`, `Instrument Serif`, `Playfair`) as expressive display voices.

## Motion & Tactile Feedback
11. **Interruptible Transitions Over Keyframes:** Use CSS transitions for interactive toggles/menus/drawers so rapid user reversal interrupts mid-flight smoothly instead of snapping.
12. **Contextual Icon Cross-Fade:** When swapping icon states (copy -> check), transition cleanly (`scale(0.25 -> 1)`, `opacity(0 -> 1)`, `filter: blur(4px -> 0)`, zero bounce).
13. **Honest Press Feedback:** Interactive triggers respond immediately on pointer down (`scale(0.96)` or subtle detent) unless flagged static; zero animation on high-frequency typing/navigation actions.
14. **One Authored Motion Moment:** Reserve expressive choreography for one intentional signature moment per page; keep content 100% readable if JS or motion is disabled (`prefers-reduced-motion`).
15. **Slow-Mo 10% Audit:** Verify tricky transitions at `0.1x` speed mentally or in devtools to catch clipping, orphan frames, or Z-index pops.

## Interaction Resilience & Ergonomics
16. **40-44px Hit Areas:** Keep small icon buttons optically compact while expanding touch/click targets via pseudo-elements to `>= 40x40px`.
17. **Single `currentColor` Icon Strategy:** Drive SVG icons via `currentColor`, distinguishing inactive (outline) vs active (solid/weight shift).
18. **Full 5-State Interaction Matrix:** Every interactive component/view explicitly implements **`loading`**, **`empty`** (useful CTA, not blank box), **`error`** (what failed + why + recovery step), **`success`**, and **`disabled`**.
19. **Accessibility & Viewport Floor:** Semantic landmarks, keyboard focus rings (`:focus-visible`), `>= 4.5:1` text contrast, zero horizontal overflow across mobile/desktop, and `>= 100`ms visual audit before shipping.
