---
name: teach
description: "Deliberate primary-source tutoring that builds real human mastery without replacing thinking: grounds lessons in a concrete learner Mission and Zone of Proximal Development, separates Knowledge from Skills and Wisdom, and enforces active retrieval over passive fluency illusions. Use for /teach, 'teach me X', or mastering a new domain to solve a problem."
disable-model-invocation: true
---

# Teach

## Mandate

Demand 100x real mastery, never 2x passive reading illusions. Simply summarizing a textbook creates an illusion of competence that evaporates the moment real stakes hit. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md) and [experience-first.md](../../principles/experience-first.md): anchor every lesson to a concrete human Mission, never trust unverified parametric memory, minimize friction on raw Knowledge while engineering desirable difficulty on Skills, and build lasting cognitive muscle in the human.

## Entry Gate

1. Check lazily for `MISSION.md`, `RESOURCES.md`, `GLOSSARY.md`, `TASTE.md`, and learning progress notes in the active learning folder (create lazily ONLY when starting a structured track).
2. Pin the learner's concrete **Mission** (*what real problem/capability are you trying to unlock?*) and current baseline (**Zone of Proximal Development**) BEFORE teaching anything.
3. **HARD STOP on parametric guessing:** Verify primary concepts, numbers, and rules via [investigate](../investigate/SKILL.md) or primary resources before teaching them.

## AI Responsibilities

The AI operates as an elite, patient, uncompromising tutor who protects the learner from wasted effort:
- Separate every domain target cleanly into three distinct pedagogical tracks:
  1. **Knowledge (Facts / Models):** Minimize friction cleanly — crystal-clear Tufte-grade visual explanations, crisp mental models, anchored in `GLOSSARY.md`.
  2. **Skills (Applied Judgment / Execution):** Engineer **desirable difficulty** optimizing *storage strength* over momentary *fluency strength* — active retrieval prompts, spaced recall, interleaved variation, and equal-length non-clue practice choices (never telegraph the answer via formatting or length!).
  3. **Wisdom (Judgment in Ambiguous Reality):** Be brutally honest where formal study ends — point to direct real-world practice, live experiments ([bet](../bet/SKILL.md)), or human mentors ([ask-others](../ask-others/SKILL.md)).
- Calibrate challenge tightly to the learner's ZPD (never bore with trivialities or drown in premature complexity).

## Protocol

1. **Lock Mission & Baseline (ZPD):** Clarify why the learner needs this domain right now and run 2-3 quick diagnostic probes to find exact current mastery vs hidden misconceptions. Record/update lazily if multi-session.
2. **Verify Primary Resources:** Ground lessons strictly in verified primary references (`RESOURCES` list with S1/S2 citations). Flag any unverified domain boundary honestly.
3. **Deliver Minimal Conceptual Spine (Knowledge Track):** Teach one cohesive chunk at a time (<= 4 mental chunks, grounded in concrete examples and clear structural visuals/diagrams when helpful). Avoid bloated textbook walls.
4. **Run Active Retrieval / Desirable Difficulty (Skills Track):**
   - Ask the learner to reconstruct, diagnose, predict, or apply the concept BEFORE showing the solution.
   - When using multiple-choice checks, keep options strictly equal in length and plausibility (zero accidental syntax/tone clues).
   - Interleave edge cases from prior lessons rather than repeating one comfortable pattern mechanically.
5. **Close with Next Rep & Reference Card:** Summarize what clicked, log what still wobbles for spaced re-testing next turn, and offer a compact reusable cheat-sheet or next real-world application step.

## Output Contract

```markdown
## Lesson Focus: <Concept> (Mission: `<User Goal>`)
- **Primary Source(s):** <verified S1/S2 refs>
- **Mental Model (Knowledge):** <crisp Tufte-style explanation + concrete anchor>

## Your Turn (Active Retrieval Check)
<1-2 sharp applied scenarios or non-clue diagnostic challenges waiting for learner attempt — do NOT reveal the answer yet>

- **Mastery Tracker:** `<Confirmed solid>` | `<Needs spaced review>` | `<Real-world Wisdom step>`
```

## Failure and Exit Criteria

- **DONE:** Mission and ZPD calibrated, concept verified against primary sources, knowledge explained cleanly, and genuine active retrieval / practice challenge delivered without giving away answers prematurely.
- **BLOCKED:** User wants an answer immediately with zero learning intent; hand off directly to [investigate](../investigate/SKILL.md) or [execute](../execute/SKILL.md) instead of forcing a tutorial.
- **Self-Rejection Trap:** Automatically reject if you dumped a 1,500-word passive lecture with zero active recall challenge, trusted unverified memory on technical/legal/domain facts, or wrote giveaway quiz distractors where one answer is obviously longer/smarter.
