+++
title = "Getting started with caret"
date = 2026-12-22

[taxonomies]
tags = ["guide", "setup"]

[extra]
dek = "From an empty folder to a running site in three steps: add the theme, write a short config, publish a post."
featured = true
+++

caret is a theme for [Zola](https://www.getzola.org/), a static site generator that ships as one binary. You write Markdown; Zola renders it through caret's templates into plain HTML, CSS and a little JavaScript in `public/`, ready for any static host.

## What you need

- **Zola 0.23.6 or newer.** caret uses Tera v2 components, which older Zola versions don't have. Run `zola --version` to check, and see the [install guide](https://www.getzola.org/documentation/getting-started/installation/) if you need it.
- **Git**, to add the theme and keep it updated.

## 1. Add the theme

Start a site and add caret as a Git submodule under `themes/caret`:

```bash
zola init my-site && cd my-site
git submodule add https://github.com/recluzegeek/zola-caret.git themes/caret
```

`zola init` asks a few questions; the answers only fill in `config.toml`, which you replace in the next step.

> [!TIP]
> Want the whole demo, with every page and post, as your starting point instead? Clone the repository as your site: `git clone https://github.com/recluzegeek/zola-caret.git my-site`. Then edit `config.toml` and `content/` in place.

## 2. Write a minimal config

Replace `config.toml` with this. Every `[extra]` key is optional; caret falls back to sensible defaults or hides the block that needs it.

```toml
base_url = "https://example.com"
title    = "My site"
theme    = "caret"
compile_sass   = true
generate_feeds = true
feed_filenames = ["atom.xml", "search.json"]
taxonomies     = [{ name = "tags", feed = true }]

[markdown.highlighting]
light_theme = "github-light"
dark_theme  = "github-dark"

[extra]
blog_section = "writings"
```

What each part does:

| Line | Why caret needs it |
|---|---|
| `theme = "caret"` | Renders the site with the templates in `themes/caret`. |
| `compile_sass = true` | Builds the theme's stylesheet. |
| `feed_filenames` | `atom.xml` is your RSS feed; `search.json` is the index behind the search overlay. |
| `taxonomies` | Turns on tags, the `/tags` page and a feed per tag. |
| `light_theme` / `dark_theme` | A pair of code themes, so code blocks follow the light/dark toggle. |
| `blog_section` | The folder under `content/` that holds your posts. |

## 3. Publish a post

Create the section that holds your posts, `content/writings/_index.md`:

```toml
+++
title   = "writings"
sort_by = "date"
+++
```

Then add a post next to it, `content/writings/hello.md`:

```toml
+++
title = "Hello, caret"
date  = 2026-12-22

[taxonomies]
tags = ["notes"]

[extra]
dek = "A one-line summary shown in lists, search and the social card."
+++

The first paragraph of my first post.
```

Run the development server and open <http://127.0.0.1:1111>:

```bash
zola serve
```

The homepage lists your post, the archive groups it under its year, the tag gets a page, and search can find it. Edits reload the browser as you save.

## Updating the theme

caret follows semantic versioning and records every change in its [changelog](https://github.com/recluzegeek/zola-caret/blob/main/CHANGELOG.md). To pull the latest version into your site:

```bash
git submodule update --remote themes/caret
```

## Where to next

- [A tour of the configuration](@/writings/configuration-tour.md): identity, homepage, navigation, analytics and comments.
- [Writing posts](@/writings/writing-posts.md): front matter, code, tables, footnotes and components.
- [Make it yours](@/writings/make-it-yours.md): accent colours, UI text, your own CSS and JS.
- [Resume and publications](@/writings/resume-and-publications.md): two data-driven pages most themes don't have.
- [Social cards and deploying](@/writings/social-cards-and-deploy.md): preview images and putting the site online.
