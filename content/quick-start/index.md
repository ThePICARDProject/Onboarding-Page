---
title: Quick Start
hide:
  - navigation
---

# PICARD Quick Start

**PICARD** is a website for running machine-learning experiments on a computing cluster at WVU. You give it a dataset and an algorithm, press run, and get results back. You don't have to set up the cluster yourself.

It grew out of Dr. Thomas Devine's research on finding rare pulsar signals in huge radio-telescope datasets.

**Dataset + algorithm → Run on the cluster → Watch it → Download results**

!!! abstract "This page gets you in"
    *On Windows? Do [step 0](#wsl) first.*

    1. Request WVU gateway access *(start this first; WVU has to approve it)*
    2. Get the team login
    3. Add the SSH shortcuts
    4. Open the tunnel
    5. Open PICARD in your browser

    About 15 minutes of work. Want background, history or internals? See the [Documentation](../docs/index.md).

**You need:** a terminal (Terminal on macOS, any Linux terminal, or [WSL](https://learn.microsoft.com/windows/wsl/install) on Windows) and a GitHub account.

---

## 0. On Windows? Set up WSL first {#wsl}

Every command on this page is written for Linux. On Windows, run them inside **WSL** (Windows Subsystem for Linux), not in PowerShell or Command Prompt. macOS and Linux users can skip to step 1.

1. Open **PowerShell as Administrator** (right-click the Start button → **Terminal (Admin)**).
2. Install WSL with Ubuntu:

    ```powershell
    wsl --install
    ```

3. Restart your computer when it asks.
4. Open **Ubuntu** from the Start menu. The first time, it asks you to pick a Linux username and password. These are only for WSL; they aren't your WVU or `cadet` login.

From here on, type every command into the **Ubuntu** window. To paste into it, right-click or press ++ctrl+shift+v++.

<span class="check">✅ You have an Ubuntu window with a prompt like `you@PC:~$`.</span>

## 1. Request WVU gateway access {#gateway}

PICARD sits behind WVU's SSH gateway, so you need gateway access first.

1. Fill out the [WVU SSH Gateway access form](https://wvu.atlassian.net/servicedesk/customer/portal/5/create/638?src=182487431).
2. For **destination IP**, enter `157.182.194.132`.

<span class="check">✅ WVU emails you that access is granted. Do steps 2 and 3 while you wait.</span>

## 2. Get the team login {#password}

Everyone on the design team shares one PICARD account named **`cadet`**. Ask Dr. Devine or a current team member for:

- the **`cadet` password**
- an **invite to the [ThePICARDProject](https://github.com/ThePICARDProject) GitHub org**. Accept the invite email, because PICARD only lets org members sign in.

<span class="check">✅ You have the password, and the org appears on your GitHub profile.</span>

## 3. Add the SSH shortcuts {#ssh-config}

This saves the connection details once, so later you only type short commands.

<div class="sshgen">
  <label for="wvu-username">Your WVU username:</label>
  <input id="wvu-username" type="text" autocomplete="off" spellcheck="false" placeholder="e.g. abc00001">
</div>
<p id="wvu-username-status" class="sshgen-status"></p>

<div id="ssh-config" markdown>

```text
Host gateway
    HostName ssh.wvu.edu
    User YOUR-WVU-USERNAME

Host picard
    HostName picard.csee.wvu.edu
    User cadet
    ProxyJump gateway

Host picard-tunnel
    HostName picard.csee.wvu.edu
    User cadet
    ProxyJump gateway
    SessionType none
    ExitOnForwardFailure yes
    LocalForward 3000 127.0.0.1:3000
    LocalForward 5000 127.0.0.1:5000
```

</div>

1. Copy the box above with its copy button (top-right corner).
2. Open your SSH config file:

    ```bash
    mkdir -p ~/.ssh && nano ~/.ssh/config
    ```

3. Paste at the end of the file. Save with ++ctrl+o++, ++enter++, then exit with ++ctrl+x++.
4. Test it once (after WVU approves step 1):

    ```bash
    ssh picard
    ```

    Type your **WVU password** first, then the **`cadet` password**.

<span class="check">✅ You get a command prompt on the PICARD server. Type `exit` to leave.</span>

## 4. Open the tunnel {#tunnel}

The tunnel makes PICARD show up in your own browser. Run this, and enter the same two passwords:

```bash
ssh picard-tunnel
```

<span class="check">✅ After the passwords, **nothing else appears**. That means it's working. Leave this window open while you use PICARD, then press ++ctrl+c++ when you're done.</span>

## 5. Open PICARD {#open}

1. Go to **<http://localhost:3000>**
2. Click **GitHub Sign In** and approve.

<span class="check">✅ You see the **PICARD command deck**. You're in. 🎉</span>

---

## Run your first experiment {#first-run}

1. Click **Open Submission Bay**.
2. **Get a dataset and an algorithm.** Check the **Dataset Library** and **Algorithm Library** at the bottom for ones the team has shared. If you need your own, upload a `.csv` file under **Upload dataset** and a `.py` or `.jar` file under **Upload script or JAR**.
3. Under **Experiment Construction**, pick the algorithm and dataset. If a settings form appears, the defaults are already filled in. Click **Apply**, then **Create Experiment**.
4. Open the **Runs Console** (**Inspect Active Runs** on the home screen). Select your experiment and click **Run / Re-run**.
5. Watch **Live Output**. When the status says **Success**, click **Download Result**.

Status goes **Pending → Queued → Running → Success** (or **Failed**; the output log says why).

More detail: [Running experiments](../docs/using/experiments.md).

---

## Stuck? {#stuck}

| What you see | Try this |
|---|---|
| `Permission denied` at the gateway | WVU hasn't approved step 1 yet, or the username or password is wrong. |
| `Bad configuration option: sessiontype` | Your SSH is older. Use `ssh -N picard-tunnel` instead. |
| `Address already in use` | Another tunnel or a local copy of PICARD is using port 3000. Close it and retry. |
| `localhost:3000` won't load | The tunnel window was closed. Run step 4 again. |
| GitHub sign-in works, but PICARD won't let you in | You're not in the GitHub org yet. Accept the invite from step 2. |

Still stuck? Check [Troubleshooting](../docs/troubleshooting.md), then ask Dr. Devine or a current team member. Send them a screenshot of the error.
