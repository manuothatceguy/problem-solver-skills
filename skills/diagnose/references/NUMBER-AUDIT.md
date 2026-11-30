# Number & Benchmark Audit (7 Brutal Questions)

Run all 7 questions on any statistic, financial projection, study claim, KPI win, or speed benchmark before citing or acting on it. Guided by [explain-the-number.md](../../../principles/explain-the-number.md).

First, write the exact claim being tested in one falsifiable sentence (`"<Metric> moved from X to Y under condition C"`). For an explicit rough ballpark, one sample is permitted ONLY after checking Q4 and Q7 and labeling it `single-run ballpark`. Never make an irreversible or option-picking choice from a ballpark.

## The 7 Questions

1. **What is the limiter (Why not double)?**
   Name the active bottleneck capping performance, growth, conversion, or output. If an intervention moved nothing, the limiter explains why. Find the bottleneck BEFORE declaring the intervention useless or claiming credit.
2. **Was the comparison fair and tuned?**
   Check whether Option A and Option B operated under equivalent realistic conditions (real users, production data, representative cohort, un-rigged baselines). Comparing an optimized proposal against an untuned sloppy baseline measures configuration neglect, not truth.
3. **Does it break physical, financial, or arithmetic limits?**
   Do raw sanity math on bandwidth, market size, unit margins, human hours, or conversion ceilings. If improving a piece representing `10%` of total cost/time yields a claimed `40%` total improvement, the number measured caching, double-counting, or a math bug — never trust it.
4. **Did it hide errors, dropouts, or exclusions?**
   Count failures, rejected samples, churned users, censored data, and uncounted retries. Rejections are often fast and survivors distort averages. Recompute with failures included.
5. **Does it reproduce across interleaved trials?**
   Single trials suffer order bias, novelty effects, warmup drift, and variance. Alternate runs (`A, B, A, B...`, minimum `5` comparable runs where feasible), report **median and range**, and mark any difference smaller than run-to-run noise as `no measurable difference`.
6. **Does it matter to the end-to-end outcome?**
   Express the local improvement as a fraction of the total journey or goal. Making a 2-second step 50% faster inside a 4-week approval pipeline changes nothing that matters.
7. **Did the measured work actually happen?**
   Confirm real causation inside the measured window: did users actually pay/adopt, did the behavior survive after novelty faded, did the task execute end-to-end rather than hitting a silent no-op or proxy artifact?

## Verdict Contract

Open with exactly one verdict: **`CONFIRMED` | `INCONCLUSIVE` | `REFUTED`**, followed by:
- Unit, denominator, sample count, median + range, and named limiter.
- Any failed question (especially Q4/Q7) downgrades the verdict to `INCONCLUSIVE` automatically and names the exact missing evidence.
