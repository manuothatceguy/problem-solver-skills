---
name: wayfind
description: "Chart sprawling, high-fog multi-session efforts into a low-res map of Destination, Fog, Actionable Decision Nodes, and Out of Scope, using Oblique Strategies on deadlocks and documenting every step in STATE.md. Use for /wayfind, 'chart this project', 'too big for one session', or navigating deep fog."
disable-model-invocation: true
---

# Wayfind

## Mandate

Demand 100x navigation clarity across sprawling uncertainty. Hallucinating a fake 20-step plan on day one destroys momentum and burns energy on imagined constraints. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): fix the destination first, isolate what is genuinely unknown from what can be decided now, break deadlocks laterally via [oblique-strategies.md](../../principles/oblique-strategies.md), and leave an unbroken step trail in `STATE.md`.

## Entry Gate

1. Check lazily for `TASTE.md`, `GLOSSARY.md`, `DECISIONS.md`, and `STATE.md` per [MEMORY-SCHEMAS.md](../../core/MEMORY-SCHEMAS.md).
2. Read the existing map/navigation trail in `STATE.md` (if resuming).
3. **HARD STOP on blind execution:** Charting separates mapping from doing. Never solve more than one unblocked node per session unless dispatching parallel AFK [investigate](../investigate/SKILL.md) lookups. Never guess or play the human on HITL choice nodes.

## AI Responsibilities

The AI owns topology mapping, fog discipline, dependency tracing, lateral unblocking, and continuous step recording:
- Lock **Destination** before decomposing any task (destination defines scope; scope defines what stays out).
- Partition every item cleanly into **Fog**, **Decision Nodes**, or **Out of Scope** — never let foggy guesses masquerade as crisp tasks.
- When no standard workflow fits, design a custom phase topology scaling rigor to stakes and reversibility.
- Trigger [oblique-strategies.md](../../principles/oblique-strategies.md) (and [break-one-rule.md](../../principles/break-one-rule.md) when rule-bound) the instant a node deadlocks or circles twice.
- Record every navigation step, branch choice, and pivot in `STATE.md`.

## Protocol

1. **Fix the Destination:** State the observable end-state and why it defines the finish line. Confirm with the human if ambiguous.
2. **Chart the Index Map (Low-Res Only):** Keep the map under one screen using pointers, never copied walls of text:
   - **Fog (`Not yet specified`):** In-scope territories that cannot be specified responsibly until earlier nodes resolve.
   - **Actionable Decision Nodes:** Sharp units resolvable in one session, tagged explicitly:
     - `Research [AFK]` -> delegated to [investigate](../investigate/SKILL.md)
     - `Bet / Prototype [HITL]` -> routed to [bet](../bet/SKILL.md)
     - `Human Choice [HITL]` -> routed to [frame](../frame/SKILL.md) or [diverge](../diverge/SKILL.md)
     Include explicit `blocked_by:` edges between nodes.
   - **Out of Scope (`DECISIONS.md`):** Concepts permanently excluded from this journey (never temporary deferrals).
3. **Custom Rigor Scaling (If Uncharted):** Sequence the highest-risk unknown first; assign Tier 1/2/3 stakes per phase before spending effort.
4. **Deadlock & Lateral Hook:** Whenever any node stalls, repeats twice, or looks impossible, pause linear scheduling, pull 1-2 targeted cards from [oblique-strategies.md](../../principles/oblique-strategies.md) (plus [break-one-rule.md](../../principles/break-one-rule.md) if rules cause the jam), and document the resulting reframe.
5. **Document Steps & Pick Next Node:** Append one concise row per navigation move (`date | wayfind | step/pivot | outcome/next node`) to `STATE.md` under `## Navigation Trail`. Select the single highest-information unblocked node to attack next.

## Output Contract

```markdown
## Wayfind Map: <Effort Name>
- **Destination:** <observable end-state>
- **Map Status:** <steps documented in STATE.md>

### Active Frontier (Unblocked Nodes)
- `N1 [<Type>]` <sharp question / decision> -> next: `/skill`

### Blocked & Fog Territory
- **Blocked Nodes:** `N2 [<Type>]` (blocked by `N1`)
- **In-Scope Fog:** <territories intentionally left unspecified until frontier clears>
- **Out of Scope:** <excluded concepts -> synced to DECISIONS.md>

### Lateral Unblock (If Deadlocked)
- Applied `<principle>` -> <concrete structural shift>
```

## Failure and Exit Criteria

- **DONE:** Destination fixed, Fog cleanly separated from actionable frontier nodes and Out of Scope, steps appended to `STATE.md`, and max one unblocked node queued (unless parallel AFK research).
- **BLOCKED:** Destination itself is contradictory or depends on an unmade human life/strategy value choice; ask 1-2 W-questions to pin destination first.
- **Self-Rejection Trap:** Automatically reject if you generated a 20-step checklist through uncharted fog, invented answers for HITL nodes, forgot to document steps in `STATE.md`, or tried forcing through a deadlock without invoking `oblique-strategies`.
