+++
title = "Make it yours"
date = 2026-12-10

[taxonomies]
tags = ["guide", "customise"]

[extra]
dek = "Change the accent, rewrite or translate any UI text, and add your own CSS and JavaScript, all without editing the theme."
+++

Everything on this page goes in your site's `config.toml` or your site's own folders. The files in `themes/caret` stay untouched, so `git submodule update` never conflicts with your changes.

## The accent colour

caret uses one accent colour for links, the active nav item, tags and the terminal prompt. Pick a preset:

```toml
[extra]
accent = "indigo"   # teal (default) · indigo · rust · plum
```

| Preset | Light | Dark |
|---|---|---|
| `teal` | `#137a63` | `#1fa383` |
| `indigo` | `#4b55c3` | `#8e97f2` |
| `rust` | `#ad4f2a` | `#e58f63` |
| `plum` | `#87407a` | `#d38bc4` |

Each preset pairs a light-mode colour with a lighter dark-mode one, and both meet WCAG AA contrast as text and behind text. Or use any hex, with an optional dark-mode value:

```toml
[extra]
accent      = "#b0502a"
accent_dark = "#e58f63"   # defaults to the same hex
```

The browser's theme colour (`theme_color`), the softer accent tints, the social cards and the Mermaid diagrams all follow the accent.

## Rewrite or translate the UI text

Every label caret prints, from "min read" to the 404 page, can be replaced under `[extra.strings]`. Leave a key out to keep the default.

```toml
[extra.strings]
greeting      = "Hola, soy"
min_read      = "min de lectura"
on_this_page  = "en esta página"
newer         = "<- más reciente"
older         = "más antiguo ->"
search_posts  = "buscar…"
```

The full list of 48 keys, including the ones the scripts print (such as "copied"), is in [DEVELOPMENT.md](https://github.com/recluzegeek/zola-caret/blob/main/DEVELOPMENT.md#change-the-ui-text). Set `default_language` in `config.toml` too, so the page's `lang` attribute matches.

## Your own CSS and JavaScript

List files from your site's `static/` folder:

```toml
[extra]
custom_css = ["css/site.css"]   # loaded after the theme's stylesheet
custom_js  = ["js/site.js"]     # deferred, at the end of the page
```

caret's colours are CSS custom properties, so a few lines in `static/css/site.css` can retune the palette:

```css
.site {
  --bg: #fdfcf9;          /* page background, light mode */
}
:root[data-theme="dark"] .site {
  --bg: #0c0c0b;          /* page background, dark mode */
}
```

The tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--border`, `--accent` and the rest) are listed with comments in [`sass/partials/tokens.scss`](https://github.com/recluzegeek/zola-caret/blob/main/sass/partials/tokens.scss). If you change text colours, keep them at 4.5:1 against the background.

## Override a template

Zola looks in your site's `templates/` before the theme's. To change one part of a page, copy that file from `themes/caret/templates/` to the same path in your site and edit the copy. Small, focused files make this easy: `components/post_row.html` is one post in a list, `components/icon.html` is the icon set, `partials/head-meta.html` is the `<head>` metadata.

Templates that extend `base.html` can also fill its `head` and `body_end` blocks, for a script or a meta tag on one kind of page.

> [!CAUTION]
> A copied template no longer receives the theme's fixes for that file. Copy as little as possible, and check the changelog when you update.

## Fonts

caret self-hosts Newsreader and JetBrains Mono, so pages make no font requests to third parties. To change them, put your `.woff2` files in `static/fonts/`, declare them with `@font-face` in your custom CSS, and point the two tokens at them:

```css
:root {
  --serif: 'Your Serif', Georgia, serif;
  --mono:  'Your Mono', ui-monospace, monospace;
}
```
