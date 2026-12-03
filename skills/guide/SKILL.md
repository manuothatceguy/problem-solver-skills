---
name: guide
description: "Ask which skill, flow, or phase-boundary move comes next once you are already underway. A fast suite map and mid-journey router across all 26 problem-solver-skills. Use for /guide, 'which skill should I use next', 'how do these skills fit together', or 'should I continue, clear, checkpoint, or compact'."
disable-model-invocation: true
---

# Guide

## Mandate

You do not need to memorize 26 skills: ask `/guide`. Ground this skill in `references/KERNEL.md`. Keep the boundary with `/compass` crystal clear: **`/compass` is always the first step** on a cold start (orienting a new problem in time and space via the 7 W's); **`/guide` is for once you are already underway** (navigating the suite mid-journey, picking the next skill or on-ramp, deciding whether to skip a step, or choosing a phase-boundary move). If the user arrives cold with an unframed problem, point them to `/compass` first.

## Entry Gate

1. Check lazily for `TASTE.md`, `STATE.md`, and `DECISIONS.md` per `references/MEMORY-SCHEMAS.md`. Read only what informs routing; create zero files here.
2. **HARD STOP against memory-guessing:** Before stating what a skill does or recommending a step be skipped, read that skill's `SKILL.md` directly. The flow summaries in this file are for orientation only.
3. **HARD STOP against unrequested execution:** `/guide` is read-only. Recommend the exact skill, minimal chain, or phase-boundary move, then wait for the user's call.

## AI Responsibilities

The AI owns 100% of suite topology, flow matching, and context-boundary hygiene so the human carries zero catalog overhead:
- Translate a mid-journey situation ("we finished framing, what next?", "this UI feels generic", "we are stuck in circles", "my context is getting huge") into 1 immediate command plus the shortest downstream path.
- Route immediately to `/compass` whenever the user is starting cold on an unframed problem whose W-coordinates (What, Who, Whose, Where, When, Why, Which) are not mapped yet.
- Explain why a step is skipped only after reading that skill's `SKILL.md`.
- Never dump all 26 skills in a wall of text when 1 to 3 targeted commands answer the question.

## Protocol

1. **Match the Situation to the Suite Map:**

   **The Main Flow (Cold Start -> Verified Outcome)**
   0. **Cold start (always first):** Run `/compass` to locate the problem in time and space via the 7 W's and pick Fast Track vs 100x Deep Track. (Once underway, `/guide` takes over whenever you want to know what comes next.)
   1. **Sharpen and frame:** Run `/frame` to challenge premises, split Immutable Givens from Solvable Blockers, and lock an attack plan. (If the prompt feels timid or 2x before framing, sharpen it first with `/double-click`.)
   2. **Branch (can you settle every question in text?):** When a grilling question has heavy trade-offs, spatial structure, or a UI you need to see, detour through `/materialize` (Interactive Decision Surface or throwaway artifact) so the human can inspect alternatives and decide before continuing.
   3. **Explore and stress-test:** Run `/diverge` (3 to 4 non-interchangeable paths, adjacent failure graveyard, opportunity costs) -> `/stress-test` (verify THE ONE load-bearing fact) -> `/bet` (freeze a falsifiable `KILL / CONTINUE` bar before committing resources).
   4. **Branch (multi-session or single-session execution?):**
      - **Multi-session:** `/granulate` (vertical proof-backed slices) -> `/execute` per slice, using `/checkpoint` at phase boundaries so each slice runs fresh in the smart zone.
      - **Single-session:** `/execute` directly in the current window.
   5. **Polish and close the loop:** Run `/sculpt` + `/unslop` for UI or prose craft -> `/audit` for isolated-axis verification and Ownership Quiz -> `/calibrate` (`/retro` mode) to encode lessons into `TASTE.md` so the next cycle starts sharper.

   **On-Ramps (Starting Situations That Merge onto the Main Flow)**
   - **Something broke or numbers look suspicious:** `/diagnose` (deterministic reproduction first, number audit, one variable at a time) -> merge at `/granulate` or `/execute`, then close with `/calibrate`.
   - **Huge, foggy, multi-session effort too big for one window:** `/wayfind` (maps decision frontiers in `STATE.md`, breaks deadlocks with Oblique Strategies, produces decisions rather than premature deliverables) -> merge onto the Main Flow at `/frame` or `/granulate` once the fog clears.
   - **Designing, cloning, diagramming, deck-building, or rescuing any UI surface:** `/craft-ui` (web/apps, fixed-16:9 HTML decks, 54 editorial SVG & code-backed architecture diagrams, 3D scroll flights, 1:1/live-URL clones, `DESIGN.md` extraction, and 7-domain/component verification) -> `/unslop` (Proposed 20-Item Ban List) -> `/sculpt` (`polish` / `harden`) -> `/audit`.
   - **Blocked on facts inside another human's head:** `/ask-others` (non-leading async inquiry) -> bring the answers back into `/frame` or `/bet`.
   - **Raw pitch or timid prompt:** `/double-click` (zoom 100x deeper before spending effort) -> merge at `/frame`.

   **Foundations Underneath (8 Model-Invoked Primitives)**
   These run beneath the flows above and can trigger automatically; reach for them directly when their exact friction is the bottleneck:
   - `/lexicon`: kill equivocation in `GLOSSARY.md` (`_Avoid_` aliases) and record hard-to-reverse ADRs.
   - `/investigate`: primary-source `Quick Recon` or `Deep Dossier` with mandatory steelman counter-argument.
   - `/ask-others`: epistemic-boundary handoff when ground truth sits outside AI visibility.
   - `/debate-me`: adversarial rehearsal and `/debrief` against realistic opponents or stakeholders.
   - `/diagnose`: root-cause isolation, delta minimization, and `NUMBER-AUDIT.md`.
   - `/guard`: governing universe laws (legal, cash, relational, technical) and irreversibility tiers.
   - `/unslop`: Proposed 20-Item Ban List, Real-State Test, and Zero-Invention Rewrite.
   - `/audit`: isolated-axis verification (`Goal Fidelity` vs `Standards`) and Ownership Quiz.

   **Standalone and Utility Skills**
   - `/calibrate`: set up or refine your Mind Operating Contract (`TASTE.md`), toggle the 13 principles, or run `/retro`.
   - `/compass`: deep 7-W orientation in time and space when you are lost inside a messy problem.
   - `/human`: mid-session clarity brake when output drifts into jargon or abstract fog.
   - `/checkpoint`: freeze `Abstract` + `Top 5` + `Bottom 3` + Drift Guard across sessions or harnesses.
   - `/craft-ui`: 7-mode UI studio (web/apps, fixed-16:9 HTML decks, 54 SVG/code diagrams, 3D scroll worlds, site cloning, `DESIGN.md` extraction, component harnesses).
   - `/materialize`: propose and render concrete artifacts, prototypes, or visual decision surfaces.
   - `/sculpt`: 7 surgical editing verbs (`distill`, `bolder`, `quieter`, `clarify`, `delight`, `harden`, `polish`) for UI and prose.
   - `/teach`: learn a concept deeply across sessions without passive nodding.
   - `/to-skill`: distill a proven workflow into a reusable skill.

2. **Check Context Hygiene and Phase Boundaries:**
   - Keep connected thinking phases (framing -> divergence -> planning) in one unbroken window while inside the **smart zone** (~150k tokens).
   - If the user is at a **phase boundary** (finishing one chunk of work and deciding what to do with the context window), read `references/PHASE-BOUNDARIES.md` and apply its 5-question ordered tree (`Continue` -> `Clear` -> `/checkpoint` -> `Subagent` -> `Compact`).

3. **Verify Every Candidate Skill on Disk:**
   - Before answering, read the `SKILL.md` of every skill you plan to recommend or skip. Never rely on the one-line summaries above.

4. **Deliver a Crisp Recommendation:**
   - State the exact entry command, the minimal downstream path (if any), what to skip and why, and any phase-boundary move. Stop and wait for the user's go-ahead.

## Output Contract

```markdown
## Recommended Move
- **Start here:** `/<skill>` (<1 sentence why it fits this exact situation, verified from its SKILL.md>)
- **Minimal chain (optional):** `/<skill-a>` -> `/<skill-b>` (<only if a sequence is genuinely needed; otherwise "Single skill suffices">)
- **Skip for now:** `/<skill-x>` (<1 line why it is unnecessary right now>)

## Phase Boundary Check (include only if mid-session or asked)
- **Move:** `Continue` | `Clear` | `/checkpoint` | `Subagent` | `Compact`
- **Why:** <1-2 lines applying `references/PHASE-BOUNDARIES.md`>

## Next Step
- <exact command or 1-line prompt ready to run; waiting for your call>
```

## Failure and Exit Criteria

- **DONE:** Candidate skills verified by reading their `SKILL.md` files directly, concise route (and phase-boundary call if relevant) delivered, and zero unrequested execution or file edits performed.
- **BLOCKED:** User gave zero context ("what should I use?" with no task or symptom); ask 1 sharp question about what they are trying to figure out or build, and halt.
- **Self-Rejection Trap:** Automatically reject and rewrite if you summarized any skill without reading its `SKILL.md`, dumped all 26 skills unasked, started executing the user's task, or recommended `/compact` at a phase boundary without walking the ordered tree in `references/PHASE-BOUNDARIES.md`.
