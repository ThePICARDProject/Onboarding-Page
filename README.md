# PICARD Onboarding Site

**Live site:** https://thepicardproject.github.io/Onboarding-Page/

Three parts:

- **What is PICARD?** (`/`, public): plain-English introduction for people outside the project.
- **Quick Start** (`/quick-start/`, team only): get access and run your first experiment in about 15 minutes.
- **Documentation** (`/docs/`, team only): history, research, architecture, development, operations, troubleshooting, changelog, and roadmap.

## Edit

Small fix: click the ✏️ icon on any page. Bigger change:

```bash
pip install -r requirements-docs.txt
zensical serve        # preview at http://localhost:8000
```

Pages are Markdown in `content/`; the menu is `nav` in `zensical.toml`. Writing rules and a page template are in [`content/docs/contributing.md`](content/docs/contributing.md).

## Publish

Pushing to `main` runs `.github/workflows/docs.yml`, which builds with [Zensical](https://zensical.org/) and deploys to GitHub Pages. **Settings → Pages → Source** must be set to **GitHub Actions**. To make the Quick Start and docs team-only, see [Team-only pages](#team-only-pages-github-sign-in) below.

## Layout

```text
zensical.toml         site config + navigation
content/index.md      public landing page ("What is PICARD?")
content/quick-start/  Quick Start (team only)
content/docs/         Documentation
content/assets/       CSS, JS, dissertation PDF
content/pages/        redirects from the pre-2026-11 portal URLs
content/archive/      PICARD1 portal (served unchanged)
```

Application code: [`picard_new_generation`](https://github.com/ThePICARDProject/picard_new_generation) (`args-conf` branch).
