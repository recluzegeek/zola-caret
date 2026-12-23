+++
title = "Callouts, maths and diagrams"
date = 2026-12-21

[taxonomies]
tags = ["caret", "demo"]

[extra]
dek = "GitHub-style callouts, KaTeX maths and Mermaid diagrams, loaded only where a post asks for them."
math = true
mermaid = true
+++

Three opt-in extras. Pages without `math` or `mermaid` in their front matter load no extra CSS or JavaScript.

## Callouts

> [!NOTE]
> Zola needs a post's date in its front matter or in a `YYYY-MM-DD-` filename prefix.

> [!TIP]
> Run `zola serve --drafts` to preview unpublished posts.

> [!IMPORTANT]
> Callouts need `github_alerts = true` under `[markdown]` in `config.toml`.

> [!WARNING]
> Zola 0.23 removed shortcodes; use components.

> [!CAUTION]
> Force-pushing `main` rewrites history for everyone who pulled it.

The `callout` component renders the same box:

{% <callout type="tip"> %}
Components can hold **Markdown**, lists and `code`.
{% </callout> %}

## Maths

Inline maths is inline code in dollars, like `$e^{i\pi} + 1 = 0$` or `$x_i^2$`. Display maths uses the `math` component:

{% <math> %}
\int_0^1 x^2 \, dx = \frac{1}{3} \qquad \nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}
{% </math> %}

## Diagrams

A `mermaid` code fence becomes a diagram, drawn in the site's own palette. It follows the accent and redraws when you flip light/dark. Every example below describes this theme and how it ships.

### A C4 container view

People, the system boundary and what lives inside it, in the style of C4 and LikeC4. Shapes do the work colour usually does: stadiums are people, cylinders are data, dashed boxes are someone else's system.

```mermaid
flowchart TB
  reader(["<b>Reader</b><br><small>[Person]</small><br>reads posts on any device"])
  author(["<b>Author</b><br><small>[Person]</small><br>writes Markdown, pushes"])

  subgraph site["<b>caret site</b><br><small>[Software System]</small>"]
    direction TB
    pages["<b>Static pages</b><br><small>[Container: HTML + CSS]</small><br>rendered by Zola at build time"]
    js["<b>Client scripts</b><br><small>[Container: ES modules]</small><br>theme, search, TOC, copy"]
    index[("<b>search.json</b><br><small>[Container: JSON index]</small><br>titles, tags, body text")]
    cards[("<b>og/*.png</b><br><small>[Container: images]</small><br>one social card per post")]
  end

  repo[("<b>Git repository</b><br><small>[Software System]</small><br>content/ + config.toml")]
  cdn["<b>jsDelivr</b><br><small>[External System]</small><br>KaTeX, Mermaid on demand"]
  stats["<b>GoatCounter</b><br><small>[External System]</small><br>cookie-free page views"]

  author -- "git push" --> repo
  repo -- "zola build" --> pages
  reader -- "HTTPS" --> pages
  pages -- "loads" --> js
  js -- "fetches once, caches" --> index
  pages -. "og:image" .-> cards
  js -. "only on opt-in pages" .-> cdn
  pages -. "count.js" .-> stats

  classDef ext stroke-dasharray: 5 4
  class cdn,stats ext
```

### Deploy topology

Mermaid's `architecture-beta` diagram places services inside groups and routes the edges between their sides.

```mermaid
architecture-beta
  group gh(cloud)[GitHub]
  service repo(database)[Repository] in gh
  service ci(server)[Actions runner] in gh
  service pages(internet)[Pages edge] in gh

  group client(internet)[Reader device]
  service browser(server)[Browser] in client
  service cache(disk)[HTTP cache] in client

  service cdn(cloud)[jsDelivr]

  repo:R --> L:ci
  ci:R --> L:pages
  pages:B --> T:browser
  browser:R --> L:cache
  cdn:B --> T:cache
```

### The CI flow

Every pull request builds the site. Only `main` publishes it.

```mermaid
flowchart TB
  push([push or PR]) --> build[zola build]
  build --> cards[og-cards.sh<br><small>headless Chrome</small>]
  cards --> check{ref is main?}
  check -- no --> artefact[/upload artefact/]
  artefact --> review([review the PR])
  check -- yes --> deploy[deploy to Pages]
  deploy --> live([live site])
  build -. fails .-> red[[red check on the PR]]

  classDef done stroke-width:2px
  class live,review done
```

### What happens when you press ⌘K

The search index downloads on first use, then answers every later keystroke from memory.

```mermaid
sequenceDiagram
  autonumber
  actor R as Reader
  participant O as Search overlay
  participant S as search.js
  participant N as search.json

  R->>O: presses ⌘K or Ctrl+K
  O->>S: open()
  alt first search on this page
    S->>N: fetch (same origin)
    N-->>S: index of every page
    Note over S: kept for the session
  else already loaded
    Note over S: cached index
  end
  loop each keystroke
    R->>O: types a query
    O->>S: rank(query)
    S-->>O: titles, then tags, then body matches
  end
  R->>O: Enter
  O-->>R: opens the top result
```

### How a stack of PRs lands

Each feature branch stacks on the one before it. A squash merge turns each into a single commit on `main`.

```mermaid
gitGraph
  commit id: "v1.2.0" tag: "v1.2.0"
  branch contrast
  commit id: "AA tokens"
  branch post-end
  commit id: "post footer"
  branch anchors
  commit id: "heading links"
  checkout main
  commit id: "squash: contrast"
  commit id: "squash: post-end"
  commit id: "squash: anchors"
  commit id: "v1.3.0" tag: "v1.3.0"
```

## The Markdown behind it

A complete post using all three. Callouts also need `github_alerts = true` under `[markdown]` in `config.toml`.

{% raw %}
````markdown
+++
title = "My post"
date  = 2026-12-21

[extra]
math    = true   # loads KaTeX on this page only
mermaid = true   # loads Mermaid on this page only
+++

> [!TIP]
> Run `zola serve --drafts` to preview unpublished posts.

{% <callout type="tip"> %}
Components can hold **Markdown**.
{% </callout> %}

Inline `$x_i^2$`, and display:

{% <math> %}
\int_0^1 x^2 \, dx = \frac{1}{3}
{% </math> %}

```mermaid
flowchart TB
  reader(["<b>Reader</b><br><small>[Person]</small>"])
  subgraph site["<b>caret site</b><br><small>[System]</small>"]
    pages["<b>Static pages</b><br><small>[HTML + CSS]</small>"]
    index[("<b>search.json</b><br><small>[JSON index]</small>")]
  end
  cdn["<b>jsDelivr</b><br><small>[External]</small>"]

  reader -- "HTTPS" --> pages
  pages -- "fetches once" --> index
  pages -. "opt-in pages only" .-> cdn

  classDef ext stroke-dasharray: 5 4
  class cdn ext
```
````
{% endraw %}
