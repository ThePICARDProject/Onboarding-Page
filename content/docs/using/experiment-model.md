---
title: Experiment model
---

# Experiment model <span class="badge-target">Target design</span>

!!! abstract "TL;DR"
    The design PICARD is growing toward: every experiment is a **frozen record** of algorithm + dataset + settings + environment, and every result keeps the evidence of how it was produced. **Sweeps** create many such experiments at once and compare them. Much of this is **not built yet**; see [What's built](#whats-built).

## The loop

```mermaid
flowchart LR
  Q[Research question] --> I[Algorithm + dataset]
  I --> C[Resolved settings]
  C --> R[Distributed run]
  R --> S[Scientific result]
  S --> Q
```

## Who's involved

| Role | Responsibility |
|---|---|
| **Researcher** | Brings the question, picks inputs, interprets results. |
| **Algorithm author** | Packages an algorithm and describes its inputs, settings, and outputs. |
| **Platform operator** | Keeps the server healthy and investigates failures. |

One person can hold several roles. These are responsibilities, not account types.

## Core ideas

| Idea | Target meaning |
|---|---|
| **Algorithm** | A *versioned* method with a documented input format, typed settings, an entry point, and a defined result format. |
| **Dataset** | A *versioned* input with enough metadata to check compatibility and reproduce runs. |
| **Experiment** | One *unchangeable* combination of algorithm version, dataset version, setting values, and environment. |
| **Sweep** | A finite set of related experiments generated from ranges or lists of setting values. |
| **Trial** | An ordinary experiment that belongs to a sweep. |
| **Result** | Metrics, timing, provenance, logs, and output files from one run. |

## Sweeps (parameter studies)

You choose ranges or lists for some settings and keep the rest fixed. PICARD makes every combination (for example, 3 tree counts × 4 depths = **12 trials**).

1. **Bounded:** the exact trial count is shown first, with a safety limit.
2. **Saved up front:** all trials exist before anything runs, so closing the browser loses nothing.
3. **Ordinary trials:** each trial runs exactly like a single experiment.
4. **Judged together:** overall progress, partial failures kept, metrics compared side by side.

## What a result should contain

| Layer | Contents | Answers |
|---|---|---|
| Scientific outcome | Metrics (class-aware), summary | What did we learn? |
| Execution evidence | Final state, timestamps, duration | Did it run well? |
| Provenance | Dataset, algorithm version, settings, environment | What produced this? |
| Diagnostics | Logs, warnings, errors | What went wrong? |
| Artifacts | Output files, models, predictions | Where's the detailed data? |

??? info "Why? States are tracked separately on purpose"
    A run can *succeed* while a metric is missing, or the platform can be *degraded* while a run is fine. The target design tracks configuration, experiment, sweep, result, and platform health as separate states so one doesn't hide another.

## What's built {#whats-built}

| Idea | Today |
|---|---|
| Typed settings with validation | ✅ Built, via settings files |
| Experiment record | ⚠️ Partial: it points to uploads instead of copying them, so deleting an upload deletes its experiments |
| Structured metrics | ❌ Text result file only |
| Sweeps | 🚧 In progress (`parameter-sweep` branch) |
| Versioned algorithms and datasets | ❌ Not yet |

## Open questions

Still to be decided with the first real research workload: which algorithm and dataset come first, exact setting types and ranges, which metrics to show, safe sweep sizes, what "stop" does to running trials, and the long-term deployment and access model.

## See also

- [Roadmap](../roadmap.md)
- [Research foundation](../about/research.md)

<p class="verified">Last verified 2026-11-30.</p>
