---
title: Data model
---

# Data model

!!! abstract "TL;DR"
    Three Django models: **CSVDataset**, **Script** (algorithm), and **SparkExperiment**. Each is owned by a GitHub-backed Django user and identified by a UUID. Experiments *point to* their dataset and script; they don't copy them.

## The models

```mermaid
erDiagram
  USER ||--o{ CSVDATASET : owns
  USER ||--o{ SCRIPT : owns
  USER ||--o{ SPARKEXPERIMENT : owns
  SCRIPT ||--o{ SPARKEXPERIMENT : "used by"
  CSVDATASET |o--o{ SPARKEXPERIMENT : "used by"
```

### CSVDataset (`backend/datasets/models.py`)

| Field | Notes |
|---|---|
| `id` | UUID |
| `user` | owner |
| `name` | default "Unnamed Dataset" |
| `access_level` | `private` or `public` |
| `file` | stored at `media/files/datasets/{id}.csv` |
| `uploaded_at` | timestamp |

### Script (`backend/scripts/models.py`)

| Field | Notes |
|---|---|
| `id`, `user`, `name`, `access_level` | as above |
| `file_type` | `py` or `jar` |
| `file` | stored at `media/files/scripts/{id}.{py,jar}` |
| `main_class` | JAR entry class; read from the JAR if blank |
| `algorithm_config` | the uploaded settings file (JSON), or empty |
| `created_at` | timestamp |

### SparkExperiment (`backend/experiments/models.py`)

| Field | Notes |
|---|---|
| `id`, `user` | UUID, owner |
| `script` | algorithm; deleting the algorithm **deletes the experiment** |
| `dataset` | may be empty; deleting the dataset **deletes the experiment** |
| `status` | `Pending`, `Queued`, `Running`, `Success`, `Failed` |
| `args` | validated argument string |
| `output` | log at `media/files/output/{id}.txt` |
| `result` | result at `media/files/results/{id}.txt` |
| `created_at` | timestamp |

## Known gaps

| Gap | Why it matters |
|---|---|
| No snapshot of what ran | Deleting an upload deletes every experiment that used it. |
| No algorithm or dataset versions | You can't tell which version produced a result. |
| No start/end times or duration | Execution performance can't be compared. |
| No structured metrics | Results are text; comparing runs means reading files. |
| No sweep/trial records | Parameter studies have nowhere to live yet (in progress). |
| Re-run overwrites | Each experiment holds only its latest output. |

??? info "Why? These gaps are the roadmap"
    Closing them is the core of the near-term plan: reproducible configuration, readable scientific results, and sweeps. See the [Roadmap](../roadmap.md) and [Experiment model](../using/experiment-model.md).

## See also

- [How a run works](run-lifecycle.md)
- [Repository map](repository.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code>.</p>
