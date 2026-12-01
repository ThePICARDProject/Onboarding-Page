---
title: How a run works
---

# How a run works

!!! abstract "TL;DR"
    **Create** saves a *Pending* record. **Run** sets it to *Queued* and puts a job on Redis. Celery picks it up (*Running*), builds a `spark-submit` command, streams the log to a file, then combines Spark's `part-*` output into one result file and sets *Success* or *Failed*.

## Step by step

```mermaid
sequenceDiagram
  participant B as Browser
  participant D as Django (backend)
  participant Q as Redis
  participant C as Celery worker
  participant S as Spark
  B->>D: POST /experiments/create/
  D-->>B: experiment id, status Pending
  B->>D: POST /experiments/{id}/run/
  D->>D: validate settings, check for duplicate
  D->>Q: queue run_db_script(id), status Queued
  C->>Q: take job
  C->>C: status Running, clear old output
  C->>S: spark-submit (client mode)
  S-->>C: log lines (written to output file)
  S-->>C: part-* files in spark-apps/results_{id}.txt/
  C->>C: combine parts into result file, status Success / Failed
  loop every few seconds
    B->>D: GET /experiments/{id}/
  end
  B->>D: GET /experiments/{id}/result/
```

## The `spark-submit` command

Built in `backend/experiments/commands.py`. Roughly:

```text
spark-submit
  --master spark://spark-master:7077
  --deploy-mode client
  --driver-memory          $SPARK_DRIVER_MEMORY
  --executor-memory        $SPARK_EXECUTOR_MEMORY
  --executor-cores         $SPARK_EXECUTOR_CORES
  --total-executor-cores   $SPARK_MAX_CORES
  [--class MainClass]
  <algorithm file>
  <arguments…>
```

The arguments depend on whether the algorithm has a settings file:

| Algorithm type | Arguments passed, in order |
|---|---|
| With settings file (`spark-classification-v1`) | dataset path, result folder, result name, then each setting in the file's order |
| Without settings file | dataset path, full result path, then whatever the user typed |

??? info "Why? Arguments are never run through a shell"
    PICARD splits the argument text with `shlex` and passes a list to `subprocess.Popen`. Spaces and special characters stay inside each argument, so typed text can't run shell commands. Settings are validated twice: when the experiment is created, and again in the worker.

## Safety checks

- **Duplicate guard:** the same user + algorithm + dataset + settings can't be queued twice at once (HTTP 409).
- **Queue failure:** if Celery can't be reached, the run is marked *Failed* rather than stuck at *Queued* (HTTP 503).
- **Re-runs:** old output is deleted only after the worker accepts the new run.
- **No results = failure:** for algorithms with a settings file, exit code 0 without `part-*` files is *Failed*.
- **Storage errors** during import mark the run *Failed* so nothing stays *Running* forever.

## Where things end up

| What | Where |
|---|---|
| Live output (log) | `backend/media/files/output/{id}.txt`, served via the API |
| Result file | `backend/media/files/results/{id}.txt` (combined parts) |
| Spark scratch output | `spark-apps/results_{id}.txt/`, deleted after import |

## See also

- [Running experiments](../using/experiments.md)
- [Adding an algorithm](../development/adding-an-algorithm.md)
- [Resource budgets](../operations/resources.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>experiments/views.py</code>, <code>tasks.py</code>, <code>commands.py</code>).</p>
