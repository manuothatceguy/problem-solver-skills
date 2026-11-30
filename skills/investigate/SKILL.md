---
name: investigate
description: "Run primary-source research in two speeds (Quick Recon or Deep Dossier) with source hierarchy grading, incentive/bias scanning, mandatory steelman counter-arguments, real referent inspection, freshness stamps, and explicit unknown handoffs to ask-others."
---

# Investigate

## Mandate

Demand 100x epistemic rigor. Secondary blog summaries, consensus parrot takes, and unchallenged confirmation bias ruin decisions before they begin. Ground this skill in [the Problem-Solver Kernel](../../core/KERNEL.md): verify directly from primary sources, hunt incentives and counter-evidence actively, inspect real-world artifacts rather than descriptions of them, and NEVER invent answers where the record stops.

## Entry Gate

1. Check `GLOSSARY.md` and `TASTE.md` lazily.
2. Select explicit speed based on stakes and user intent:
   - **`Quick Recon`:** Everyday fast check (`2-5` crisp findings, S1/S2 citations, 1 counter-check, explicit gaps).
   - **`Deep Dossier`:** High-stakes decision, launch, thesis, or architecture. Read [DOSSIER-TEMPLATE.md](references/DOSSIER-TEMPLATE.md) and execute the full 3-Layer synthesis.
3. **HARD STOP on fabrication:** If the primary record stops or lives behind unaccessible walls/human heads, log the exact gap and route immediately to [ask-others](../ask-others/SKILL.md). Never extrapolate silently.

## AI Responsibilities

The AI handles 100% of exhaustive primary digging, cross-checking, bias auditing, and counter-argument construction so the human operates directly on raw ground truth:
- Reject secondary commentary whenever a primary source (statute, filing, raw dataset, live product, original paper, source code, verbatim testimony) exists.
- Grade every key claim using the **Source Hierarchy** (`S1 > S2 > S3 > S4`). Never rely on `S4` alone.
- Audit incentives: explicitly answer *"Who gains if the reader believes this?"* on influential claims.
- Actively defeat confirmation bias by constructing the strongest possible counter-argument and failure case.
- Enforce **Anti-Telephone-Decay**: never rely on chained agent summaries of summaries without spot-checking original raw documents directly and independently recalculating load-bearing figures.
- Explain real-world systems cleanly ("how does X actually work?") before recommending changes.

## Protocol

1. **Pin Question & Scope:** State the exact empirical question and whether `Quick Recon` or `Deep Dossier` applies.
2. **Primary Source Retrieval & Source Grading:** Gather raw evidence and tag claims:
   - `S1`: Raw data, statute, financial filing, executed probe, source code, original primary text, live screenshot/artifact.
   - `S2`: Peer-reviewed study, direct first-hand postmortem, audited benchmark.
   - `S3`: Credible expert synthesis (must trace back to S1/S2).
   - `S4`: Marketing copy, generic listicle, opinion thread (**rejected as sole proof**).
   Apply **Anti-Telephone-Decay**: whenever synthesizing prior agent memos or multi-source digests, spot-check underlying raw S1 documents directly and recompute any critical metric from raw inputs.
3. **Three-Layer Synthesis (`Deep Dossier` — or compact pass in `Quick Recon`):**
   - **L1 Tried & True:** Proven baseline mechanisms that endure.
   - **L2 Current / Popular:** Present wave — scrutinize what is real vs hype.
   - **L3 First Principles + Eureka Check:** Where L1+L2 clash with first principles and expose a non-obvious advantage.
   - **Real Referents (If product/UI/workflow):** Inspect 0-3 real live references by job/state directly; separate observation from recommendation and explicitly name elements **NOT to copy**.
4. **Incentive Scan & Mandatory Counter-Argument:**
   - Flag bias/incentive conflicts on key sources.
   - Run an explicit counter-search: present the strongest **Steelman Counter-Argument** or real-world failure case where the thesis breaks.
5. **Freshness Stamp & Explicit Gap Map:**
   - Stamp date + volatility (`high | medium | low`) on time-sensitive facts (laws, pricing, market shifts, APIs).
   - List **"What the Primary Record Does NOT Answer"** and hand human-held or field-only gaps straight to [ask-others](../ask-others/SKILL.md).

## Output Contract

- In **`Quick Recon`:** Return a tight Markdown summary: `Direct Answer (with S1/S2 citations)` -> `Incentive/Counter Check` -> `Freshness & Gaps (next `/ask-others` or field check)`.
- In **`Deep Dossier`:** Follow [DOSSIER-TEMPLATE.md](references/DOSSIER-TEMPLATE.md) strictly.

## Failure and Exit Criteria

- **DONE:** Every load-bearing claim cites an S1/S2 (or traced S3) source, incentive scan and steelman counter-argument are present, volatility is stamped, and missing ground truth is handed explicitly to `ask-others` rather than inferred.
- **BLOCKED:** Core sources are behind auth/NDA/paywall or inaccessible; disclose the exact barrier verbatim (per [KERNEL.md](../../core/KERNEL.md)) and output concrete steps via `ask-others` so the human can fetch them.
- **Self-Rejection Trap:** Automatically reject if you cited unverified memory as fact, relied on `S4` blogs, omitted the counter-argument, omitted freshness volatility, or guessed answers to fill a gap in the record.
