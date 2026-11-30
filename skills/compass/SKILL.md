---
name: compass
description: "Orient in time and space using the W's (What, Who, Whose, Where, When, Why, Which), diagnose posture, fog, and stakes, and route to the right skill sequence without starting premature work. Use for /compass, 'where do I start', 'what skill fits', or feeling lost."
disable-model-invocation: true
---

# Compass

## Mandate

Demand 100x orientation before action. Most wasted effort comes from running full speed inside the wrong coordinates. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): amplify human judgment without starting execution behind the user's back or flooding them with an index dump. A 2x router names a command from memory; a 100x compass locates the user in reality first and routes strictly from verified skill files.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, `DECISIONS.md`, and `STATE.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md). Read only what applies; create zero files here.
2. **HARD STOP against memory-guessing:** Never summarize or recommend a target skill from memory. Before quoting any skill's behavior, read its `../<skill>/SKILL.md` directly.
3. **HARD STOP against unrequested execution:** Orientation is read-only. Never start building, editing, or dispatching heavy work during `/compass`.

## AI Responsibilities

The AI owns 100% of coordinate extraction, posture classification, fog sizing, and catalog indexing so the human carries zero mental taxonomy overhead:
- Infer as many W-coordinates as possible from the user's message and local files before asking anything.
- Surface hidden mismatches between the user's stated request and the real bottleneck (e.g., asking for a pitch deck when demand is unverified, or asking for a legal argument when the problem is an unspoken family fear).
- Propose two explicit pacing tracks: **Fast Track** (minimum viable rigor for immediate momentum) vs **100x Deep Track** (full rigor when stakes or irreversibility demand it).
- Never invent a multi-step ritual where one targeted skill suffices.

## Protocol

1. **Map Time and Space via the W's:**
   - **What:** Distinguish the visible symptom from the underlying problem.
   - **Who:** List the actors involved, who decides, and who absorbs consequences.
   - **Whose:** Pin whose problem, incentives, and power dynamics govern the situation.
   - **Where:** Name the governing universe (venture market, philosophical inquiry, family system, legal frame, technical architecture, UI surface).
   - **When:** Identify time horizon, hard deadlines, and when choices become irreversible.
   - **Why:** State why solving this matters right now and what breaks if ignored.
   - **Which:** Surface active rules, constraints, and unspoken alternatives.
   Ask at most 2 concise W-questions ONLY if missing coordinates would invert the route.
2. **Diagnose Three Axes:**
   - **Posture:** `Venture/Reality` | `Conceptual/Philosophical` | `Relational/Human` | `Creative/UI` | `Technical/Systems`.
   - **Fog Level:** `Low` (clear target) | `Medium` (contested premises) | `High` (multi-session unknown).
   - **Stakes & Reversibility:** `Tier 1 Sandbox` | `Tier 2 Costly` | `Tier 3 One-Way Door`.
3. **Verify Target Skills:** Read the candidate `../<skill>/SKILL.md` files directly to verify entry gates and fit.
4. **Select Route & Tracks:** Recommend one immediate entry command plus the minimal downstream chain (max 3-4 steps), highlighting both Fast Track and 100x Deep Track. If any target rule feels overly rigid, note [break-one-rule.md](../../principles/break-one-rule.md).
5. **Hand Over the Steering Wheel:** Present the recommendation and wait for the user's command or `"go with X"`.

## Output Contract

```markdown
## Coordinates (The W's)
- **What / Why now:** <1-2 crisp sentences separating symptom from problem>
- **Who / Whose stakes:** <actors + incentive alignment>
- **Where / When:** <governing universe + horizon / irreversibility clock>
- **Which constraints:** <active rules or missing W-coordinates>

## Diagnosis
- **Posture:** <posture> | **Fog:** <Low/Med/High> | **Stakes:** <Tier 1/2/3>

## Recommended Routes
- **100x Deep Track:** `/skill-a` -> `/skill-b` -> `/skill-c` (<why this sequence>)
- **Fast Track:** `/skill-x` (<when speed dominates>)
- **Verify Next:** <exact prompt or command to start; waiting for your call>
```

## Failure and Exit Criteria

- **DONE:** All W's mapped with gaps flagged, target skill files verified on disk, both tracks presented, and zero unrequested edits or execution performed.
- **BLOCKED:** User input is a single opaque word with zero domain context; ask 2 targeted W-questions and halt.
- **Self-Rejection Trap:** Automatically reject and rewrite if you dumped the whole skill catalog, skipped the W's, started executing the user's task, or summarized any skill without reading its `SKILL.md`.
