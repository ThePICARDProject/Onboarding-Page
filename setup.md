# New Member Onboarding

PICARD2 is running on the project server and available to authorized team members. The [Getting Started page](pages/setup.html) contains the maintained SSH configuration and setup instructions.

## Design-team browser access

Use a terminal on macOS, native Linux, or Windows Subsystem for Linux (WSL). Your WVU gateway access is individual; the design team intentionally shares the PICARD account `cadet` for tunneling and browser experiments. Ask the team for its approved access method; an individual PICARD server account is unnecessary.

1. Request WVU SSH gateway access through [the existing service desk form](https://wvu.atlassian.net/servicedesk/customer/portal/5/create/638?src=182487431), using `157.182.194.132` as the destination IP.
2. After approval, run **on your own computer**:

   ```bash
   ssh <your-school-username>@ssh.wvu.edu
   ```

3. Run **on the WVU gateway**:

   ```bash
   ssh cadet@picard.csee.wvu.edu
   ```

4. Return to your own computer and follow [SSH shortcuts and tunneling](pages/setup.html#shortcut). Create `~/.ssh` with `mkdir -p ~/.ssh` before entering it. Keep `User cadet` in both PICARD host blocks.
5. Run `ssh picard-tunnel` **locally**, keep it open, and visit [http://localhost:3000](http://localhost:3000). Sign in with your own GitHub account in `ThePICARDProject`. Press `Ctrl+C` to close the tunnel when finished.

Keep both port 3000 and port 5000 forwards until a maintainer verifies the deployed frontend build. The current `args-conf` code already supports API proxying through port 3000 when `VITE_API_BASE_URL` is unset or empty. The frontend environment example sets `http://localhost:5000`, which requires direct browser access to port 5000 if used in the build. See [which ports are needed](pages/setup.html#ports).

## Separate development and maintenance paths

- [Local development](pages/setup.html#local-dev): clone `picard_new_generation`, select `args-conf`, enter `PICARD2`, configure `backend/.env` and a separate Compose resource file, and start your own stack.
- [Server maintainers](pages/setup.html#maintainers): select `.env.prod` explicitly and recreate containers to apply changed resource settings. These commands run on the PICARD server using maintainer access.
