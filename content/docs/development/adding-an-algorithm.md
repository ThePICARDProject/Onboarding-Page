---
title: Adding an algorithm
---

# Adding an algorithm

!!! abstract "TL;DR"
    Package the algorithm as a runnable Spark **JAR** (or a `.py`). Write a small **settings file** (JSON, `protocol: spark-classification-v1`) listing its arguments in order. Upload both in the Submission Bay. PICARD then builds a form and validates values before every run.

## What your program receives

With a settings file, PICARD launches:

```text
spark-submit … your.jar  <dataset.csv>  <result folder>  <result name>  <setting 1> <setting 2> …
```

Your program must:

1. Read the CSV from the first argument.
2. Write Spark text output (`part-*` files) to `<result folder>/<result name>`. Spark's `saveAsTextFile` does this. That directory must not already exist; PICARD clears it first.
3. Read the settings in **the same order as the settings file**.
4. Exit with code 0 on success.

!!! warning
    If the run exits cleanly but writes no `part-*` files, PICARD marks it **Failed**.

## The settings file

Example (shortened from `backend/scripts/manifests/codrift.json`):

```json
{
  "protocol": "spark-classification-v1",
  "input_description": "CSV with a header, numeric features, class label last.",
  "parameters": [
    { "name": "numTrees", "label": "Number of trees", "type": "integer",
      "default": 10, "min": 1 },
    { "name": "impurity", "label": "Impurity measure", "type": "choice",
      "default": "gini", "choices": ["gini", "entropy"] },
    { "name": "percentLabeled", "label": "Labelled data (%)", "type": "number",
      "default": 70, "exclusiveMin": 0, "max": 100 }
  ]
}
```

### Top-level fields

| Field | Required | Notes |
|---|---|---|
| `protocol` | yes | Must be `spark-classification-v1` (the only one so far). |
| `parameters` | yes | List, max 100, **in argument order**. |
| `input_description` | no | Text explaining the expected CSV. |

No other fields are allowed.

### Parameter fields

| Field | Notes |
|---|---|
| `name` | Required. Letters, numbers, and `_`; starts with a letter; unique. |
| `type` | Required. `integer`, `number`, `choice`, or `string`. |
| `label` | Text shown on the form. |
| `description` | Help text. |
| `default` | Must itself be valid. If **every** parameter has a default, the form starts filled in. |
| `choices` | Required for `choice`; distinct non-empty strings. |
| `min`, `max`, `exclusiveMin`, `exclusiveMax` | Numbers; `integer` / `number` only. |

Limits: file ≤ 64 KB, UTF-8 JSON.

## Upload and test

1. **Submission Bay → Algorithm Intake:** choose the JAR, attach the settings file, upload.
2. Create an experiment with a small dataset and run it.
3. Check **Live Output** for the full `spark-submit` log, and download the result.

Upload errors are specific (for example, *"impurity: choices must be distinct, ignoring case."*). Fix the file and upload again.

## Add it to the repo

Commit the settings file to `PICARD2/backend/scripts/manifests/` so others can reuse it, and add a line to the [Changelog](../changelog.md).

??? info "Why? No custom code in settings files"
    The format only *describes* fields: there are no scripts, command templates, or per-algorithm hooks. That keeps uploads safe and lets one form and one validator serve every algorithm.

## See also

- [How a run works](../architecture/run-lifecycle.md)
- [Datasets and algorithms](../using/inputs.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>scripts/algorithms.py</code>, <code>experiments/commands.py</code>).</p>
