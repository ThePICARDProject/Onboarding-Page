---
title: Roadmap
---

# Roadmap

!!! abstract "TL;DR"
    This semester's goal: **one complete research loop.** One thesis-relevant algorithm runs reliably, its results are understandable in the browser, and a researcher can run a **parameter sweep** and compare the trials. Everything bigger (more algorithms, full pipeline, streaming) comes after.

## The three outcomes

| # | Outcome | Done when… | Status (Nov 2026) |
|---|---|---|---|
| 1 | **Reliable experiment** | One documented algorithm + data format runs repeatedly through the queue and Spark; failures are predictable; automated tests prove it. | 🟡 CoDRIFt and SupervisedMLRF run end to end; tests partial |
| 2 | **Understandable result** | The browser shows what ran, the exact settings, status and timing, readable logs, a scientific metric or summary, and the output file. | 🔴 Logs + text result only |
| 3 | **Parameter sweep** | Define a bounded grid, preview the trials, submit once, follow progress, keep partial results, compare by metric. | 🟡 In progress on `parameter-sweep` |

## The order of work

1. **Pick the representative contract:** one algorithm, one dataset, the settings, the expected outputs and metrics.
2. **Harden the single experiment:** clean startup, predictable lifecycle, logging, and errors across repeated runs.
3. **Show scientific results:** save the resolved settings and a result format; show metrics, timing, and errors in the browser.
4. **Sweeps:** typed ranges, trial preview, create-all-at-once, capacity-aware scheduling, overall progress, stop, compare.

## In scope vs. later

| This semester | Later |
|---|---|
| One representative algorithm | More algorithms and datasets |
| One data + result format | The full identification/classification pipeline |
| Reliable single runs | More CoDRIFt optimization |
| Typed, reproducible settings | Other domains (fraud, cybercrime…) |
| Result viewing | Smarter search than grids |
| Bounded grid sweeps + comparison | Large-scale deployment |
| Tests + a server runbook | Online learning and streaming |

??? info "Why? Small scope on purpose"
    Every later goal needs a dependable experiment contract underneath it. Building that once, for one real algorithm, beats half-building many things.

## After the first loop

```mermaid
flowchart LR
  A[One proven<br>experiment contract] --> B[More algorithms]
  B --> C[Complete workflow]
  C --> D[New domains]
  D --> E[Streaming]
```

## See also

- [Experiment model](using/experiment-model.md)
- [Research foundation](about/research.md)
- [Changelog](changelog.md)

<p class="verified">Last verified 2026-11-30. Status column based on branch activity, not a team review.</p>
