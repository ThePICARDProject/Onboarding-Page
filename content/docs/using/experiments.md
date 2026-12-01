---
title: Running experiments
---

# Running experiments

!!! abstract "TL;DR"
    **Create** the experiment in the Submission Bay (it starts as *Pending*), then **Run** it from the Runs Console. Watch **Live Output**; when the status is **Success**, click **Download Result**.

## 1. Create the experiment

In **Submission Bay → Experiment Construction**:

1. Choose an **Algorithm** and a **Dataset**.
2. Set the arguments:
    - **With a settings file:** a form opens with defaults filled in. Change what you need, then click **Apply**. **Reset defaults** undoes your changes.
    - **Without one:** type arguments into the **Arguments** box, separated by spaces. Use quotes around values with spaces.
3. Click **Create Experiment**.

<span class="check">✅ The experiment exists with status **Pending**. It has *not* run yet.</span>

## 2. Run it

1. Open the **Runs Console** (**Inspect Active Runs** on the command deck).
2. Pick your experiment from **Run Catalog** (use the search box if the list is long).
3. Click **Run / Re-run**.

## 3. Watch it

| Status | Meaning |
|---|---|
| **Pending** | Created, never run. |
| **Queued** | Waiting for the worker. The shared server is set up to run one experiment at a time, so you may wait behind others. |
| **Running** | Spark is working. **Live Output** fills in as the log grows. |
| **Success** | Finished and a result file was saved. |
| **Failed** | Something went wrong; the end of **Live Output** says what. |

You can close the browser; the run continues on the server.

??? info "Why? \"Success\" needs a result file"
    For algorithms with a settings file, a run only counts as **Success** if Spark actually wrote result files. A clean exit with no results is marked **Failed**, and the output ends with `No result parts found`.

## 4. Get the result

When the run succeeds, click **Download Result**. You get one text file that combines everything Spark wrote (its `part-*` files, in order).

## Re-running and duplicates

- **Run / Re-run** on a finished experiment runs it again and **replaces** the previous output and result. Download anything you want to keep first.
- You can't queue the same algorithm + dataset + settings twice while one copy is still queued or running. You'll see *"An experiment with these settings is already queued or running."*
- To compare settings, create separate experiments.

## Deleting

**Delete** in the Runs Console removes the experiment and its saved result. It can't be undone.

## See also

- [Troubleshooting → Experiments](../troubleshooting.md#experiments)
- [How a run works inside](../architecture/run-lifecycle.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (source code).</p>
