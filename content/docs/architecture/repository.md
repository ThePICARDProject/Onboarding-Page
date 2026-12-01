---
title: Repository map
---

# Repository map

!!! abstract "TL;DR"
    The app lives in [`picard_new_generation`](https://github.com/ThePICARDProject/picard_new_generation), inside the `PICARD2/` folder. Work from the **`args-conf`** branch; `master` is behind. These docs live in [`Onboarding-Page`](https://github.com/ThePICARDProject/Onboarding-Page).

## The org's repositories

| Repo | What's in it |
|---|---|
| `picard_new_generation` | The PICARD2 application |
| `Onboarding-Page` | This site (Quick Start + Documentation) |
| `.github` | Org profile |

## Inside `picard_new_generation/PICARD2/`

```text
PICARD2/
├── docker-compose.yml      all seven services
├── .env.dev.example        resource budget for laptops
├── .env.prod.example       resource budget for the PICARD server
├── backend/                Django project (also used by the Celery worker)
│   ├── .env.example        app settings, secrets, ports, GitHub OAuth
│   ├── backend_config/     settings.py, urls.py, celery.py
│   ├── authentication/     GitHub sign-in + org membership check
│   ├── datasets/           CSV upload, list, delete
│   ├── scripts/            algorithm upload, settings-file validation
│   │   └── manifests/      codrift.json, supervisedmlrf.json
│   ├── experiments/        create, run, detail, result, delete
│   │   ├── tasks.py        the Celery job (runs Spark)
│   │   └── commands.py     builds the spark-submit command
│   └── media/              uploaded and generated files (not in git)
├── frontend/               React + Vite app, built into an Nginx image
│   ├── nginx.conf.template forwards API paths to the backend
│   └── src/
│       ├── pages/          Landing, Submit, Experiments, Profile, About
│       ├── components/     layout, auth, workspace state, argument form
│       └── lib/api.js      all API calls
└── spark-cluster/          Spark 3.5.8 / Java 17 image for master + worker
```

## Where to change what

| I want to… | Start in |
|---|---|
| Change a screen | `frontend/src/pages/` |
| Add an API endpoint | the app's `views.py` + `urls.py` |
| Change how runs execute | `experiments/tasks.py`, `commands.py` |
| Change settings-file rules | `scripts/algorithms.py` |
| Change sign-in rules | `authentication/views.py` |
| Change resources or ports | `.env.*`, `docker-compose.yml` |

## See also

- [Branches and workflow](../development/workflow.md)
- [Local setup](../development/index.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code>.</p>
