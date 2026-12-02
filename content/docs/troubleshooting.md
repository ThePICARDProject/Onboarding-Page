---
title: Troubleshooting
---

# Troubleshooting

!!! abstract "TL;DR"
    Find what you're seeing in the left column. Still stuck? Ask Dr. Devine or a current team member, and include a screenshot of the error. If you fix something new, add a row here.

## Access {#access}

| What you see | Likely cause | Fix |
|---|---|---|
| `Permission denied` at `ssh.wvu.edu` | Gateway access not approved yet, or wrong WVU username/password | Wait for WVU's email; check the username in `~/.ssh/config`. |
| `Could not resolve hostname picard` | The SSH config wasn't saved, or is in the wrong file | It must be `~/.ssh/config` exactly; re-do [Quick Start step 3](../quick-start/index.md#ssh-config). |
| `Bad owner or permissions on ~/.ssh/config` | File permissions too open | `chmod 600 ~/.ssh/config` |
| `Bad configuration option: sessiontype` | OpenSSH older than 8.7 | Use `ssh -N picard-tunnel`, or update SSH. |
| Asked for a password, but `cadet`'s doesn't work | You're typing it at the gateway prompt | The **first** prompt is your WVU password, the **second** is `cadet`'s. |
| `ssh picard-tunnel` exits right away with `Address already in use` | Port 3000 (or 5000) is taken on your laptop | Close the other tunnel or local PICARD (`pc down`). On macOS, AirPlay Receiver can hold port 5000: turn it off in System Settings, or delete the `LocalForward 5000` line. |
| GitHub sign-in loops back, or "not a member" | Not in ThePICARDProject org | Accept the org invite. See [Access](operations/access.md#how-sign-in-works). |

## The app in your browser

| What you see | Likely cause | Fix |
|---|---|---|
| `localhost:3000` "can't connect" | Tunnel not running | Run `ssh picard-tunnel` and leave it open. |
| Page loads but buttons fail / you're signed out | Tunnel dropped, or the backend is down | Restart the tunnel. Still broken? Tell a maintainer ([server logs](operations/server.md#everyday-commands)). |
| Upload fails with a size error | Over 100 MB | Use a smaller file, or ask a maintainer to place it on the server. |
| "This JAR does not declare a Main-Class" | JAR has no entry point | Fill in **JAR main class override**. |
| Settings file rejected | JSON doesn't match the format | Read the error; see [Adding an algorithm](development/adding-an-algorithm.md#the-settings-file). |

## Experiments {#experiments}

| What you see | Likely cause | Fix |
|---|---|---|
| Stuck on **Pending** | It was created but never started | Click **Run / Re-run** in the Runs Console. |
| Stuck on **Queued** for a long time | Another experiment is running (one at a time), or Celery is down | Wait; if nothing is running, tell a maintainer to check `pc logs celery_worker`. |
| "already queued or running" | Identical experiment is in progress | Wait for it, or change a setting. |
| **Failed** + `No result parts found` | The program wrote no results | The program crashed earlier (scroll up in Live Output) or wrote to the wrong path. See [What your program receives](development/adding-an-algorithm.md#what-your-program-receives). |
| **Failed** with `OutOfMemoryError` / `Container killed` | Not enough memory | Smaller dataset, fewer trees/depth, or ask about [resource budgets](operations/resources.md). |
| Old result disappeared | **Run / Re-run** replaces it | Download results before re-running. |
| Experiments vanished | Their dataset or algorithm was deleted | Deleting an upload deletes its experiments; re-upload and re-create them. |

## Local development {#local-development}

| What you see | Fix |
|---|---|
| `required variable BACKEND_PORT is missing a value` | Add `--env-file backend/.env` (see [Local setup](development/index.md#4-start-it)). |
| `env file … backend/.env not found` | `cp backend/.env.example backend/.env` and fill it in. |
| Port 3000 already allocated | Close your `picard-tunnel` or other app on 3000. |
| `db` keeps restarting | `DB_PASSWORD` ≠ `MYSQL_ROOT_PASSWORD`, or the volume was made with an old password: `pc down -v` (**wipes local data**) and start again. |
| GitHub sign-in error locally | OAuth app callback must be `http://localhost:3000/auth/github/callback/`; check the client ID and secret. |
| Frontend changes don't show | `pc up --build frontend` |

## Server {#server}

| What you see | Fix |
|---|---|
| Resource change had no effect | Recreate, don't restart: `pc up -d --no-deps --force-recreate spark-worker celery_worker`. |
| `pc` command not found | Re-create the alias ([Running the server](operations/server.md#set-up-the-shortcut)). |
| A container is `Restarting` | `pc logs --tail 200 <service>` and read the last error. |

<p class="verified">Last verified 2026-11-30. Rows are drawn from the source code and the previous portal's notes; add real incidents as they happen.</p>
