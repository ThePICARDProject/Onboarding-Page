---
title: Running the server
---

# Running the server

!!! abstract "TL;DR"
    On the PICARD server, in the deployment's `PICARD2/` folder:
    `docker compose --env-file backend/.env --env-file .env.prod up -d --build` starts or updates everything. Both `--env-file` flags are needed on **every** Compose command. Coordinate with the team before restarting, because running experiments will be lost.

!!! warning "Read before touching the live server"
    - Check that **no experiment is Running** (Runs Console, or `pc logs celery_worker`).
    - Tell the team in your usual channel before and after.
    - Don't edit `backend/.env` casually: it holds the database password and OAuth secrets.

## Set up the shortcut

Connect with `ssh picard`, `cd` into the deployment's `PICARD2/` folder, then:

```bash
alias pc='docker compose --env-file backend/.env --env-file .env.prod'
```

Add the line to `~/.bashrc` to keep it.

??? info "Why? Both env files every time"
    `docker-compose.yml` *requires* `BACKEND_PORT` (from `backend/.env`) and reads the resource budget from `.env.prod`. Compose never picks `.env.prod` by name, so without the flags it either refuses to start or silently uses the small default budget. The previous docs used only `--env-file .env.prod`, which no longer works since the October 2026 port change.

## Everyday commands

| Task | Command |
|---|---|
| What's running? | `pc ps` |
| Follow logs | `pc logs -f --tail 100 backend` (or `celery_worker`, `frontend`, `spark-worker`) |
| Start everything / apply code changes | `pc up -d --build` |
| Apply new resource settings | `pc up -d --no-deps --force-recreate spark-worker celery_worker` |
| Restart one service | `pc restart backend` |
| Stop everything (keeps data) | `pc down` |

!!! warning
    Never run `pc down -v` on the server. `-v` deletes the database volume.

## Updating to new code

```bash
git fetch
git status                     # confirm branch, no local edits
git pull                       # on the deployed branch (currently args-conf)
pc up -d --build
pc ps                          # everything "Up"?
```

Then sign in through the tunnel and run a small experiment to confirm the app works.

## Looking at Spark

The Spark master UI is only open on the server itself (`127.0.0.1:18080`). From your laptop:

```bash
ssh -N -L 18080:127.0.0.1:18080 picard
```

Then open <http://localhost:18080>. It shows workers, running applications, and cores/memory in use.

## Backups

!!! question "Ask the team"
    No backup process is documented. What needs protecting is the MySQL volume (`db_data`) and `backend/media/` (uploads, logs, results). A starting point for a manual database dump:

    ```bash
    pc exec db sh -c 'mysqldump -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE"' > picard-$(date +%F).sql
    ```

## See also

- [Resource budgets](resources.md)
- [Ports](ports.md)
- [Troubleshooting → Server](../troubleshooting.md#server)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code>. Commands validated with <code>docker compose config</code>; not run on the live server.</p>
