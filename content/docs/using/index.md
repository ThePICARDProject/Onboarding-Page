---
title: Using PICARD
---

# Using PICARD

!!! abstract "TL;DR"
    PICARD has four screens: **Command deck** (home), **Submission Bay** (upload and create), **Runs Console** (run and watch), and **Profile**. The usual flow is: upload → create experiment → run → download result.

New here? Do the [Quick Start](../../index.md) first to get signed in.

## The four screens

| Screen | Get there by | What you do there |
|---|---|---|
| **Command deck** | `http://localhost:3000` | See recent runs and counts; jump to the other screens. |
| **Submission Bay** | **Open Submission Bay** / **Open Submit** | Upload datasets and algorithms; create experiments; browse the libraries. |
| **Runs Console** | **Inspect Active Runs** | Start or re-run experiments, watch live output, download results, delete runs. |
| **Profile** | **PROFILE** (top right) | Your GitHub identity, your uploads, and your recent runs. |

The interface uses a *Star Trek* LCARS theme, so buttons have sci-fi names. The audio beeps can be muted with **Mute Audio**.

## The basic flow

```mermaid
flowchart LR
  A[Upload dataset<br>.csv] --> C[Create experiment<br>Pending]
  B[Upload algorithm<br>.py / .jar] --> C
  C --> D[Run<br>Queued → Running]
  D --> E[Success:<br>download result]
  D --> F[Failed:<br>read live output]
```

## Who can see what

- **Your uploads** are private unless you choose **Public** when uploading.
- **Public** datasets and algorithms are visible to everyone who signs in.
- **Experiments** are only visible to the person who created them.
- Only members of the **ThePICARDProject** GitHub org can sign in at all.

## What you can't do yet

- Run **parameter sweeps** (many settings at once). This is in progress on the `parameter-sweep` branch.
- See **structured metrics** (like a precision/recall table). Results are text files for now.
- **Cancel** a running experiment from the browser (work exists on the `ExperimentCancelling` branch).

## Pages in this section

- [Datasets and algorithms](inputs.md): file rules, visibility, settings files
- [Running experiments](experiments.md): create, run, watch, download, re-run
- [Experiment model](experiment-model.md) <span class="badge-target">Target design</span>: where the product is headed

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (source code; the live server was not checked).</p>
