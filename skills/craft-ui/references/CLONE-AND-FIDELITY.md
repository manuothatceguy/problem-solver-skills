# 1:1 Mockup Fidelity & Live-URL Website Cloning (`Cloner`)

Recreate supplied designs or live web experiences faithfully as clean, editable local code. Match observed reality before proposing any new design direction.

## Mode 1: Static Screenshot / Figma 1:1 Fidelity (`image-to-ui`)
1. **Strict Visual Lock:** Recreate the supplied screenshot, mockup, or Figma specification faithfully inside the project's existing tokens, spacing, and component stack.
2. **Zero Silent Redesigns:** Do NOT swap layouts, invent extra cards, rewrite real copy, or alter hierarchy because you prefer a different look.
3. **Visual Diff Verification:** Compare rendered output side-by-side against the reference across desktop and mobile bounds and fix every visible mismatch before closing.

---

## Mode 2: Live-URL & Animated Website Clone (Including Framer / Lenis)

### 1. Route Map & Ownership Plan
- Map every requested source URL to exact local route, component, and asset directories (`src/components/sites/<site>/`, `public/sites/<site>/`) before editing.
- Preserve source pathnames and reproduce query/fragment variations as states of the same route.
- Escape URL segments conflicting with framework routing (`_`, `@`, parentheses, brackets) using the framework's supported mechanism and verify live route resolution.
- When combining multiple origins or adding routes to an existing app, scope fonts, global styles, and layouts cleanly without clobbering existing pages.

### 2. Observe Rules Across Viewports, Never One Snapshot
- **Scroll First:** Scroll top-to-bottom at desktop and mobile widths to trigger lazy media, hydration, and pinned scenes before capturing state or DOM evidence.
- **Drive Real Inputs:** Exercise wheel, touch, keyboard, hover, menus, tabs, accordions, and carousels; scripted `window.scrollTo` bypasses input-attached smooth-scroll listeners.
- **Sweep Widths (`390px` to `> 1920px`):** Narrow around every breakpoint transition to uncover container `max-width` caps, column drops, and swapped crops. A scaled desktop screenshot is never a mobile reference.
- **Framer Inspection Rule:** Framer hides duplicate desktop/mobile trees via breakpoint classes. Inspect **visible computed styles** (`getComputedStyle`, `getBoundingClientRect()`) at each width rather than copying hidden nodes; use `data-framer-name` to identify section boundaries, not generated CSS class names.

### 3. 5-Driver Motion Taxonomy
Classify every observed dynamic behavior by its true mechanism before writing animation code:

| Driver | Evidence to Record | Authentic Implementation |
|---|---|---|
| **Time** | Cycle duration, pause state, loop | CSS `@keyframes`, native video, motion loop |
| **Scroll reveal** | Entry threshold, start/end offset, reverse replay | `IntersectionObserver` + CSS transitions |
| **Continuous scroll** | Scroll distance, pin duration, layer speeds | Scroll progress + CSS vars / timeline / engine |
| **Click / hover** | Trigger, state change, dismissal behavior | Component state + CSS transition |
| **Pointer / canvas** | Cursor response, shader/renderer identity | Matched renderer or explicit disclosed fallback |

- Never fake a continuous scroll-pinned scene using click tabs (that produces a different product).
- Detect smooth-scroll libraries (`html.lenis` or `window.lenis`) and copy exact options; always clean up `requestAnimationFrame` loops and listeners on component unmount.

### 4. Real Assets & Computed Styles
- Use actual source text and real loaded files (`currentSrc`, `srcset`, crop position, `alt`), never lookalike placeholder icons or fonts with mismatched glyph widths.
- **CDN Byte Check:** Verify downloaded image bytes and MIME headers (`file` / magic bytes) because CDNs frequently serve AVIF or WebP bytes at `.png` URLs.
- **Font Weight Verification:** Inspect actual loaded `@font-face` files and weights before declaring CSS (prevent a static Medium file pretending to be a full variable family).
- **Standalone SVG Check:** Keep `xmlns`, `viewBox`, `<defs>`, gradients, masks, and referenced symbols intact when exporting inline SVGs; verify they render both inline and via `<img>`.
- Preserve full multi-object animation cycles (watch a complete loop so staggered sequences are not collapsed into pulsing clones).

### 5. Clean Semantic Rebuild & Verification
- Author clean semantic components and local styles. Screenshots, iframes, and minified production bundles are inspection evidence ONLY, never code to paste into the app.
- Verify **initial**, **active**, and **settled** states side-by-side at matching positions. Check mobile horizontal overflow and failed assets separately from visual similarity, and disclose any unimplemented WebGL/canvas effect honestly rather than passing a still image off as live behavior.
