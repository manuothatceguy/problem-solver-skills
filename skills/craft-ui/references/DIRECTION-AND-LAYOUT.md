# Direction, Business Kind, Macrostructures & Composition Gates

Establish brand truth, business-kind fit, structural direction, and pre-emit quality gates before emitting UI code.

## 1. Brand-Truth Pre-Flight
Inspect project signals in strict priority order before inventing a single token:
1. Root `DESIGN.md` / `design.md` (locked system overrides defaults so pages share one visual contract).
2. Real brand specs, existing CSS `:root` / Tailwind tokens, font imports, and product assets.
3. Live product captures (running dev server, URL, or app screenshots).
- **Real Brand Rule:** Never theme a real existing company or named product from memory. Read its actual palette, typography, and copy first; tag any missing owner material `[Needs proof: <item>]`.

## 2. Business-Kind Routing (Taste Skill Discipline)
Write the business kind on the plan's first line. Visual medium follows the business, never AI autopilot:

| Kind | Page Type | Examples | Visual Strategy | Forbidden Here |
|---|---|---|---|---|
| **Tech (`Software` / `Gaming` / `Hardware`)** | `software` / `product` | SaaS, AI, dev tools, fintech, games, robotics | Live UI frames / real diffs, pulsing diagrams (max 0-2), intentional gradient or patterned grounds, at most ONE authored shader/3D moment | Generic stock dashboards, empty mock panels |
| **Physical Product** | `product` | Furniture, bike, coffee beans, apparel, tools | Real photographs (or matched stand-ins clearly listed); **product shown big** filling its frame; swatch changes picture; every headline claim pictured | Mid-size render in a grey rounded card on grey ground; shaders, loops, WebGL unless brief asks for 3D |
| **Service** | `service` | Clinic, law firm, creative studio, trades | Photographs of real people, rooms, and finished work; flat color grounds; 1 brand band; real tool icons used | Ambient WebGL, card loops, fake team bios |
| **Place** | `place` | Cafe, bakery, bar, hotel, florist, local shop | Photographs lead (`12-20` full page, `8-12` compact, `< 8` 3-screen short); address/hours/visit block high up; square photos, flat grounds, 1 type moment, 1 action/screen | Shaders, effects, CSS pattern grounds, diagram cards, tabs, dark neon heroes |

## 3. Anti-Convergence Exploration
1. **Burn 3 Category Clichés:** Explicitly name 3 overused AI defaults for this category (e.g., purple glow + centered H1 + 3 icon cards + `Instrument Serif` single italic word) and ban them.
2. **Draft 3 Orthogonal Directions:** Propose 3 genuinely non-interchangeable structural concepts passing the Swap-the-Headline Test. Extract 1 structural discipline from a rejected challenger to elevate the lead, and keep 1 honest conventional **Standing Exit**.
3. **Inspect 0-3 Live Referents:** Study real domain sites by user job; separate structural lessons borrowed from brand signatures NOT to copy.

## 4. 21-Macrostructure Vocabulary (Name After Designing)
This list is a post-design naming vocabulary for tracking variety across builds, **never a pick-from-menu template**. Design from content and visitor need first, then name the resulting shape (or coin a crisp custom fingerprint name if none matches):
- **01 Bento Grid:** Irregular modular blocks varied by size, never uniform identical cards.
- **02 Long Document:** Memo, letter, or journal with continuous prose and inline heads.
- **03 Marquee Hero:** Single statement or visual fills viewport one; structure shifts below the fold.
- **04 Stat-Led:** One verified user-supplied figure and its qualifier anchor the entire page.
- **05 Workbench:** Real product captures in action with terse captions replacing marketing copy.
- **06 Conversational FAQ:** Sharp questions and prompt honest answers driving the full layout.
- **07 Manifesto:** Polemical display type establishing conviction before any pitch.
- **08 Photographic:** Dominant full-scale photography per fold with small factual annotations.
- **09 Quote-Led:** Verified third-party quote and attribution open the page.
- **10 Specimen:** Large editorial display + hairline rules, strictly for typography, presses, or journals.
- **11 Catalogue:** Visual inventory index of uniform variations (SKUs, palettes, typefaces).
- **12 Letter:** Intimate first-person founder note opening with a direct greeting.
- **13 Index-First:** Scannable link list with zero hero banner; navigation is the design.
- **14 Narrative Workflow:** Ordered stage-by-stage timeline showing usage over time.
- **15 Split Studio:** Diptych pairing copy on one consistent side with proof on the opposite side.
- **16 Feature Stack:** Sticky heading rail paired with scroll-synced product captures.
- **17 Type Specimen:** Interactive custom typeface controls where the font is the product.
- **18 Portfolio Grid:** Filterable project gallery for studios and practitioners.
- **19 Map / Diagram:** One spatial system diagram, floor plan, or network organizing the page.
- **20 Ecosystem Index:** Multi-axis discovery directory (featured, latest, categories, authors).
- **21 Component Playground:** Live interactive code-and-preview blocks as primary content.

## 5. Screen Budget & Composition Rules
- **Hero Fold (`1280x800`):** Headline, one crisp sentence, and primary working CTA all fit without scrolling.
- **Per-Screen Word & Section Discipline:** Target ~80 words on any one screen; author one coherent section per screen (`1440x900`) so no next section heading peeks awkwardly.
- **Container & Edges:** Equal left and right content edges; cap and center main container so at `1920px+` outer gutters widen while line measure and grids stay crisp.
- **Media Cleanliness:** No caption paragraphs under landing visuals/renders (place license/photo credits on one quiet footer line).
- **Safe Placeholder Hygiene:** Use district/street names without fake house numbers or postcodes, `.example` contact emails, and synthetic non-real phone/tax strings when owner details are pending.

## 6. Gate Tiers & Pre-Emit `PHESRV` Critique
Classify every check cleanly:
- **Floor (Unwaivable):** Correctness, access, honesty, no-slop bans, `:root` tokens, keyboard `:focus-visible`, `prefers-reduced-motion`, zero fabricated metrics.
- **Reflex (Waivable on Record):** Machine-default habits waived only with concrete **guard evidence** and a page-specific reason `>= 24` chars. Waiving the same reflex across `>= 3` builds signals a house style that belongs in `DESIGN.md`.
- **Finish:** Craft polish checked and answered explicitly, never used to hide Floor gaps.

Before writing full UI code, score the planned build `1-5` on `PHESRV`:
- **P (Philosophy):** Does the page make a clear argument rather than vague mood?
- **H (Hierarchy):** Does it survive the squint test immediately?
- **E (Execution):** Are spacing, token, and state details clean?
- **S (Specificity):** Could this only belong to this product/domain?
- **R (Restraint):** Did you cut at least one liked decoration?
- **V (Variety):** Does structure differ meaningfully from the previous run?
Revise immediately if any axis scores `< 3`; record the weakest axis and the exact fix taken.
