---
title: Architecture overview
---

# Architecture overview

!!! abstract "TL;DR"
    Seven Docker Compose services: **React** frontend (behind Nginx) → **Django** API → **MySQL**; Django hands runs to **Celery** through **Redis**; Celery calls `spark-submit` on a **Spark master + worker** cluster that stays running.

## The picture

```mermaid
flowchart TB
  U((Browser)) -->|:3000| FE[frontend<br>Nginx + React]
  FE -->|/auth /datasets /scripts<br>/experiments /media| BE[backend<br>Django]
  BE --> DB[(db<br>MySQL 8)]
  BE -->|queue job| R[(redis)]
  R --> CW[celery_worker<br>Celery + Spark driver]
  CW -->|spark-submit| SM[spark-master]
  SM --> SW[spark-worker]
  CW -. reads/writes .-> FS[(shared folders<br>media/ + spark-apps/)]
  SW -. reads/writes .-> FS
```

## The seven services

| Service | Job | Port on the host |
|---|---|---|
| `frontend` | Serves the React app and forwards API paths to Django (Nginx). | `3000` |
| `backend` | Django API: sign-in, uploads, experiment records. | `BACKEND_PORT` (example `5001`) |
| `db` | MySQL 8: users, datasets, algorithms, experiments. | `MYSQL_PORT`, default `3307` |
| `redis` | Job queue between Django and Celery. | none |
| `celery_worker` | Picks up runs, calls `spark-submit`, streams the log, imports results. Also hosts the Spark driver. | none |
| `spark-master` | Spark coordinator. | `7077`; web UI `127.0.0.1:18080` |
| `spark-worker` | Does the actual computing. | web UI `8081` |

Uploaded files live in `backend/media/`; Spark reads datasets from there and writes results to `spark-apps/`. Both are folders shared between containers.

## Key choices

- **One always-on Spark cluster:** no building a cluster per experiment like PICARD1.
- **Asynchronous runs:** the website never waits on Spark. Celery does, and the browser polls for status.
- **GitHub sign-in only,** restricted to members of the ThePICARDProject org.
- **One-origin setup:** the browser only talks to port 3000; Nginx forwards API calls. This keeps cookies and GitHub sign-in simple.

??? info "Why? Spark standalone instead of Hadoop/YARN"
    Devine's original work, and PICARD1, used Hadoop/YARN. PICARD2 keeps one simpler Spark standalone cluster running instead, which avoids the per-experiment cluster setup that made PICARD1 fragile. The cluster technology can change later. What must stay stable is the experiment lifecycle: validated settings → distributed run → saved evidence.

## Tech stack

React 19 + Vite · Nginx · Django + Django REST Framework · Celery · Redis · MySQL 8 · Apache Spark 3.5.8 on Java 17 · Docker Compose

## See also

- [How a run works](run-lifecycle.md)
- [Data model](data-model.md)
- [Repository map](repository.md)
- [Ports](../operations/ports.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>docker-compose.yml</code>).</p>
