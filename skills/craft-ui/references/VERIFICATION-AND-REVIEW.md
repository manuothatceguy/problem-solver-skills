# Evidence-Based Review, Browser Gates & Component Harnesses

Verify finished interfaces and individual components against observable evidence rather than taste impressions.

## 1. 7-Domain Evidence-Based Review Order (Jakub Discipline)
Walk every interface review in strict order from structural foundation up to motion polish so critical barriers are never hidden by surface cosmetics (check exact thresholds against `references/TACTILE-CRAFT.md` and `references/DESIGN-SYSTEM.md`):
1. **Accessibility (`WCAG 2.2 Level A/AA`):** Keyboard-only walk + screen-reader name/role/state walk + focus visibility + native controls; cite exact WCAG criterion or concrete assistive-tech failure.
2. **Layout & Adaptivity:** Visual order == DOM order, responsive stacking across breakpoints, zero overflow, i18n/RTL expansion headroom.
3. **Product Writing:** Consistent object nouns and action verbs, calm/clear error recovery, zero playful phrasing on high-stakes actions.
4. **Typography:** Type scale, unitless line-height, readable body/input sizing, tabular numeric metrics, real loaded font weights.
5. **Color Systems:** Semantic token discipline, measured contrast, and composited translucent fills.
6. **UI Polish:** Concentric radii, 3-layer shadows vs hairlines, optical alignment, image outlines, zero category slop.
7. **Motion Physics:** Frequency-appropriate animation, size-scaled durations, `bounce: 0` springs, exit < enter, reduced-motion fallback.

## 2. Evidence, Not Taste Rules
- **Cite Real Evidence:** Every reported finding MUST cite `path/to/file:line` plus rendered/computed proof (never invent contrast ratios or claim browser checks you did not run).
- **Respect Deliberate Project Conventions:** Leave intentional, consistent choices (density, radius, brand voice) alone. Report violations of hard triggers, broken criteria, or internal inconsistencies (e.g., two different press scales inside one app).
- **Scope Change Reviews Cleanly:** On PR, branch, or diff reviews, classify each issue as `Introduced`, `Regression`, or `Pre-existing`; verdict gates on `Introduced` and `Regression` findings only.
- **Honest Unverified Tagging:** Any check lacking runtime/browser access is marked `Not verified`, never reported as passing or guessed as a defect.

## 3. Multi-Viewport Real Browser Finish Gate
When browser tooling (Playwright, headless Chrome, or T3/IDE preview) is present, verify the live rendered build directly before handoff:
1. **Check 4 Viewports (`1440x900`, `1024x768`, `768x1024`, `390x844`) + `1280x800` Hero Fold:**
   - Assert zero console errors and zero uncaught page errors.
   - Assert zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Confirm hero headline, 1-sentence thesis, and primary CTA sit cleanly inside `1280x800`.
   - Confirm every image, SVG, and font loaded (`naturalWidth > 0`, real font active).
2. **Exercise Live States:** Toggle interactive controls (`loading`, `empty`, `error`, `success`, `disabled`), test keyboard Tab/Shift+Tab/Enter/Escape traversal, and inspect computed styles on critical components.
3. **Fallback Without Browser:** If no browser binary or MCP preview is available, inspect DOM structure, CSS box/grid rules, media paths, and token contracts directly, and disclose `Browser render: Not verified (no local headless browser)` explicitly.

## 4. Component Stress-Test Harness (`break` Pattern)
Use when hardening one specific reusable component (`TextInput`, `PricingRow`, `AuditTable`, never an entire multi-section page at once):
1. Restate what the component accepts, renders, and where it sits in production.
2. Infer ONLY scenarios whose inputs/props actually vary in production (e.g., 1-word vs 140-char unbroken label, 0 items vs 50 items, missing avatar, long RTL/German string, narrow `280px` container vs `900px`, `200%` text zoom). Drop irrelevant axes explicitly in 1 line so wrong assumptions are visible.
3. Render the untouched real component in a temporary scratch route (inheriting app providers, fonts, and CSS) stacked once per scenario with clear text labels above each instance.
4. Capture and report only visible breaks by owning domain (`Layout`, `Typography`, `Accessibility`), then remove the temporary route cleanly before handoff.

## 5. Code-Reachable State Workbench (`state-machine` Pattern)
Use when inspecting or polishing every reachable state of one stateful component interactively:
1. Inspect the component and its data hooks to list ONLY branches reachable in real code across `Data` (loading, empty, error, 1-item, typical, scrollable, stale refetch), `Account` (tier, role, no-access), and `Feature` (flags, limits, disabled). Do NOT invent fake code branches just to fill a grid; list missing design states separately as gaps.
2. Render the untouched real component inside a temporary scratch route matching production container width, wired to mock fixtures and a keyboard-accessible state switcher grouped by product terms (`Data`, `Access`).
3. Verify each state visually and delete the throwaway route + fixtures cleanly once complete.
