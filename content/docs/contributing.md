---
title: Editing these docs
---

# Editing these docs

!!! abstract "TL;DR"
    Pages are Markdown files in `content/` of the [Onboarding-Page](https://github.com/ThePICARDProject/Onboarding-Page) repo. For small fixes, click the ✏️ icon at the top of any page. Previewing locally needs one command: `zensical serve`. Pushing to `main` publishes automatically.

## Quick fix (no setup)

1. Click the ✏️ **edit** icon at the top right of the page.
2. Edit in GitHub, then **Propose changes** → open a pull request.

## Bigger changes (local preview)

```bash
git clone https://github.com/ThePICARDProject/Onboarding-Page.git
cd Onboarding-Page
pip install -r requirements-docs.txt
zensical serve
```

Open <http://localhost:8000>; it reloads as you save.

## Where things are

```text
zensical.toml          site settings + the navigation menu
content/index.md       Public landing page ("What is PICARD?")
content/quick-start/   Quick Start (team members only)
content/docs/…         Documentation pages
content/assets/        CSS, JS, the dissertation PDF
content/pages/         redirects from the old portal's URLs
content/archive/       PICARD1 portal, served unchanged
.github/workflows/     builds and publishes the site
```

New page? Create the `.md` file **and** add it to `nav` in `zensical.toml`.

## Writing rules

These keep the site easy to read, especially for people who skim.

1. **Every docs page has:** a `TL;DR` box first, short sections, `## See also`, and a `Last verified` line at the bottom.
2. **Word budgets:** Quick Start under 800 words in total; docs pages around 600. Over budget? Split the page or fold detail into a `??? info "Why? …"` box.
3. **Paragraphs:** three sentences max. One idea per section.
4. **Headings** say what the section does ("Run it", "How sign-in works"), not vague labels.
5. **Steps:** numbered, one action each. End with a check: `<span class="check">✅ You should see …</span>`
6. **Only four box types:** `!!! abstract "TL;DR"`, `!!! tip`, `!!! warning`, `!!! question "Ask the team"`, plus `??? info "Why? …"` for optional depth.
7. **Commands** go in fenced code blocks so they get a copy button. Don't use `$` prompts.
8. **Future features** get the <span class="badge-target">Target design</span> label: `<span class="badge-target">Target design</span>`.
9. **Be honest about uncertainty.** If you didn't check it against the code or server, say so.

## Page template

````markdown
---
title: Page title
---

# Page title

!!! abstract "TL;DR"
    The whole page in 1–3 lines.

## First section

Short paragraphs.

??? info "Why? Optional deeper explanation"
    Details for the curious.

## See also

- [Related page](../path/page.md)

<p class="verified">Last verified YYYY-MM-DD against <code>args-conf</code> @ <code>abc1234</code>.</p>
````

## Publishing

`.github/workflows/docs.yml` builds the site on every push to `main` and publishes it to GitHub Pages. In repo **Settings → Pages**, **Source** must be **GitHub Actions**.

## See also

- [Branches and workflow](development/workflow.md)
- [Zensical documentation](https://zensical.org/docs/)

<p class="verified">Last verified 2026-11-30.</p>
