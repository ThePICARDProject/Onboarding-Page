---
title: Access
---

# Access

!!! abstract "TL;DR"
    Getting someone in needs three things: **WVU gateway access** (they request it), the **`cadet` password** (a maintainer shares it), and **membership in the ThePICARDProject GitHub org** (an org owner invites them). Optional: SSH keys so they stop typing passwords.

## The three layers

```mermaid
flowchart LR
  L[Laptop] -->|WVU account| G[ssh.wvu.edu<br>gateway]
  G -->|cadet password or key| P[picard.csee.wvu.edu<br>cadet]
  P -->|tunnel :3000| A[PICARD app]
  A -->|GitHub org check| OK[Signed in]
```

| Layer | Who grants it | How |
|---|---|---|
| WVU SSH gateway | WVU IT | Newcomer submits the [access form](https://wvu.atlassian.net/servicedesk/customer/portal/5/create/638?src=182487431) with destination IP `157.182.194.132`. |
| `cadet` account | Dr. Devine / maintainers | Share the password privately, never in a public channel or in git. |
| GitHub org | Org owners | **github.com/ThePICARDProject → People → Invite member.** The user must accept. |

??? info "Why? One shared account"
    The design team intentionally shares `cadet` for tunneling, so nobody needs an individual server account. The tradeoff: you can't tell who did what on the server, and removing one person means changing the password for everyone. Revisit this if the team grows.

## Stop typing passwords (SSH keys)

On the user's own computer:

```bash
ssh-keygen -t ed25519      # press Enter to accept defaults
ssh-copy-id picard         # asks for both passwords one last time
```

After this, the `cadet` password prompt goes away; you'll still type your WVU password at the gateway. Running `ssh-copy-id gateway` may remove that prompt too, if WVU allows key login there. No `ssh-copy-id` (common on macOS)? Send the contents of `~/.ssh/id_ed25519.pub` to a maintainer to add to `cadet`'s `~/.ssh/authorized_keys`.

## How sign-in works

1. The app sends the user to GitHub with scopes `read:user user:email read:org`.
2. GitHub sends them back to `/auth/github/callback/`.
3. The backend checks that the user belongs to **ThePICARDProject** (case-insensitive) and creates a Django user named `github_<login>`.

Settings in `backend/.env`:

| Variable | Meaning |
|---|---|
| `FRONTEND_LOCAL_URL` | Address users open, normally `http://localhost:3000` (also via the tunnel). |
| `GITHUB_OAUTH_LOCAL_CLIENT_ID` / `_SECRET` | OAuth app whose callback is `http://localhost:3000/auth/github/callback/` |
| `FRONTEND_REMOTE_URL`, `GITHUB_OAUTH_REMOTE_*` | A second OAuth app for a future public address (unused while everyone tunnels). |

!!! tip "Member can't sign in?"
    Check they **accepted** the org invite. If it still fails, have them make their membership public (org **People** page) or confirm the OAuth app is allowed under the org's third-party access policy.

## Removing access

- Remove them from the GitHub org; this blocks app sign-in immediately.
- Remove their key from `cadet`'s `authorized_keys`.
- If they knew the `cadet` password, change it and re-share it.

## See also

- [Quick Start](../../quick-start/index.md)
- [Troubleshooting → Access](../troubleshooting.md#access)

<p class="verified">Last verified 2026-11-30 against <code>args-conf</code> @ <code>7e2a534</code> (<code>authentication/views.py</code>, <code>settings.py</code>).</p>
