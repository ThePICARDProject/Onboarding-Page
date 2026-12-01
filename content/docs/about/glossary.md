---
title: Glossary
---

# Glossary

!!! abstract "TL;DR"
    Plain-language meanings of the words used across PICARD. Press ++ctrl+f++ to find a word.

## PICARD words

Algorithm
:   Code that does the research work: a Python script (`.py`) or a Spark program (`.jar`). Called a **script** in the code.

Algorithm settings file (manifest)
:   An optional JSON file uploaded with an algorithm. It lists the algorithm's settings, their types, defaults, and limits, so PICARD can show a form instead of a blank text box. See [Adding an algorithm](../development/adding-an-algorithm.md).

Dataset
:   A CSV file you upload. It can be **private** (only you) or **public** (everyone signed in).

Experiment
:   One algorithm + one dataset + one set of settings. Today, re-running an experiment replaces its previous output.

Run
:   One execution of an experiment on the cluster.

Result
:   What a run produces: the **live output** (log) and a downloadable **result file**.

Status
:   Where a run is: **Pending** (created) → **Queued** (waiting) → **Running** → **Success** or **Failed**.

Parameter
:   One named setting of an algorithm, like "Number of trees".

Parameter sweep
:   Running many experiments that differ only in chosen settings (for example, trees = 10, 50, 100) and comparing them. *In progress, not available yet.*

Trial
:   One experiment inside a sweep.

`cadet`
:   The shared Linux account on the PICARD server that the design team uses to reach the app.

## Research words

Semi-supervised learning
:   Learning from a few labeled examples plus many unlabeled ones. Useful when labels are expensive.

Co-training
:   A semi-supervised method where two learners, each looking at the data differently, label examples for each other.

Random forest
:   A model built from many decision trees that vote.

Class imbalance
:   When the thing you're looking for is much rarer than everything else. Overall accuracy can hide total failure on the rare class.

Precision / recall / F-measure
:   **Precision:** of the things flagged, how many were real. **Recall:** of the real things, how many were flagged. **F-measure** balances the two.

Data leakage
:   When training accidentally sees information it shouldn't, making results look better than they are.

Reproducibility
:   Being able to re-run an experiment and get an equivalent result, which needs the exact data, code version, settings, and environment.

## System words

Spark
:   Apache Spark, the engine that splits work across a cluster. PICARD uses a *standalone* Spark cluster (one master, one or more workers).

`spark-submit`
:   The command that sends a program to Spark.

Celery / Redis
:   Celery is a background job runner; Redis is the queue it reads from. Together they let the website respond instantly while Spark works.

Django
:   The Python web framework behind PICARD's API.

Docker Compose
:   A tool that starts all of PICARD's services together from one file, `docker-compose.yml`.

SSH gateway / jump host
:   WVU's `ssh.wvu.edu` server. Your SSH connection passes through it on the way to PICARD.

SSH tunnel
:   A connection that makes a port on the server appear on your own computer (`localhost:3000`).

## See also

- [What is PICARD?](index.md)
- [Experiment model](../using/experiment-model.md)

<p class="verified">Last verified 2026-11-30.</p>
