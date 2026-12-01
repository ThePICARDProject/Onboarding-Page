---
title: Datasets and algorithms
---

# Datasets and algorithms

!!! abstract "TL;DR"
    Datasets are **CSV files**. Algorithms are **Python scripts or runnable Spark JARs**, optionally with a **settings file** (JSON) that turns their arguments into a form. Upload both in the **Submission Bay**. Max upload size is **100 MB** through the web app.

## Upload a dataset

In **Submission Bay → CSV Intake**:

1. **Display name:** optional; defaults to "Unnamed Dataset".
2. **Visibility:** **Private** (just you) or **Public** (everyone signed in).
3. **CSV file:** choose the file, then click **Upload Dataset**.

For the classification algorithms PICARD ships settings for (CoDRIFt, SupervisedMLRF), the CSV needs:

- a **header row**
- **numeric** feature columns
- the **class label in the last column** (labels `0` and `1`)

## Upload an algorithm

In **Submission Bay → Algorithm Intake**:

1. **Display name:** optional.
2. **JAR main class override:** leave blank; PICARD reads it from the JAR. Fill it in only if the upload fails with "does not declare a Main-Class".
3. **Visibility:** Private or Public.
4. **Algorithm file:** a `.py` or `.jar`.
5. **Algorithm settings (JSON, optional):** see below. Then click **Upload Algorithm**.

### Why add a settings file?

| Without settings file | With settings file |
|---|---|
| A blank **Arguments** text box. You must know the exact order and format. | A form with labels, defaults, dropdowns, and limits. Bad values are caught before the run. |
| PICARD passes: dataset path, result path, then your text. | PICARD passes: dataset path, result folder, result name, then the validated settings in order. |

Ready-made settings files live in the app repo under `PICARD2/backend/scripts/manifests/`:

- `codrift.json`: CoDRIFt (7 settings, including `percentLabeled` and `k`)
- `supervisedmlrf.json`: supervised random forest (6 settings)

How to write one: [Adding an algorithm](../development/adding-an-algorithm.md).

## Libraries and deleting

The **Dataset Library** and **Algorithm Library** at the bottom of the Submission Bay list your uploads plus everyone's public ones, with a search box.

!!! warning
    Deleting a dataset or algorithm also **deletes every experiment that uses it**, including other people's if it was public. The confirmation message only says those experiments "may no longer run correctly", but in fact they are removed.

## See also

- [Running experiments](experiments.md)
- [Data model](../architecture/data-model.md): what's stored for each upload

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (source code).</p>
