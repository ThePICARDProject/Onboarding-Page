---
title: Ports
---

# Ports

!!! abstract "TL;DR"
    Users only need **port 3000**: Nginx serves the app there and forwards API calls to Django. The Quick Start tunnel also forwards **5000** as a safety net for older frontend builds. Once someone confirms the live build doesn't use it, remove that line.

## Port table

| Port (host) | Service | Who needs it |
|---|---|---|
| **3000** | `frontend` (Nginx + React) | Everyone (tunneled) |
| `BACKEND_PORT` (example **5001**; was 5000 before Oct 2026) | `backend` (Django) | Developers testing the API directly |
| `MYSQL_PORT` (default **3307**) | `db` | Debugging only |
| 7077 | Spark master service | Internal |
| 127.0.0.1:**18080** | Spark master UI | Maintainers, via SSH tunnel |
| 8081 | Spark worker UI | Maintainers |

## How API calls reach Django

```mermaid
flowchart LR
  B[Browser<br>localhost:3000] --> N[Nginx in frontend]
  N -->|/auth /datasets /scripts<br>/experiments /media| D[Django :BACKEND_PORT]
  N -->|everything else| R[React files]
```

The frontend uses this one-port path when `VITE_API_BASE_URL` is **empty** at build time, which is now the default in `frontend/.env.example`.

??? info "Why? The old 5000 forward"
    Before October 2026, `frontend/.env.example` set `VITE_API_BASE_URL=http://localhost:5000`. A frontend built with that value makes the browser call port 5000 directly, which needs a second tunnel forward. The frontend's Dockerfile copies the whole folder, so a leftover `frontend/.env` on the server would still bake that value into the build.

## Check which mode the live server uses

Anyone with a working tunnel can do this:

1. Open <http://localhost:3000> and sign in.
2. Open the browser's developer tools → **Network** tab, then reload.
3. Look at requests such as `experiments/` or `auth/session/`:
    - All go to `localhost:3000` → **3000 only**. Remove the `LocalForward 5000` line from the [Quick Start](../../quick-start/index.md) config.
    - Some go to `localhost:5000` → **keep both** for now; a maintainer can rebuild the frontend without `frontend/.env` to fix it.

Then tick the box on the [Operations checklist](index.md#unverified-facts-checklist).

!!! tip
    Changing `VITE_API_BASE_URL` requires rebuilding the frontend (`pc up -d --build frontend`). Changing a running container's environment doesn't affect the already-built browser code.

## See also

- [Architecture overview](../architecture/index.md)
- [Running the server](server.md)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>docker-compose.yml</code>, <code>nginx.conf.template</code>, <code>lib/api.js</code>, <code>Dockerfile</code>).</p>
