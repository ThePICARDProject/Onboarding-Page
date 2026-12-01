---
title: Local setup
---

# Local setup

!!! abstract "TL;DR"
    Clone `picard_new_generation`, switch to `args-conf`, go into `PICARD2/`, copy two example env files, create a GitHub OAuth app, then run
    `docker compose --env-file backend/.env --env-file .env.dev up --build`. Open <http://localhost:3000>.

This gives you **your own private copy** with its own database. It never touches the shared server.

!!! warning "Close your shared-server tunnel first"
    Your local copy needs port 3000, and so does `ssh picard-tunnel`. Only one can run at a time.

## You need

- Git
- Docker with Compose v2 (Docker Desktop includes both). Start Docker before continuing.
- About 6 GB of memory available to Docker with the default budget (Spark worker 2 GB + Celery 3 GB + the database).

## 1. Get the code

```bash
git clone https://github.com/ThePICARDProject/picard_new_generation.git
cd picard_new_generation
git switch args-conf
cd PICARD2
```

## 2. Create your settings files

```bash
cp backend/.env.example backend/.env
cp .env.dev.example .env.dev
```

Open `backend/.env` and change these:

| Setting | Set it to |
|---|---|
| `DJANGO_SECRET_KEY` | A long random value; run `python3 -c "from secrets import token_urlsafe; print(token_urlsafe(50))"` |
| `DB_PASSWORD` and `MYSQL_ROOT_PASSWORD` | The **same** new password, which you make up |
| `GITHUB_OAUTH_LOCAL_CLIENT_ID` / `_SECRET` | From step 3 |

Leave the rest as they are (`DB_USER=root`, `DB_HOST=db`, `BACKEND_PORT=5001`, `FRONTEND_LOCAL_URL=http://localhost:3000`).

`.env.dev` sets how much CPU and memory Spark and Celery may use. The defaults are small; adjust them for your machine ([Resource budgets](../operations/resources.md)).

!!! warning
    Never commit `backend/.env` or `.env.dev`. They hold secrets and are git-ignored.

## 3. Create a GitHub OAuth app

1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. **Homepage URL:** `http://localhost:3000`
3. **Authorization callback URL:** `http://localhost:3000/auth/github/callback/`
4. Copy the **Client ID** and a new **Client secret** into `backend/.env`.

You can only sign in with a GitHub account that belongs to ThePICARDProject.

## 4. Start it

```bash
docker compose --env-file backend/.env --env-file .env.dev up --build
```

The first build takes several minutes. When the logs settle, open <http://localhost:3000>.

<span class="check">✅ You can sign in and see the command deck.</span>

??? info "Why? Two `--env-file` flags"
    Compose fills in `${…}` values in `docker-compose.yml` from these files. `backend/.env` supplies `BACKEND_PORT` (required since October 2026); `.env.dev` supplies the resource budget. Without the first, Compose stops with *"required variable BACKEND_PORT is missing a value"*.

## Day to day

Every Compose command needs both `--env-file` flags, so save typing with an alias:

```bash
alias pc='docker compose --env-file backend/.env --env-file .env.dev'
```

| Task | Command (from `PICARD2/`) |
|---|---|
| Start | `pc up --build` |
| Stop | ++ctrl+c++, then `pc down` |
| Rebuild after frontend changes | `pc up --build frontend` |
| Backend changes | Nothing; Django reloads automatically |
| See logs of one service | `pc logs -f celery_worker` |
| Check config without starting | `pc config --quiet` |

`down` keeps your database. To wipe it as well, add `-v`.

## Extra local addresses

| What | Address |
|---|---|
| App | <http://localhost:3000> |
| Django API | <http://localhost:5001> |
| Spark master UI | <http://localhost:18080> |
| Spark worker UI | <http://localhost:8081> |

## See also

- [Branches and workflow](workflow.md)
- [Troubleshooting → Local development](../troubleshooting.md#local-development)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code>. The compose command was validated with <code>docker compose config</code>; a full build was not run.</p>
