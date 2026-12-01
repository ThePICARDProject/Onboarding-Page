---
title: Research foundation
---

# Research foundation

!!! abstract "TL;DR"
    PICARD continues Dr. Thomas Devine's dissertation: using distributed machine learning to find rare pulsar signals in huge, mostly unlabeled radio-telescope data. His work needed tens of thousands of comparable experiment runs, and PICARD exists to make that kind of work easy.

**Source:** Thomas Ryan Devine, *Searching for Needles in the Cosmic Haystack* (2020). [Read the PDF](../../assets/docs/devine-dissertation.pdf){ target=_blank }

??? tip "Short on time? Read these parts of the dissertation"
    Abstract and §1.1–1.3 (the problem) · §6.1 (the workflow) · Chapters 8–9 (D-RAPID and CoDRIFt) · Chapter 10 (future work).

## Why finding pulsars is a computing problem

| Challenge | What it means |
|---|---|
| **Scale** | Telescope data is enormous, and the search runs millions of times, so the work has to be split across machines. |
| **Imbalance** | Real pulsars are a tiny fraction of candidates. A model can look 99.9% accurate while missing every pulsar, so precision and recall matter more than accuracy. |
| **Labels are expensive** | Experts must inspect candidates by hand. Methods must learn from a few labels plus lots of unlabeled data (*semi-supervised* learning). |

## Devine's workflow

```mermaid
flowchart LR
  A[1. Pre-process<br>single-pulse events] --> B[2. Cluster +<br>extract features]
  B --> C[3. Find candidates<br>D-RAPID]
  C --> D[4. Classify +<br>evaluate]
```

## The four contributions

| Name | What it does | Why PICARD cares |
|---|---|---|
| **RAPID** | Finds characteristic peaks in single-pulse data. | Algorithms need clear inputs, settings, and outputs. |
| **D-RAPID** | Spark version of RAPID; up to 5× faster than the multithreaded version. | Speed is part of the result, so measure it. |
| **ALM** | Automatically labels candidates into multiple classes. | Results must record the exact method, data, and settings. |
| **CoDRIFt** | Distributed semi-supervised random forest for huge, imbalanced data with few labels. | PICARD has to handle complex settings and class-aware metrics. CoDRIFt is PICARD's first priority algorithm. |

## How the research learns

Devine's conclusions came from **34,981 controlled runs**, varying algorithms, labeling schemes, feature choices, training sizes, and cluster resources. Each comparison needed:

- **Classification metrics:** recall, precision, F-measure
- **Execution metrics:** elapsed, training, and testing time; scaling
- **Parameter studies:** tree counts, depth, % labeled, executors…
- **Provenance:** exactly which data, code, and settings produced each number

That list is basically PICARD's feature list.

## Future research directions

1. **Finish the scalable workflow:** parallelize the clustering stage (currently a bottleneck).
2. **Improve CoDRIFt:** faster training, tuning, better precision, more datasets, and other domains like fraud detection.
3. **Online learning:** process live data streams with Spark Streaming.

PICARD's job is to be the stable experiment platform these build on.

## See also

- [Glossary](glossary.md): semi-supervised, imbalance, sweeps, leakage
- [Experiment model](../using/experiment-model.md): how PICARD plans to represent this research
- [Roadmap](../roadmap.md)

<p class="verified">Last verified 2026-11-30 against the dissertation summary in the previous portal.</p>
