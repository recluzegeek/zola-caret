# caret

A Zola theme with an **editorial-serif voice** and a **terminal-mono machine layer.**
Newsreader for everything you read; JetBrains Mono as a deliberate accent for the `~/` logo, nav, dates, labels, code, and the `whoami` terminal block.

The name is the blinking terminal cursor _and_ the proofreader's insertion mark — the theme's two halves.

**[Live demo](https://recluzegeek.github.io/zola-caret/)** · in use at [msidev.pk](https://msidev.pk)

![caret homepage in light mode](screenshot.png)

> **Features:** warm-gray palette + one configurable accent · light/dark toggle · client-side search (titles, tags **and** content) · year-grouped archive · tags · publications page (TL;DR, clickable tags, copy-citation, image tap-to-zoom) · resume page · `figure` & `video` components · callouts · opt-in KaTeX & Mermaid · accent presets · every UI string configurable · full-screen mobile menu · animated TOC indicator · generated social cards · favicon set · RSS · GoatCounter · Giscus.

## Install

Requires **Zola ≥ 0.23.6** — [install guide](https://www.getzola.org/documentation/getting-started/installation/).

### As a theme (recommended)

```bash
zola init my-site && cd my-site
git submodule add https://github.com/recluzegeek/zola-caret.git themes/caret
```

Minimal `config.toml`; every `[extra]` key is optional:

```toml
base_url = "https://example.com"
title    = "My site"
theme    = "caret"
compile_sass = true
generate_feeds = true
feed_filenames = ["atom.xml", "search.json"]   # search.json powers the search overlay
taxonomies = [{ name = "tags", feed = true }]

[markdown.highlighting]   # code follows the light/dark toggle
light_theme = "github-light"
dark_theme  = "github-dark"

[extra]
blog_section = "writings"   # the content/<dir> that holds your posts
```

Create `content/writings/_index.md` (`sort_by = "date"`), add posts next to it, and run `zola serve`.
Update the theme later with `git submodule update --remote themes/caret`.

### As a starter

Clone the repo as your site to start from the full demo config and content:

```bash
git clone https://github.com/recluzegeek/zola-caret.git my-site
cd my-site
zola serve            # live reload → http://127.0.0.1:1111
```

### Make it yours

All settings live in `config.toml`; missing keys fall back to defaults or hide their block.

1. **Identity** (`[extra.identity]`): `logo`, `prompt`, `host`, `name`.
2. **Bio & role** (`[extra]`): `eyebrow`, `bio`, `role`.
3. **Nav & socials** (`[[extra.nav]]`, `[[extra.socials]]`): add or remove entries.
4. **Write a post**: drop a `.md` in `content/<blog_section>/` (frontmatter below).
5. **Data pages**: fill `[[extra.experience]]`, `[[extra.education]]`, `[[extra.skills]]`, `[[extra.publications]]`, or point `resume_data` / `publications_data` at a data file or a `.bib` (see DEVELOPMENT.md).

```toml
+++
title = "My first post"
date  = 2026-06-01
[taxonomies]
tags = ["linux", "notes"]
[extra]
dek = "One-line summary shown in lists and search."
+++
```

`zola serve` picks it up immediately — archive, tags, search index, and homepage list all update automatically.

## Build & deploy

```bash
zola build                       # → public/
scripts/og-cards.sh public       # optional: social card images (needs Chromium)
rsync -avz public/ user@host:/var/www/site/
# or drop public/ into Netlify / Cloudflare Pages
```

## Where things live

```
config.toml        ← all your data and settings (start here)
content/           ← posts (writings/*.md) + page data stubs
sass/partials/     ← tokens.scss (retheme here) + per-area styles
templates/         ← base, page, section, data pages, components/
static/            ← self-hosted fonts + js/theme.js
```

## Docs

Full guides — adding icons, fonts, components, the publications fields,
analytics, comments, packaging as a reusable theme, and the
roadmap — live in **[DEVELOPMENT.md](DEVELOPMENT.md)**.

MIT licensed — see [LICENSE](LICENSE). Spiritually indebted to Zola's [Apollo](https://www.getzola.org/themes/apollo/), Astro's [AstroPaper](https://github.com/satnaing/astro-paper), and the restraint of [thedataquarry.com](https://thedataquarry.com/).
