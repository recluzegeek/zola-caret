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

A `mermaid` code fence becomes a diagram:

```mermaid
graph LR
  A[Markdown] --> B[zola build]
  B --> C[public/]
  C --> D[scripts/og-cards.sh]
  D --> E[deploy]
```

## The Markdown behind it

{% raw %}
````markdown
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
graph LR
  A --> B
```
````
{% endraw %}
