# HTML Slide Decks & Interactive Presentations

Build self-contained, browser-native presentations with inline CSS and JavaScript (zero npm build steps, zero generic deck templates).

## 1. Zero-Dependency Delivery & Navigation
- Emit a single portable `.html` file (or clean project-scoped bundle when the repo requires it) with inline styles, inline scripts, and accessible keyboard/touch navigation (Arrow keys, Space, swipe, click targets, and live slide progress indicator).
- Keep all facts, metrics, and quotes strictly grounded in verified input (`[Needs proof: ...]` if missing).

## 2. Fixed 16:9 Stage Invariant (`1920x1080`)
- Author every slide inside a fixed `1920x1080` canvas nested inside a full-viewport wrapper (`width: 100%; height: 100dvh; overflow: hidden;`) that scales uniformly to fit the browser window (`transform: scale(...)` or container aspect-ratio scaling).
- **Never reflow slide content for phones:** letterbox or pillarbox cleanly on narrow viewports so typography, grid placement, and visual hierarchy never break across devices.
- Reserve `clamp()` strictly for outer chrome or small style-preview cards; use fixed coordinates inside the `1920x1080` slide canvas.

## 3. Visibility & CSS Safety Rules
- **Slide Visibility:** Toggle slides strictly via `.active` / `.visible` classes driving `visibility`, `opacity`, and `pointer-events`. Never use `display: none` / `display: block` on slide containers because layout rules such as `.slide-content { display: flex; }` override them and expose every slide at once.
- **No Direct Negated CSS Math Functions:** `-clamp(...)`, `-min(...)`, and `-max(...)` are silently ignored by CSS parsers. Always write `calc(-1 * clamp(...))`.
- **Reduced Motion & No-JS Safety:** Support `prefers-reduced-motion: reduce` and keep slide text readable without waiting on multi-second entrance chains.

## 4. Content Density Mode Gate
Lock density mode BEFORE writing slide markup:
- **Speaking Deck (Low Density):** Live talks and keynotes. One core claim plus one visual/code/chart proof per slide; crisp big type; presenter carries narrative detail.
- **Reading Deck (Structured Density):** Async memos and investor/technical shares. Structured columns, tight scannable tables, explicit takeaways, and readable `>= 16px` equivalent body scale.

## 5. Show-Don't-Tell Style Discovery & Emotional Pacing
- **Visual Mood Previews First:** Instead of asking abstract aesthetic questions, generate 2-3 contrasting compact mood previews (light vs dark, distinct typographic pairings, crisp abstract geometric/CSS composition rather than generic stock illustrations) so the human selects a visual world by eye before building the entire deck.
- **Duarte Sparkline Pacing:** Alternate `"What Is"` (problem/tension) and `"What Could Be"` (resolution/proof) beats across the deck, placing clear visual pattern breaks around `1/3` and `2/3` of the presentation to prevent flat slide fatigue.

## 6. PowerPoint (`PPT` / `PPTX`) Conversion
- Extract real slide text, speaker notes, tables, and embedded images from the source deck first (preserving verified wording and data).
- Rebuild onto the fixed `1920x1080` HTML stage using committed typographic hierarchy and token discipline rather than exporting low-fidelity raster screenshots.
