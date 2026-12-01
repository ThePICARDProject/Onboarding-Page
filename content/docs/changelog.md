---
title: Changelog
---

# Changelog

!!! abstract "TL;DR"
    Notable changes to PICARD, newest first. **Fall 2026:** CoDRIFt runs end to end; settings files; dev/prod resource budgets; configurable backend port; sweeps in progress. **Spring 2026:** PICARD2 rebuilt from scratch.

Add an entry when you merge something a user, developer, or maintainer would notice. Group by semester; link the commit or pull request.

## Unreleased (open branches)

- **Parameter sweeps** (`parameter-sweep`): sweep model and migration, sweep generation, API under `/experiments/sweeps/`, sweep pages, safer execution against cancellation and redelivery, Django pinned to 5.2.
- **Grid-search benchmarking script** (`grid-search-hyperparameter-benchmarking`).
- **SelfLearningMLRF settings file** (`Selflearningmlrf`).
- **Cancel running experiments** (`ExperimentCancelling`).

## Fall 2026 (`args-conf`)

### October
- **Configurable backend port.** New `BACKEND_PORT` and `BACKEND_LOCAL_URL` in `backend/.env` (example `5001`). Nginx config is now a template. Compose commands must include `--env-file backend/.env`. (`8745f74`)
- **Dev/prod resource budgets.** New `.env.dev.example` and `.env.prod.example`; Spark and Celery limits flow into `spark-submit`. (`ba14d56`, `b9e5a2a`, `58ab896`)
- SupervisedMLRF runs end to end ("generalization milestone 1"). (`48f30fe`)

### September
- **Settings files (manifests).** Algorithms can declare typed arguments; the browser shows a validated form. (`48e6c25`)
- Identical experiments can't be queued twice at once. (`bbc228e`)
- CoDRIFt gets recommended default arguments. (`f25b61d`)
- CoDRIFt + GBT350 dataset runs end to end. (`edbeb7f`)
- Spark runtime fixed: Spark 3.5.8 on Java 17. (`d791672`)
- Fixed HTTP 500 errors on re-run and on pre-run experiment detail. (`72f3476`, `2cfeb26`)

### August
- First CoDRIFt pipeline: arguments forwarded, Spark `part-*` results imported and downloadable. (`6e61195`)
- Fixed `spark-submit` argument order and UUID routing. (`dba9381`, `8230349`)
- Project README added. (`13b80c1`)

## Spring 2026: PICARD2 rebuild

- **May:** argument passing, UUID experiment IDs, dataset file-system changes, final semester demo.
- **Late April:** GitHub sign-in with org check, LCARS frontend, worker-scaling API.
- **April 20:** first commit of the rebuild: Django + Celery + Spark in Docker Compose.

## Onboarding site

- **2026-11-30:** Split into **Quick Start** and **Documentation**; moved to Zensical; old page links redirect.
- **2026-10-13:** Portal updated for `args-conf` and the shared `cadet` account.
- **2026-07-20:** Portal rewritten for PICARD2; PICARD1 docs archived.
- **2026-04:** First onboarding portal and poster.

## Before 2026: PICARD1

React + .NET 8 app that built a Hadoop/Spark cluster per experiment. See the [archive](archive.md).

<p class="verified">Last verified 2026-11-30 against git history of <code>picard_new_generation</code> (all branches) and <code>Onboarding-Page</code>.</p>
