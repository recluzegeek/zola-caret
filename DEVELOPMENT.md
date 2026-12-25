# caret — Development & customization

Everything beyond the five-minute quick start in the [README](README.md). caret is configured almost entirely from `config.toml`; templates read from it, so you rarely touch HTML.

## Where things live

```
config.toml              ← all your data and settings (start here)
content/
  _index.md              home page (uses templates/index.html)
  writings/
    _index.md            archive settings (sort_by = "date")
    *.md                 one file per post
  publications.md        publications   (data: data/publications.bib)
  resume.md              resume         (data: data/resume.toml)
sass/
  style.scss             imports only — edit the partials, not this file
  partials/
    tokens.scss          @font-face + all CSS custom properties  ← retheme here
    base.scss            reset, .wrap, .btn
    nav.scss             navigation, footer, theme toggle, search button
    hero.scss            hero, terminal block, social links, post rows
    article.scss         reading view, TOC, prose, code blocks
    resume.scss          CV layout, skill groups
    pages.scss           archive, search modal, tags, publications, 404
templates/
  base.html              shell: nav, footer, search modal
  partials/
    head-meta.html       canonical, OG/Twitter cards, feed discovery, favicon
  index.html             home
  page.html              single post (TOC, comments)
  section.html           writings archive (year-grouped + tag filter)
  publications.html / resume.html
  taxonomy_list.html     /tags cloud
  taxonomy_single.html   /tags/<tag>
  404.html
  search.json            search index (a feed; see feed_filenames)
  og-cards.html          social cards page (a feed; screenshotted by scripts/og-cards.sh)
  components/            Tera components, usable from templates and Markdown
    icon.html            SVG icon registry           ← add icons here
    post_row.html        post row
    cv_item.html         resume entry
    pub_item.html        publication entry
    figure.html          captioned image, soft shadow, optional wide
    video.html           self-hosted <video> player with the same shadow
static/
  fonts/                 self-hosted woff2 files
  js/theme.js            barrel; behavior split into js/modules/*.js (SRP)
  favicon.svg / favicon.ico / apple-touch-icon.png   default site icons
scripts/
  og-cards.sh            renders public/og/*.png from og-cards.html after a build
```

## How to…

### Add a post

Drop a `.md` in `content/writings/`:

```toml
+++
title = "Post title"
date  = 2026-06-01
# updated = 2026-07-01   # optional; shown as "updated …" beside the date
[taxonomies]
tags = ["tag1", "tag2"]
[extra]
dek = "One-line deck shown in lists and search."
+++
```

**Dates.** A post's date comes from `date` in its front matter or from a
`YYYY-MM-DD-` prefix on the file name (`2026-11-02-my-post.md` is published on
2 Nov 2026 with the slug `my-post`). caret doesn't invent a date, since a
build-time "today" would change on every build. In a section sorted by date,
Zola skips posts with neither and prints a warning naming them; the theme
renders any undated page it does get without a date instead of failing.

Each post ends with its tags, links to the newer and older post (hidden at
either end of the archive) and a "^ back to top" link that needs no JS.

### Callouts, maths and diagrams

