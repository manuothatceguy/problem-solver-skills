# Phase Boundaries

A **phase** is a chunk of work inside a session: framing, divergence, execution, audit. A phase ends when you think "ok, we are done with that."

The **phase boundary** is the gap between two phases, and it is the only place this context-window decision belongs. Mid-phase there is no boundary decision to make: continue, or offload a self-contained side task to a subagent. Compacting mid-phase breaks the thread.

## The Five Options

| Option | What It Does |
|---|---|
| **Continue** | Stay in the current session. Zero context switch and zero summary loss. |
| **Clear** | Empty the context window and start fresh from nothing. |
| **`/checkpoint`** | Write a portable `STATE.md` / handoff snapshot (`Abstract` + `Top 5` + `Bottom 3` + Drift Guard). |
| **Subagent** | Send a tightly scoped task to its own window and get a report back. |
| **Compact** | Compress this conversation and continue from the summary. |

## The Ordered Tree

Work top to bottom at a phase boundary. The first **yes** wins.

1. **Can you continue in this session?**
   Answer yes when the next phase needs this phase as a **primary source** and you still have room inside the **smart zone** (~150k tokens) for the next phase to fit. Example: `/frame` -> `/execute` on a single-session task wants the reasoning verbatim, not a lossy summary. Continue costs nothing and loses nothing, so rule it out first.

2. **Is this context irrelevant to what comes next?**
   If the exploration, dead ends, and intermediate debate are disposable, **Clear**. It is the cheapest reset on the board and hands back the entire smart zone.
   Warning: clearing a *relevant* context is a one-way loss of the **why** behind decisions; reading final files back rarely restores discarded reasoning.

3. **Do you need portability (handoff)?**
   Use **`/checkpoint`** when work is travelling across a boundary:
   - switching to a different agent harness,
   - moving to a new directory or workspace,
   - handing the thread to another person,
   - closing out for the day / starting a new session later,
   - or forking a side task discovered mid-phase without derailing the main thread.
   If nothing is travelling, skip `/checkpoint` and keep walking the tree.

4. **Can the next chunk run AFK?**
   If the task is tightly scoped and needs no live steering (for example, running `/investigate` primary-source recon or an isolated `/audit` pass), dispatch a **Subagent** so the main session stays clean.

5. **Otherwise, Compact.**
   Relevant context, same harness, same workspace, and you must stay in the loop while running low on smart-zone headroom: this is where the tree lands. Always pass a focus instruction (e.g., compact keeping the locked givens and open edge cases for the next phase).
   **Compact is the default at the bottom, never the first reach.** Starting here creates fresh sessions that are confidently wrong about nuances the summary flattened.

## Primary vs Secondary Sources

Every move except **Continue** turns a **primary source** (the session as it happened) into a **secondary source** (a lossy summary of it):

| Source | Information | Noise | Room to Move |
|---|---|---|---|
| Primary (`Continue`) | Full | Higher | Less |
| Secondary (`Compact`, `/checkpoint`) | Lossy | Lower | More |

Pay the lossiness tax only when staying in the current window costs more reasoning sharpness than it saves.

## Judgement Calls

These five questions are taste and judgement, not rigid math. Their power comes from asking them **in order**, strictly at the phase boundary rather than mid-stream.
