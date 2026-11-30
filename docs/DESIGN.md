# Design System Contract — Problem-Solver Skills (Swiss Monolith)

## Surface Intent Modes
- **Diagnostic Triage & 25-Skill Catalog:** `Operate` (speed, accuracy, tabular scanability, zero decorative noise).
- **Concrete Cases & A4 PDF Field Manual:** `Read` (calm 60–70ch reading measures, high contrast, structural hairline rules).

## Category AI Clichés Explicitly Burned
1. Dark-mode purple/cyan neon hero with ambient radial glow blobs.
2. Warm cream `#FAF8F5` pseudo-editorial background with `Instrument Serif` single-italic headline gimmick.
3. SaaS 3-column icon-in-tinted-box feature cards with decorative `01 / 02 / 03` eyebrows and fake `"LIVE"` dots.

## Palette Tokens
- `--ground`: `#FFFFFF` (stark architectural paper)
- `--surface-subtle`: `#F4F4F5` (cold neutral tint for code blocks and hover states)
- `--rule`: `#E4E4E7` (hairline structural divider)
- `--rule-strong`: `#09090B` (primary Swiss section anchor)
- `--ink`: `#09090B` (primary text, `19.9:1` contrast on white)
- `--ink-muted`: `#52525B` (secondary metadata, `7.5:1` contrast on white)
- `--signal`: `#DC2626` (International Vermilion, reserved strictly for active commands, primary CTA, and focus rings)

## Typography
- **Display & UI:** `'IBM Plex Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` (weights `400`, `500`, `600` only; zero `800`/`900`).
- **Commands & Coordinates:** `'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace` with `font-variant-numeric: tabular-nums`.
- **Wrapping:** `text-wrap: balance` on display headings; `text-wrap: pretty` on body prose.

## Safe Choices vs Deliberate Risks
- **Safe Choices:** Standard top navigation, explicit form labels, `>= 40px` hit areas, `>= 7:1` text contrast, keyboard `:focus-visible` rings, `prefers-reduced-motion` support, zero JS build pipeline for GitHub Pages.
- **Deliberate Risks:**
  - *Zero cards and zero drop shadows on web* — **Gain:** unmistakable Swiss typographic authority and instant scanability. **Cost:** hierarchy relies entirely on spacing, alignment, and 1px hairline discipline.
  - *Single vermilion accent on stark white* — **Gain:** commands and active states pop without color noise. **Cost:** requires strict restraint so vermilion never becomes decorative wallpaper.

## 5-State Interaction Coverage
- **Default / Loaded:** Full 26-skill dataset rendered immediately (no skeleton flash).
- **Empty:** Search filter with zero matches renders a clear message and one-click `Reset filters` button.
- **Success:** Copy prompt / command / install snippet triggers contextual icon cross-fade (`scale 0.25 -> 1`, `opacity 0 -> 1`, `blur 4px -> 0`) and `Copied` confirmation.
- **Error / Fallback:** Clipboard API fallback using `execCommand('copy')` if clipboard permission is blocked in non-HTTPS contexts.
- **Disabled / Reduced Motion:** `prefers-reduced-motion: reduce` disables press scale and cross-fade motion while keeping all state changes clear.
