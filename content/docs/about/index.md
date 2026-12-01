---
title: What is PICARD?
---

# What is PICARD?

!!! abstract "TL;DR"
    PICARD is a web platform for running machine-learning experiments on a Spark cluster at WVU. You bring the dataset and the algorithm; PICARD handles the queue, the cluster, the logs, and the results. It is also a long-running WVU capstone project that student teams build and pass on.

## Who it's for

- **Researchers** (students, faculty, collaborators) who want to run heavy algorithms without setting up a cluster.
- **Capstone teams** (CSEE 480/481) who design, build, and maintain the platform each semester.

## What it does

```mermaid
flowchart LR
  A[Dataset + algorithm] --> B[Configure settings]
  B --> C[Queue the run]
  C --> D[Spark cluster runs it]
  D --> E[Logs + results]
  E --> F[Compare and try again]
```

Researchers set up an experiment in the browser, run it on shared computing power, watch it, and download the evidence afterwards.

## Why it exists

Dr. Thomas Devine's research needed thousands of distributed machine-learning runs to find rare pulsar signals in enormous telescope datasets. Running them meant hand-building cluster workflows each time.

PICARD turns that hard-won workflow into a reusable platform, so the next researcher can skip the infrastructure work. The research started with astronomy, but PICARD isn't limited to it.

??? info "Why? The research problem in one paragraph"
    Real pulsar signals are extremely rare (about 0.05% of examples in one of Devine's datasets), the datasets are too big for one machine, and expert labels are expensive. That combination demands distributed computing, careful metrics, and many repeated, comparable experiments, which is exactly what PICARD is meant to make easy. Full story: [Research foundation](research.md).

## What it is not

- Not a guarantee of good science. PICARD records what ran; it can't stop a flawed method.
- Not finished. Today it runs single experiments; parameter sweeps and structured results are in progress. See the [Roadmap](../roadmap.md).

## The name

**PICARD** is spelled out two different ways in project material:

- *Platform for Intelligent Computer Algorithm Research and Development* (GitHub org page)
- *Platform for Integrated Computation and Analysis of Research Data* (earlier design documents)

!!! question "Ask the team"
    Confirm with Dr. Devine which expansion is official, then update this page and the GitHub org description so they match.

## See also

- [History](history.md): PICARD1 → PICARD2
- [Research foundation](research.md)
- [Glossary](glossary.md)

<p class="verified">Last verified 2026-11-30.</p>
