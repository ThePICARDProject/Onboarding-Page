---
title: Resource budgets
---

# Resource budgets

!!! abstract "TL;DR"
    CPU and memory limits for Spark and Celery live in `PICARD2/.env.dev` (laptops) and `PICARD2/.env.prod` (server), copied from the matching `.example` files. Change a value, then recreate `spark-worker` and `celery_worker`; a plain restart doesn't apply the change.

## The settings

| Setting | Means | Dev example | Prod example |
|---|---|---|---|
| `SPARK_WORKER_CORES` | Cores the worker offers in total | 2 | 16 |
| `SPARK_WORKER_MEMORY` | Memory the worker offers in total | 2G | 64G |
| `SPARK_EXECUTOR_CORES` | Cores per executor | 1 | 4 |
| `SPARK_EXECUTOR_MEMORY` | Memory per executor | 1g | 16g |
| `SPARK_MAX_CORES` | Max cores one experiment may use | 2 | 16 |
| `SPARK_DRIVER_MEMORY` | Spark driver heap (inside Celery's container) | 1g | 4g |
| `CELERY_CPU_LIMIT` | CPU cap for the Celery container | 2 | 4 |
| `CELERY_MEMORY_LIMIT` | Memory cap for the Celery container | 3G | 8G |
| `CELERY_CONCURRENCY` | Experiments run at the same time | 1 | 1 |

If a value is missing, `docker-compose.yml` falls back to small defaults.

??? info "Why? The driver lives inside Celery"
    Spark runs in *client mode*, so the driver runs in the `celery_worker` container. `CELERY_MEMORY_LIMIT` must cover the driver heap **plus** Celery and other overhead. That's why prod is 8G for a 4g driver.

## Rules of thumb

- `SPARK_MAX_CORES` ≤ `SPARK_WORKER_CORES`, or experiments wait for cores that don't exist.
- Executors that fit: `SPARK_WORKER_CORES ÷ SPARK_EXECUTOR_CORES` (prod: 16 ÷ 4 = 4 executors × 16g = the full 64G).
- Leave memory for MySQL, Django, Redis, and the OS. Don't give Spark the whole machine.
- With `CELERY_CONCURRENCY=1`, experiments run one at a time, which is predictable. Raise it only if you also budget cores for parallel runs.

These are starting points, not measured optimums.

## Applying a change

On the server ([alias `pc`](server.md#set-up-the-shortcut)):

```bash
nano .env.prod
pc up -d --no-deps --force-recreate spark-worker celery_worker
```

First time on a new machine: `cp .env.prod.example .env.prod`, then adjust.

!!! warning "`.env.prod` is not git-ignored"
    The app repo's `.gitignore` has a typo (`PIACRD2/.env.prod`), so `.env.prod` can be committed by accident. It holds no secrets, but server-specific values don't belong in git. Fix: change the line to `PICARD2/.env.prod`.

## See also

- [Running the server](server.md)
- [Local setup](../development/index.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>.env.*.example</code>, <code>docker-compose.yml</code>). The live server's values are unverified.</p>
