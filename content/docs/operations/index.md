---
title: Operations overview
---

# Operations overview

!!! abstract "TL;DR"
    The shared PICARD2 instance runs with Docker Compose on `picard.csee.wvu.edu`, reached through WVU's SSH gateway. Maintainers manage people's access, start and update the stack, set resource budgets, and watch for failures. Several facts about the live server are **unverified**; see the checklist below.

## The server at a glance

| Thing | Value |
|---|---|
| Host | `picard.csee.wvu.edu` (`157.182.194.132`) |
| Reached via | WVU gateway `ssh.wvu.edu` |
| Shared account | `cadet` |
| How the app runs | Docker Compose, `PICARD2/` folder of `picard_new_generation` |
| Users reach the app | SSH tunnel to port 3000 ([Quick Start](../../index.md)) |

## Maintainer jobs

| Job | Page |
|---|---|
| Give someone access (gateway, `cadet`, GitHub org) | [Access](access.md) |
| Start, stop, update, read logs | [Running the server](server.md) |
| Tune CPU and memory for Spark and Celery | [Resource budgets](resources.md) |
| Understand which ports matter | [Ports](ports.md) |
| Fix common failures | [Troubleshooting](../troubleshooting.md) |

## Unverified facts checklist

These came up while writing the docs and need someone with server access to check. Tick them off and update the linked pages.

- [ ] **Deployment folder:** where `PICARD2/` lives on the server, and which branch/commit is checked out. → [Running the server](server.md)
- [ ] **Frontend API mode:** do browser API calls go through port 3000 only, or straight to port 5000? → [Ports](ports.md)
- [ ] **Backend port:** the value of `BACKEND_PORT` in the server's `backend/.env`. → [Ports](ports.md)
- [ ] **Resource budget:** which values the server actually uses (`.env.prod`?). → [Resource budgets](resources.md)
- [ ] **Who can run Docker:** whether `cadet` or only specific maintainer accounts can manage containers. → [Access](access.md)
- [ ] **Backups:** whether the MySQL volume and `backend/media/` are backed up. Nothing is documented.
- [ ] **GitHub OAuth app:** which OAuth app (and callback URL) the server uses. → [Access](access.md)

??? info "Why? Docs that admit gaps beat docs that guess"
    The previous portal stopped at the same unknowns. Writing them down as a checklist turns them into a 30-minute task for whoever next has server access.

## See also

- [Architecture overview](../architecture/index.md)
- [Changelog](../changelog.md)

<p class="verified">Last verified 2026-11-30. Based on source code and prior docs; the live server was not inspected.</p>
