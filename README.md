# caret

A [Zola](https://www.getzola.org/) theme with an **editorial serif voice** and a **terminal-mono machine layer**: Newsreader for everything you read, JetBrains Mono for the logo, navigation, dates, labels and code, and one accent colour.

The name is the blinking terminal cursor _and_ the proofreader's insertion mark, the theme's two halves.

**[Live demo](https://recluzegeek.github.io/zola-caret/)**: the demo is also the manual, with a guide for every feature.

MIT · Zola 0.23.6+ · light, dark and system · about 18 KB of JavaScript

![caret's homepage, half light and half dark](https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/hero.webp)

## A look around

<table>
<tr>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/writing-posts/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/post.webp" alt="A post in dark mode with its table of contents"></a><br><b>Built for reading.</b> A serif column, a table of contents that follows your place, and code blocks with a label and a copy button.</td>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/search-tags-archive/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/search.webp" alt="The search overlay with results"></a><br><b>Search with ⌘K.</b> Titles, tags and full text, from a small index that loads the first time you search.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/callouts-maths-diagrams/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/callouts.webp" alt="A note and a warning callout above KaTeX maths"></a><br><b>Callouts and maths.</b> GitHub-style callouts, and KaTeX loaded only on the posts that use it.</td>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/callouts-maths-diagrams/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/diagram.webp" alt="A Mermaid git graph in the site palette"></a><br><b>Diagrams in your palette.</b> Mermaid flowcharts, architecture, sequence and git graphs that redraw when you switch themes.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/publications/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/pubs.webp" alt="The publications page"></a><br><b>Publications from BibTeX.</b> Venue, status, a TL;DR, links and a cite button for every paper.</td>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/resume/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/resume.webp" alt="The resume page in dark mode"></a><br><b>A resume from data.</b> Experience, education and skills from a TOML, JSON or YAML file.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/social-cards-and-deploy/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/cards.webp" alt="Four generated social cards"></a><br><b>Social cards, generated.</b> A terminal-style preview image for every post, made by one script.</td>
<td width="50%" valign="top"><a href="https://recluzegeek.github.io/zola-caret/writings/make-it-yours/"><img src="https://raw.githubusercontent.com/recluzegeek/zola-caret/main/.github/media/accents.webp" alt="The same post in the teal, indigo, rust and plum accents"></a><br><b>One accent, your pick.</b> Four presets that pass WCAG AA in both themes, or any hex.</td>
</tr>
</table>

## Quick start

You need **Zola 0.23.6 or newer** ([install](https://www.getzola.org/documentation/getting-started/installation/)) and Git.

**1. Add the theme to a new site**

```bash
zola init my-site && cd my-site
git submodule add https://github.com/recluzegeek/zola-caret.git themes/caret
```

**2. Replace `config.toml` with this**

```toml
base_url = "https://example.com"
title    = "My site"
theme    = "caret"
compile_sass   = true
generate_feeds = true
feed_filenames = ["atom.xml", "search.json"]   # search.json powers the search overlay
taxonomies     = [{ name = "tags", feed = true }]

[markdown.highlighting]   # code blocks follow the light/dark toggle
light_theme = "github-light"
dark_theme  = "github-dark"

[extra]
blog_section = "writings"   # the folder under content/ that holds your posts
```

**3. Write a post and run the site**

Create `content/writings/_index.md`:

```toml
+++
title   = "writings"
sort_by = "date"
+++
```

and a post next to it, `content/writings/hello.md`:

```toml
+++
title = "Hello, caret"
date  = 2026-12-22

[taxonomies]
tags = ["notes"]

[extra]
dek = "A one-line summary for lists, search and the social card."
+++

The first paragraph of my first post.
```

```bash
zola serve   # → http://127.0.0.1:1111
```

That's a working site: a homepage, a year-grouped archive, tag pages, search and an RSS feed. The [getting-started guide](https://recluzegeek.github.io/zola-caret/writings/getting-started/) explains each line.

> Prefer to start from the whole demo, with every page filled in? Clone this repository as your site instead (`git clone https://github.com/recluzegeek/zola-caret.git my-site`) and edit `config.toml` and `content/`.

## What you get

**For readers**
- A serif reading column with a table of contents that tracks your place, heading links, and newer/older links at the end of each post
- Light, dark and system themes, applied before the first paint
- Search across titles, tags and full text, opened with ⌘K / Ctrl K
- WCAG AA contrast in both themes, a skip link, and keyboard-friendly search and menus

**For writers**
- [Callouts, KaTeX maths and Mermaid diagrams](https://recluzegeek.github.io/zola-caret/writings/callouts-maths-diagrams/), loaded only on the pages that use them
- [Figures and self-hosted video](https://recluzegeek.github.io/zola-caret/writings/figures-and-video/) with captions and tap-to-zoom
- Code blocks with a language label and a copy button; tables and footnotes
- `updated` dates, featured posts, drafts, and a paginated archive ([writing posts](https://recluzegeek.github.io/zola-caret/writings/writing-posts/))

**Pages most themes don't have**
- A [resume](https://recluzegeek.github.io/zola-caret/resume/) and a [publications](https://recluzegeek.github.io/zola-caret/publications/) page built from data files, including BibTeX, with a TL;DR and a cite button per paper ([guide](https://recluzegeek.github.io/zola-caret/writings/resume-and-publications/))

**For sharing**
- Generated terminal-style social cards for every post, Open Graph and Twitter tags, structured data, an RSS feed and a favicon set ([guide](https://recluzegeek.github.io/zola-caret/writings/social-cards-and-deploy/))
- Optional GoatCounter analytics and Giscus comments

**Small by design**: self-hosted fonts, no framework, about 18 KB of client JavaScript, and nothing loaded that a page doesn't use.

## Make it yours

Everything is set in `config.toml`, so the theme's files stay untouched and updates never conflict.

| To change… | Set | Guide |
|---|---|---|
| Your name, prompt and logo | `[extra.identity]` | [Configuration](https://recluzegeek.github.io/zola-caret/writings/configuration-tour/) |
| The homepage bio, terminal and post list | `bio`, `[[extra.terminal]]`, `[extra.homepage]` | [Configuration](https://recluzegeek.github.io/zola-caret/writings/configuration-tour/) |
| Navigation and social links | `[[extra.nav]]`, `[[extra.socials]]` | [Configuration](https://recluzegeek.github.io/zola-caret/writings/configuration-tour/) |
| The accent colour | `accent = "indigo"` (teal, indigo, rust, plum, or any hex) | [Make it yours](https://recluzegeek.github.io/zola-caret/writings/make-it-yours/) |
| Any UI text, or its language | `[extra.strings]` | [Make it yours](https://recluzegeek.github.io/zola-caret/writings/make-it-yours/) |
| Styles and scripts | `custom_css`, `custom_js` | [Make it yours](https://recluzegeek.github.io/zola-caret/writings/make-it-yours/) |
| Resume and publications data | `resume_data`, `publications_data` | [Resume and publications](https://recluzegeek.github.io/zola-caret/writings/resume-and-publications/) |

The demo's [`config.toml`](https://github.com/recluzegeek/zola-caret/blob/main/config.toml) sets most keys, each with a comment. [DEVELOPMENT.md](https://github.com/recluzegeek/zola-caret/blob/main/DEVELOPMENT.md) is the full reference: every key and string, the components, the file layout and the client scripts.

## Build and deploy

```bash
zola build                                  # → public/
themes/caret/scripts/og-cards.sh public     # optional: social card images (needs Chromium or Chrome)
```

`public/` is plain files for any static host. The [deploy guide](https://recluzegeek.github.io/zola-caret/writings/social-cards-and-deploy/) has a GitHub Pages workflow, a Netlify config and the Cloudflare Pages settings, including builds for preview deployments.

## Updating

```bash
git submodule update --remote themes/caret
```

caret follows semantic versioning; the [changelog](https://github.com/recluzegeek/zola-caret/blob/main/CHANGELOG.md) lists every change and anything you need to do when upgrading.

## Credits

MIT licensed, see [LICENSE](https://github.com/recluzegeek/zola-caret/blob/main/LICENSE). Spiritually indebted to Zola's [Apollo](https://www.getzola.org/themes/apollo/), Astro's [AstroPaper](https://github.com/satnaing/astro-paper), and the restraint of [thedataquarry.com](https://thedataquarry.com/). In use at [msidev.pk](https://msidev.pk).
