---
title: History
---

# History

!!! abstract "TL;DR"
    Devine's 2020 dissertation → **PICARD1** (a .NET app that built a fresh Hadoop/Spark cluster for every experiment) → **PICARD2** (since April 2026: a simpler Django app around one always-on Spark cluster). PICARD2 is what runs today.

## Timeline

| When | What happened |
|---|---|
| 2020 | Thomas Devine finishes his dissertation, *Searching for Needles in the Cosmic Haystack*. Its D-RAPID and CoDRIFt algorithms run on hand-built Spark/Hadoop clusters. |
| Before 2026 | **PICARD1** capstone teams build a React + .NET 8 web app that creates a Hadoop/Spark cluster for every experiment. |
| Apr 2026 | **PICARD2** rebuild starts: Django API, Celery queue, one persistent Spark cluster, GitHub sign-in. First demo in early May. |
| Aug–Sep 2026 | CoDRIFt runs end to end on the GBT350 dataset. Argument forms (manifests) are added. The `args-conf` branch becomes the working version. |
| Oct 2026 | Separate dev/prod resource settings; configurable backend port. |
| Nov 2026 | Parameter-sweep work in progress; onboarding split into Quick Start + Documentation. |

Exact entries: [Changelog](../changelog.md).

## Why PICARD was rebuilt

PICARD1 used modern frameworks, but running an experiment was fragile.

| PICARD1 problem | PICARD2 answer |
|---|---|
| Shell scripts built a new Docker Swarm + Hadoop + HDFS + YARN + Spark cluster for each experiment, then had to tear it down cleanly. | Keep **one** Spark cluster running and send jobs to it with `spark-submit`. |
| Job state was spread across API code, background services, scripts, containers, and files. | A clear queue boundary: **Django + MySQL** store state, **Celery + Redis** run the work. |
| Setup needed one specific server and knowledge that lived in people's heads. | The whole app is **Docker Compose** services that run the same way locally and on the server. |
| The frontend piled up overlapping UI libraries. | A smaller **React 19** app with a narrower API. |

??? info "Why? What the rebuild cost"
    The simpler design dropped some research concepts PICARD1 had, like suggested arguments for every algorithm and richer experiment records. Fall 2026 work reconnects PICARD2 to a complete scientific experiment loop. See the [Roadmap](../roadmap.md).

## Where the old material lives

- [PICARD1 archive](../archive.md): the original onboarding portal, architecture pages, and poster.
- Devine's dissertation: [PDF](../../assets/docs/devine-dissertation.pdf).

## See also

- [Architecture overview](../architecture/index.md)
- [Research foundation](research.md)

<p class="verified">Last verified 2026-11-30 against git history of <code>picard_new_generation</code> and <code>Onboarding-Page</code>.</p>
