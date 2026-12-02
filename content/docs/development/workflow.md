---
title: Branches and workflow
---

# Branches and workflow

!!! abstract "TL;DR"
    Branch off **`args-conf`** (the working version), open a pull request back into it, and run the checks below first. `master` is 12 commits behind and shouldn't be used until `args-conf` is merged into it. If your change affects setup or behavior, update these docs in the same week.

## Branch status (`picard_new_generation`)

| Branch | Status | Last change |
|---|---|---|
| **`args-conf`** | ✅ **Current working version.** Base new work here. | 2026-10-21 |
| `master` | ⚠️ 12 commits behind `args-conf`, nothing newer. | 2026-09-15 |
| `parameter-sweep` | 🚧 Active: sweep model, API, and pages (8 commits on top of `args-conf`). | 2026-11-25 |
| `grid-search-hyperparameter-benchmarking` | 🚧 One commit: a bash grid-search benchmarking script. | 2026-11-05 |
| `Selflearningmlrf` | 🟡 One commit (settings file + Spark alias); 9 commits behind. | 2026-10-05 |
| `ExperimentCancelling` | 🟡 One commit (cancel running experiments); 13 behind. | 2026-09-22 |
| `port_fix`, `AddingAuth` | ✔️ Fully merged; safe to delete. | |
| `Carter`, `Dom_eek` | 💤 Spring 2026 demo leftovers; 24 commits behind. | 2026-05-07 |

!!! question "Ask the team"
    Decide when to merge `args-conf` into `master`, and whether to merge or close the stale branches. Then update this table.

## Making a change

1. Update your copy: `git switch args-conf && git pull`
2. Branch: `git switch -c your-feature`
3. Make the change; test it in your [local setup](index.md).
4. Run the checks below.
5. Push and open a pull request **into `args-conf`**. Describe what changed and how you tested it.

## Checks before a pull request

From `PICARD2/`, with your local stack running:

```bash
# Backend
docker compose --env-file backend/.env --env-file .env.dev exec backend python manage.py check
docker compose --env-file backend/.env --env-file .env.dev exec backend python manage.py test

# Frontend
cd frontend
npm install
npm run lint
npm test
npm run build
```

Backend tests live in `experiments/tests.py`, `experiments/test_commands.py`, `scripts/tests.py`, `scripts/test_algorithms.py`, and `scripts/test_migrations.py`.

??? info "Why? `test.py` and `test2.py` are not unit tests"
    `backend/experiments/test.py` and `test2.py` are scripts that call a running API at `BACKEND_LOCAL_URL`. They're for manual poking, not `manage.py test`. (The `parameter-sweep` branch renames them.)

## Keeping docs current

Update this site when you change:

- how someone signs in or connects → [Quick Start](../../quick-start/index.md)
- commands, env variables, ports → [Development](index.md) / [Operations](../operations/index.md)
- what users can do → [Using PICARD](../using/index.md)
- anything worth announcing → [Changelog](../changelog.md)

How to edit: [Editing these docs](../contributing.md).

## See also

- [Repository map](../architecture/repository.md)
- [Changelog](../changelog.md)

<p class="verified">Last verified 2026-11-30 against the branch list of <code>picard_new_generation</code>.</p>
