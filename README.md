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

## Team-only pages (GitHub sign-in)

GitHub Pages can't require a login, so on GitHub Pages **every page is public**. To limit `/quick-start/` and `/docs/` to members of the [ThePICARDProject](https://github.com/ThePICARDProject) org, host the site on **Cloudflare Pages** and put **Cloudflare Access** (free for up to 50 users) in front of those paths.

1. **Make this repo private.** While it's public, anyone can read the Markdown on GitHub, so a login on the website protects nothing.
2. **Cloudflare Pages:** *Workers & Pages → Create → Pages → Connect to Git* and pick this repo.
   - Build command: `pip install -r requirements-docs.txt && zensical build --clean`
   - Output directory: `site`
   - Then change `site_url` in `zensical.toml` to the new address (for example `https://picard.pages.dev/`).
3. **GitHub login for Cloudflare:** in *Zero Trust → Settings → Authentication*, add **GitHub** as a login method. Follow Cloudflare's prompts to create a GitHub OAuth app in the org (*ThePICARDProject → Settings → Developer settings → OAuth Apps*). If the org restricts third-party apps, an org owner must approve the app, or Cloudflare can't check membership.
4. **Access application:** in *Zero Trust → Access → Applications*, add a **Self-hosted** app on the Pages domain with these paths:

    | Path | Why |
    |---|---|
    | `quick-start/*` | Quick Start |
    | `docs/*` | Documentation |
    | `search.json` | the search index contains the full text of every page |
    | `archive/*` | PICARD1 portal |
    | `pages/*` | old-URL redirects |

    Policy: **Allow** → Include → **GitHub organization** = `ThePICARDProject`. Leave `/` and `/assets/*` public so the landing page loads.
5. **Preview builds:** in the Pages project, *Settings → General → Enable access policy*, so preview URLs aren't public either.
6. **Turn off GitHub Pages:** *Settings → Pages → Unpublish site*, and delete the `deploy` job in `.github/workflows/docs.yml` (keep `build` as a check). Otherwise the old public copy stays online.

Search on the public landing page won't return results for visitors who aren't signed in. That's expected, because the search index is gated.
