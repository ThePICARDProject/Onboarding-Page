---
title: What is PICARD?
description: A plain-English introduction to PICARD, a research platform at West Virginia University for running large, repeatable data-analysis experiments.
hide:
  - navigation
  - toc
---

<div class="landing-hero" markdown>

<p class="landing-eyebrow">A research platform at West Virginia University</p>

# What is PICARD?

<p class="landing-lede">PICARD is a website that lets researchers run large data-analysis experiments on a shared group of computers, then keeps a complete record of exactly what was run and what came out.</p>

<div class="landing-actions" markdown>
[Team Quick Start →](quick-start/index.md){ .md-button .md-button--primary .landing-cta }
[Documentation](docs/index.md){ .md-button }
</div>

<p class="landing-note">The Quick Start and Documentation are for members of the <a href="https://github.com/ThePICARDProject">ThePICARDProject</a> GitHub organization. You'll be asked to sign in with GitHub.</p>

</div>

## The short version {#short-version}

A lot of research now involves asking a computer to find patterns in data. One common way to do this is **machine learning**: you show the computer many examples that are already sorted (say, "real signal" vs. "noise"), and it learns rules it can use to sort new cases.

Doing this carefully is harder than it sounds. The data is often too big for one computer. Researchers usually need to run the same analysis hundreds or thousands of times with small changes. They also have to record exactly what they did each time, or the results can't be compared or checked later.

PICARD takes care of all three. Researchers use it through an ordinary web browser, with no need to set up or manage any computers themselves.

## How it works {#how-it-works}

<div class="landing-steps" markdown>

<div class="landing-step" markdown>
<span class="landing-step-num">1</span>
**Bring your data**

Upload a dataset, such as a spreadsheet-style file of measurements.
</div>

<div class="landing-step" markdown>
<span class="landing-step-num">2</span>
**Choose a method**

Pick an analysis program (an *algorithm*) and adjust its settings.
</div>

<div class="landing-step" markdown>
<span class="landing-step-num">3</span>
**PICARD runs it**

The job waits its turn, then runs on a *cluster*: many computers sharing the work.
</div>

<div class="landing-step" markdown>
<span class="landing-step-num">4</span>
**Get results and a record**

Watch progress live, download the results, and keep a record of the data, method, and settings used.
</div>

</div>

## Where it came from: needles in a cosmic haystack {#origin}

PICARD grew out of astronomy. **Pulsars** are the spinning remains of collapsed stars, and they send out regular pulses of radio waves. Radio telescopes such as the Green Bank Telescope in West Virginia record enormous amounts of data, and the real pulsar signals are buried among huge numbers of false alarms caused by noise and interference.

In one dataset, only about **1 in every 2,000** examples was a real pulsar. That makes careful measurement essential: a method that simply answered "not a pulsar" every time would be 99.95% accurate and still find nothing.

Dr. Thomas Devine's 2020 WVU dissertation, *[Searching for Needles in the Cosmic Haystack](assets/docs/devine-dissertation.pdf){ target=_blank }*, developed methods that split this search across many computers and learn from only a small number of expert-checked examples. To reach his conclusions, he ran **34,981 controlled experiments**, each one varying the method, the data, or the settings. Setting up and tracking that many runs by hand was slow, specialized work. PICARD exists so the next researcher doesn't have to repeat it.

## Why it matters for research {#why-it-matters}

- **Repeatable.** Every result is tied to the exact data, method, and settings that produced it, so it can be checked or rerun later.
- **Comparable.** Experiments run under the same conditions, so differences in the results reflect the method, not the setup.
- **Accessible.** Researchers get the power of a computer cluster without having to build, maintain, or learn to operate one.
- **Not just astronomy.** Nothing in PICARD is specific to pulsars. Any field with large datasets and a need to compare analysis methods could use it.

PICARD records what ran. It can't make a flawed study sound, but it makes the work much easier to inspect.

## Who builds it {#who}

PICARD is a long-running project in WVU's Lane Department of Computer Science and Electrical Engineering. Each year, student teams in the senior design (capstone) course build and improve it, then hand it to the next team. Dr. Thomas Devine guides the project.

## Where it stands today {#status}

PICARD is under active development.

- **Working now:** uploading data and methods, running single experiments, watching them live, and downloading results.
- **In progress:** automatically trying many combinations of settings in one go (a *parameter sweep*), and more structured results for side-by-side comparison.
- **Who can use it:** currently the project team, through WVU's secure network.

## A few terms in plain English {#terms}

Algorithm
:   A step-by-step method a computer follows, here usually a method for analyzing data.

Machine learning
:   Methods that learn rules from examples instead of being given the rules directly.

Cluster
:   A group of computers that work together on one job, so large jobs finish faster.

Experiment (or run)
:   One use of an algorithm on a dataset with specific settings.

Parameter sweep
:   Running the same experiment many times, changing one or more settings each time, to see which works best.

Provenance
:   The full record of where a result came from: which data, which method, which settings, and when.

## Want to know more? {#more}

- **Researchers and collaborators:** contact Dr. Thomas Devine at West Virginia University.
- **Read the research:** [Devine's dissertation (PDF)](assets/docs/devine-dissertation.pdf){ target=_blank }.
- **See the code:** [ThePICARDProject on GitHub](https://github.com/ThePICARDProject).
- **On the team?** Start with the [Quick Start](quick-start/index.md).