**Callouts** use GitHub's alert syntax once `[markdown] github_alerts = true`
is set (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`):

```markdown
> [!TIP]
> Run `zola serve --drafts` to preview unpublished posts.
```

The `callout` component renders the same box when you need lists or several
paragraphs: `{% <callout type="warning"> %} … {% </callout> %}` (`danger` is an
alias for `caution`).

**Maths and diagrams** are opt-in per page; nothing loads unless the page asks:

```toml
[extra]
math = true      # KaTeX: inline `$x_i^2$` (inline code in dollars) and {% <math> %} … {% </math> %}
mermaid = true   # Mermaid: ```mermaid fences become diagrams
```

Diagrams take their colours from the theme tokens, so they follow `accent`, and redraw
when the light/dark toggle flips. Both load from jsDelivr at pinned versions. To self-host, copy KaTeX's
`dist/` and Mermaid's ESM build into `static/` and point the theme at them:

```toml
[extra]
katex_url   = "/vendor/katex/"                 # folder holding katex.min.css / katex.min.js
mermaid_url = "/vendor/mermaid.esm.min.mjs"
```

### Heading anchors

The theme ships `templates/anchor-link.html`: a link icon after each heading,
shown on hover and keyboard focus (always visible on touch screens). Turn it
on in `config.toml`:

```toml
[markdown]
insert_anchor_links = "right"
```

### Add an image or video to a post

```markdown
{% raw %}{{< figure src="/writings/diagram.png" caption="What this shows." />}}
{{< figure src="/writings/wide.png" caption="A big diagram." wide={true} />}}
{{< video src="/writings/demo.mp4" poster="/writings/demo.jpg" caption="A short clip." />}}{% endraw %}
```

Both float on a soft shadow with a serif-italic caption. Drop media in
`static/writings/` (or point `src` at any URL). Plain `![alt](src)` is styled
the same way. **Images tap-to-zoom** into a lightbox automatically.

Since Zola 0.23 every post is rendered as a template, so a post that shows
Tera syntax literally (`{{ … }}`, `{% … %}`) must wrap it in
`{% raw %}…{% endraw %}`.

### Add a tag

Just use it in `tags = [...]`. Zola generates `/tags` and `/tags/<tag>`.

### Add a brand-new page

1. Create `templates/mypage.html` — extend `base.html`, fill the `content` block.
2. Create `content/mypage.md` with `template = "mypage.html"`.
3. Add `{ route = "mypage", label = "mypage" }` to `[[extra.nav]]`.

### Add an icon

Icons live in `templates/components/icon.html`:

1. Grab an SVG from [Lucide](https://lucide.dev/) / [Heroicons](https://heroicons.com/).
2. Copy only the inner elements (`<path>`, `<circle>`…), not the `<svg>` tag.
3. Add a branch to the `{% component icon(...) %}` if/elif chain.
4. If filled (not stroked), add the name to the `filled` set.
5. Use with `{{< icon name="x" />}}` (add `cls="…"` for a class on the `<svg>`).

### Change the accent colour

Set `accent` in `config.toml`, no theme edits needed. Use a preset, each with
a light and a dark value that pass WCAG AA:

```toml
[extra]
accent = "indigo"            # teal (default) · indigo · rust · plum
# accent = "#b0502a"         # or any hex …
# accent_dark = "#e58f63"    # … with an optional dark-mode value
```

`theme_color` (the browser chrome colour) follows the accent unless you set it.
The derived `--accent-soft` / `--accent-line` follow automatically.

### Add your own CSS and JS

```toml
[extra]
custom_css = ["css/site.css"]   # paths under your site's static/
custom_js  = ["js/site.js"]     # loaded with defer at the end of <body>
```

Templates that extend `base.html` can also fill the `head` and `body_end` blocks.

### Change the UI text

Every visible string in the theme can be overridden under `[extra.strings]`;
leave a key out to keep the default. `{q}` in `search_no_match` is replaced
by the query.

```toml
[extra.strings]
archive_pages        = "Archive pages"
archive_tagline      = "Notes on what I’m building and learning."   # when the section sets no tagline
back_to_top          = "^ back to top"
built_with           = "built with"
cite                 = "cite"
daily_drivers        = "daily drivers"
download_pdf         = "↓ download pdf"
education            = "education"
experience           = "experience"
featured             = "featured"
greeting             = "Hey, I’m"
greeting_anon        = "Hey."
key_close            = "close"
key_open             = "open"
menu                 = "Menu"
min_read             = "min read"
more_posts           = "More posts"
newer                = "<- newer"
not_found_code       = "404 · not found"
not_found_text       = "The link may be stale, or the page hasn’t been written yet."
not_found_title      = "This page wandered off."
older                = "older ->"
on_this_page         = "on this page"
publications_talks   = "publications & talks"
publications_tagline = "Peer-reviewed work and conference talks."   # when the page sets no tagline
rss                  = "rss"
rss_label            = "RSS feed"
search               = "search"
search_label         = "Search posts"
search_placeholder   = "Search posts…"
search_posts         = "search posts…"
skills               = "skills"
skip_to_content      = "Skip to content"
tag_count_many       = "posts tagged this topic."
tag_count_one        = "post tagged this topic."
tagged               = "tagged"
tags                 = "tags"
tags_intro           = "Browse posts by topic."
talk_note            = "Presented as a conference talk."
toggle_theme         = "Toggle theme"
updated              = "updated"
# printed by the client scripts
copy                 = "copy"
copied               = "copied"
cite_copied          = "copied ✓"
cite_failed          = "copy failed · select ↓"
search_loading       = "Loading search…"
search_empty         = "No posts yet."
search_no_match      = "No posts match “{q}”."
```

### Change fonts

Edit `--serif` / `--mono` at the bottom of `tokens.scss` and update the
`@font-face` blocks to match. caret ships self-hosted woff2 files; keep it
that way (no third-party font requests) and preload the faces used above the
fold in `base.html`.

### Social previews, favicon & canonical URLs

`templates/partials/head-meta.html` emits the description, canonical URL,
Atom autodiscovery link, Open Graph/Twitter cards, `BlogPosting` JSON-LD on
posts, and the icon/theme-colour tags. Site-wide settings in `config.toml`:

```toml
og_cards         = true                    # generated cards as the default og:image
og_image         = "/og.png"               # or one static image (wins over og_cards)
favicon          = "/favicon.ico"          # replaces the theme's favicon.ico + favicon.svg
apple_touch_icon = "/apple-touch-icon.png" # replaces the theme's apple-touch-icon.png
theme_color      = "#137a63"
```

Override the preview image per page with `og_image` under that page's
`[extra]`.

**Generated cards.** `templates/og-cards.html` renders a 1200×630 terminal
card for every dated page plus one for the homepage (title shrinks to fit,
summary and tags truncate). Add it to `feed_filenames` so Zola writes
`public/og-cards.html` — open that file to preview every card — then run the
script after each build to screenshot them into `public/og/`:

```bash
zola build && scripts/og-cards.sh public      # needs Chromium or Chrome (CHROME=…)
```

Posts point at `og/<path>.png`; pages without a date use `og/index.png`. As a
submodule theme the script lives at `themes/caret/scripts/og-cards.sh`. The
card's accent is set in its own `<style>` block, separate from `tokens.scss`.

**Icons.** The theme ships `favicon.svg`, a 32 px `favicon.ico` and a 180 px
`apple-touch-icon.png` (the "prompt" mark) in `static/`. Put files with the same
names in your site's `static/` to replace them, or point the config keys above
elsewhere.

### Enable analytics / comments

```toml
goatcounter_code   = "yourcode"          # privacy-friendly, no cookie banner
giscus_repo        = "yourname/blog-comments"
giscus_repo_id     = "R_xxx"
giscus_category    = "General"
giscus_category_id = "DIC_xxx"
```

Steps for Giscus: enable Discussions → install the [giscus app](https://giscus.app/) → copy the IDs.

### Drafts & deploy

Future-dated posts are hidden in production. Preview with `zola serve --drafts`.
Netlify `netlify.toml`:

```toml
[build]
command     = "zola build"
publish     = "public"
environment = { ZOLA_VERSION = "0.23.6" }

[context.deploy-preview]   # previews build with their own URL
command = "zola build --base-url $DEPLOY_PRIME_URL"
```

Cloudflare Pages: Zola is preinstalled. Set `ZOLA_VERSION` in both the Production and Preview environments, and use this build command so previews build with their own URL:

```sh
if [ "$CF_PAGES_BRANCH" != main ] && [ -n "$CF_PAGES_URL" ]; then zola build --base-url "$CF_PAGES_URL"; else zola build; fi
```

## Publications page fields

### Where the data lives

Resume and publications can stay in `config.toml` (`[[extra.experience]]`,
`[[extra.publications]]`, …) or move into data files at your site root:

```toml
[extra]
resume_data       = "data/resume.toml"        # role, email, resume_pdf, tools, [[experience]], [[education]], [[skills]]
publications_data = "data/publications.bib"   # BibTeX…
# publications_data = "data/publications.toml" # …or [[publications]] in TOML/JSON/YAML, same fields as below
publications_me   = "Hartley"                 # your name in BibTeX authors, highlighted
```

From **BibTeX**, caret reads the standard `title`, `author` (shown as
initials, e.g. "J. Hartley"), `year`, `booktitle`/`journal`/`publisher` and
`doi`/`url`, plus optional extra fields: `venue` (the rail label, otherwise
booktitle · year), `status`, `badge`, `tldr` (otherwise `abstract`), `note`,
`talk = {true}`, `image`, `pdf`, `slides`, `code`. Every entry gets a cite
button that copies the entry back as BibTeX, without the display-only fields.
The demo's `data/publications.bib` shows all of them.

### Fields

The publications page renders from `[[extra.publications]]` via
`components/pub_item.html`. Each entry supports:

| Field      | Type              | What it does                                                                                  |
| ---------- | ----------------- | --------------------------------------------------------------------------------------------- |
| `title`    | string            | Paper / talk title (**required**)                                                             |
| `venue`    | string            | `"IEEE · 2025"` — shown on the rail (**required**)                                            |
| `status`   | string            | `published` / `peer-reviewed` → filled badge; else outline                                    |
| `badge`    | string            | Optional label override for the published badge                                               |
| `authors`  | HTML              | Byline; wrap your name in `<span class="me">…</span>` to bold + tint it                       |
| `tldr`     | string            | **One-line summary — bake your headline metric straight in**                                  |
| `talk`     | bool              | `true` adds an italic “Presented as a conference talk.” note (keep paper + talk as ONE entry) |
| `cite`     | string            | BibTeX/APA — adds a `[cite]` copy-to-clipboard button                                         |
| `image`    | path/URL          | Right-column thumbnail (auto dimmed + tap-to-zoom)                                            |
| `links`    | `[{label, href}]` | Pill links — **MUST come last** in the TOML entry                                             |

**Design rationale (decided in the feedback round):**

- **TL;DR over abstract.** Nobody reads a 250-word abstract on a portfolio;
  one punchy line with the metric baked in is all most visitors need.
- **One entry per paper.** A conference talk for a paper you authored is not a
  separate publication; surface it with `talk = true`, never a second entry.
- **Cite is high-utility, low-noise.** A quiet `[cite]` pill that copies BibTeX
  measurably increases citations; styled identically to `doi`/`pdf`.
- **Dimmed thumbnails.** Diagrams with bright white backgrounds are auto-given
  a subtle border + slight opacity so they blend into the dark theme.

## Using components

Components need no import. Pass non-string values in `{…}`:

```html
{{< post_row page={page} dek={true} />}}
{{< pub_item p={p} />}}
```

| Component  | Parameters                                     | Notes                                |
| ---------- | ---------------------------------------------- | ------------------------------------ |
| `icon`     | `name`, `cls`                                  | registered icon name, optional class |
| `post_row` | `page`, `dek`                                  | `dek` bool, default false            |
| `cv_item`  | `role`, `org`, `date`, `bullets`, `note`, `status` | all optional except `role`       |
| `pub_item` | `p`                                            | publication object from config       |
| `figure`   | `src`, `alt`, `caption`, `wide`                | also usable in Markdown              |
| `video`    | `src`, `poster`, `caption`                     | also usable in Markdown              |

## Client behavior (`static/js/theme.js`)

`theme.js` is a **barrel** loaded as `<script type="module">`. Each concern
is its own ES module under `static/js/modules/` (SRP):

| Module            | Responsibility                                        |
| ----------------- | ----------------------------------------------------- |
| `theme-toggle.js` | light/dark/system cycle, persisted; syncs Giscus     |
| `code-copy.js`    | wrap `<pre>` blocks with a copy button                |
| `toc.js`          | animated TOC indicator + scroll-spy                   |
| `mobile-menu.js`  | burger ↔ close, `.is-menu-open` on `.site`            |
| `search.js`       | lazy fetch + ranked filter over `/search.json`        |
| `publications.js` | cite copy, image lightbox                             |
| `terminal.js`     | types the homepage terminal out (reduced-motion safe) |

Add a behavior = add a module + one import line in `theme.js`.

### Search index

`templates/search.json` is rendered once as `/search.json` (declared in
`feed_filenames`) and fetched the first time the search overlay opens, so the
index is cached instead of inlined into every HTML page. It contains the full
body of each post; `search.js` ranks title matches above tags, dek and body.

## Using it as a theme

The repo is both the theme and its demo site. Zola reads only `templates/`,
`sass/`, `static/` and `theme.toml` from `themes/caret/`, so a site can add
it as a submodule (see the README) without moving anything.

Templates never assume a key exists: every `config.extra` read has a
`default()` or an `{% if %}` guard, and the homepage list reads the section
named by `extra.blog_section` (default `writings`) only if it exists. Keep
that when adding a key, and check that a site with the README's minimal
config and an empty `[extra]` still builds.

See the [Zola theme docs](https://www.getzola.org/documentation/themes/overview/).

## Pagination & homepage

- **Homepage** post list is config-driven: `[extra.homepage]` with `mode` (`featured` → posts flagged `featured = true` first, then latest; or `latest`) and `count`. Flag a post by adding `featured = true` under its
  `[extra]`.
- **Writings archive** paginates when the section sets `paginate_by` in its
  front matter (`content/writings/_index.md`; the demo uses 5). Each page keeps
  the year grouping for its own posts, and a `cd ../page/N` pager links the
  pages. Without `paginate_by` the archive lists every post on one page. Zola
  reads `paginate_by` from the section, so it can't live in `config.toml` next
  to the homepage `count`.

## Roadmap

**Done** (shipped):

- README/DEVELOPMENT split
- publications page (TL;DR, cite, talk-as-note, dimmed thumbs)
- site-wide clickable tags
- logo-stays mobile nav
- modular `theme.js`
- image tap-to-zoom (plain pointer cursor)
- animated typing terminal ·
- tags-page footer alignment fix.

**Short-term**

- Reading-progress bar on `page.html`
- Print stylesheet for the resume
- Series / multi-part posts

**Medium-term**

- Density toggle exposed as a config key
- Full i18n (per-language strings; `[extra.strings]` covers one language)

**Long-term**

- Comments system → enables sort-by (latest / liked / most-commented)
- Submit to the Zola themes gallery; ship a starter-content kit
