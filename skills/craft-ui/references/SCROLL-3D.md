# Scroll-Driven 3D Camera Flights & Cinematic Landings (`Scroll-World`)

Build continuous scroll-scrubbed camera-flight experiences where visitor scroll drives scene timeline smoothly, falling back cleanly when video generation tools are absent or motion is reduced.

## 1. Camera-Flight Pipeline Architecture
A true pre-rendered camera flight removes visible jump cuts between scenes:
1. **N Establishing Stills:** Consistent brand palette, lighting, and framing per story beat.
2. **N Dive-In Clips:** Camera pushes from exterior establishing shot into each scene's focal interior (`8-10s` source duration).
3. **N-1 Connector Clips:** Camera exits scene `i` and arrives cleanly at the entrance of scene `i+1`.
4. **Portable Scrub Engine:** Zero-dependency vanilla JS maps scroll progress continuously across the concatenated timeline.
- Lock **one video model family** across every clip in a chain so lighting, grain, and lens motion stay consistent.

## 2. Frame-Identical Seam Invariant (Make-or-Break)
Visible pops between scenes happen almost exclusively from mismatched boundary frames:
- Extract every connector clip's boundary frames directly from the **rendered video clips**, NEVER from the original static stills:
  - `connector_start = LAST frame of dive_i.mp4`
  - `connector_end = FIRST frame of dive_{i+1}.mp4`
- Extract with `ffmpeg` frame-exact selection (e.g., `sseof` / last-frame extraction and `-ss 0 -frames:v 1`) after each dive clip passes visual review.

## 3. Portable Zero-Dependency Scrub Engine Contract
Author a framework-agnostic vanilla JS controller that mounts into any container (plain HTML, React `useEffect`, Vue `onMounted`, Next.js):
- **Scroll Budgets:** Configure `diveScroll` (viewport-height multiplier per dive clip, e.g. `1.3` for `130vh`) and `connScroll` (per connector, e.g. `0.9` for `90vh`), plus optional per-section scroll weight.
- **Copy Dwell (`linger` `0..0.6`):** Remap scroll time so camera motion slows around the midpoint where section headline and body reach full opacity, moving briskly across entry/exit edges (`0 = linear`, keep `<= 0.6`).
- **Visual Unity:** Bind page ground `--sw-bg` and ink tokens to the exact scene edge background so poster-to-video transitions stay invisible. Provide section jump nav and clear scroll hint.

## 4. Mobile & iOS Decoder Discipline
Mobile video decoders stall when treated like desktop browsers:
- **Tighter-GOP Mobile Variants:** Encode separate mobile clips (`720p`, frequent keyframes `-g 4`, smaller bitrate) alongside portrait `9:16` `stillMobile` posters for coarse-pointer / `<= 860px` viewports.
- **Seek Coalescing:** Never assign `video.currentTime` while `video.seeking` is true; store latest target time and apply once `seeked` fires so fast scroll flicks never freeze the decoder.
- **iOS First-Touch Priming:** Prime every `<video>` with muted `play() -> pause()` on first user gesture so iOS paints video textures instead of blank black frames.
- **Poster Latch & URL-Bar Immunity:** Keep the still poster rendered above the video until `loadeddata` / first real frame paints (`requestVideoFrameCallback` or first frame check), ignore mobile browser URL-bar height-only resize events, and omit heavy ambient particle loops on mobile.

## 5. Reduced Motion & Standalone Native Fallback
- **`prefers-reduced-motion: reduce`:** Disable video scrub choreography and render crisp static chapter stills in normal linear scroll with full content visibility.
- **Opportunistic CLI Detection:** Detect `monid`, `higgsfield`, `ffmpeg`, `cwebp`, and PIL opportunistically. When video generation CLIs or budgets are unavailable, fall back cleanly without failing to native CSS `animation-timeline: scroll()`, layered SVG parallax depth, or crisp high-contrast chapter storytelling with zero broken dependencies.
