---
title: "Archive: PICARD1"
---

# Archive: PICARD1

!!! abstract "TL;DR"
    The original onboarding portal for **PICARD1** (the .NET + Hadoop version) is kept exactly as it was, for history. **Don't use its setup steps or architecture**; they no longer apply.

## Open the archive

- [PICARD1 onboarding portal](../archive/picard1/index.html){ target=_blank }
- [PICARD1 architecture](../archive/picard1/pages/architecture.html){ target=_blank }
- [April 2026 project poster](../archive/picard1/poster-final.html){ target=_blank }
- [PICARD overview (PDF)](../archive/picard1/Resources/PICARD%20overview.pdf){ target=_blank }

## PICARD1 in one table

| Layer | Technology |
|---|---|
| Presentation | React + Vite single-page app (port 5173) |
| Application | .NET 8 REST API (port 5080), MySQL/MariaDB, in-process queue, shell-script orchestration |
| Execution | Docker Swarm building a Hadoop + HDFS + YARN + Spark stack per experiment; Scala JAR algorithms |

Why it was replaced: [History → Why PICARD was rebuilt](about/history.md#why-picard-was-rebuilt).

<p class="verified">Archived content unchanged since 2026-07-20.</p>
