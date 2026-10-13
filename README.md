# PICARD Project Onboarding Portal

This is an introduction to PICARD. You can access the portal here: https://thepicardproject.github.io/Onboarding-Page/pages/setup.html

The portal introduces:

- PICARD's purpose as a continuation of Dr. Thomas Devine's graduate research;
- the rare-event, big-data, and distributed-computing problem behind the project;
- Devine's scientific workflow, major algorithmic contributions, experimental method, and future research directions;
- why PICARD2 replaces PICARD1's tightly coupled per-experiment cluster orchestration with a smaller persistent-service architecture;
- what PICARD2 offers today and how it compares with that research vision;
- the focused semester destination: one reliable thesis-relevant experiment, understandable scientific results, and structured parameter sweeps;
- the participant roles, vocabulary, lifecycle, result structure, and parameter-study model that describe PICARD's anticipated product state; and
- access to the running shared PICARD2 application, separate local development setup, and server-maintainer resource configuration.

The active pages are:

- `index.html`: project introduction;
- `pages/research.html`: research foundation;
- `pages/current-system.html`: current PICARD2 product and vision comparison;
- `pages/roadmap.html`: semester direction and end state;
- `pages/getting-started.html`: experiment model;
- `pages/setup.html`: design-team browser access through WVU and the shared `cadet` account, local development, and server-maintainer guidance; and
- `assets/docs/devine-dissertation.pdf`: portal-hosted copy of Devine's dissertation.

The former `migration.html` and `scope.html` routes redirect to the research foundation so existing links continue to work.

## Source roles

Devine's dissertation provides the research foundation. PICARD2 provides the active implementation and current technical constraints. The PICARD1 archive records historical implementation evidence. The current scope advances the research purpose through a focused experiment workflow.

Application setup and current behavior follow `picard_new_generation`'s `args-conf` branch, checked at `58ab8961d2ee3f411e903d659153cd1b1eb21dfe`; `master` is behind. The deployed frontend's API URL and the server's selected resource budgets remain unverified. Shared-server instructions therefore retain both port 3000 and port 5000 forwards.

## Maintenance

Update the portal whenever the research contract, current product state, near-term destination, or product assumptions change. Keep research vision, current implementation, and near-term commitments visibly distinct.
