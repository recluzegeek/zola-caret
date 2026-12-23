+++
title = "A tour of the configuration"
date = 2026-12-18

[taxonomies]
tags = ["guide", "config"]

[extra]
dek = "Everything caret reads from config.toml, in the order you'll want it: who you are, the homepage, navigation, then the optional extras."
featured = true
+++

caret is configured almost entirely from `config.toml`, so you rarely open a template. Every key on this page is optional: leave one out and caret uses a default or hides the part of the page that needs it.

> [!IMPORTANT]
> In TOML, every plain `[extra]` key has to come **before** the first `[extra.something]` or `[[extra.something]]` table. A plain key written after a sub-table belongs to that sub-table instead, and caret won't find it.

## Who you are

The `[extra.identity]` table names the site's voice in three places: the nav brand, the homepage terminal and the greeting.

```toml
[extra.identity]
logo   = "caret"   # nav brand:        ~/caret
prompt = "you"     # terminal prompt:  you@caret ~ $
host   = "caret"
name   = "caret"   # greeting:         Hey, I'm caret.
```

Without a `name`, the greeting is just "Hey." The resume page uses `name` as its heading too.

## The homepage

The homepage is a role line, a short bio, your social links, a terminal that types itself out, and a list of posts.

```toml
[extra]
eyebrow = "a zola theme"   # the small line above the greeting
bio = '''Newsreader for everything you read, JetBrains Mono
for the machine layer. <a href="writings/">Links</a> work.'''

[extra.homepage]
mode  = "featured"   # "featured" or "latest"
count = 4

[[extra.terminal]]
cmd = "whoami"
out = "a zola theme · serif to read · mono for the machine"
```

- **`bio`** takes HTML. Triple single quotes let you use double quotes and apostrophes without escaping.
- **`[extra.homepage]`** with `mode = "featured"` lists posts that set `featured = true` under their `[extra]` first, then fills up to `count` with the newest. `"latest"` just shows the newest.
- **`[[extra.terminal]]`** entries type out one after another, as many as you add. Visitors who prefer reduced motion see them without the animation.

## Navigation and social links

```toml
[[extra.nav]]
route = "writings"       # a section or page, no leading slash
label = "writings"

[[extra.socials]]
label = "source"
icon  = "github"
href  = "https://github.com/recluzegeek/zola-caret"
```

Nav links highlight the page you're on. Socials appear on the homepage (the resume shows the GitHub and LinkedIn ones), and `icon` is one of the names in `templates/components/icon.html`: `github`, `linkedin`, `reddit`, `mail`, `rss`, `star`, `fork`, `terminal` and others. Adding your own icon is a copy-and-paste job, described in [DEVELOPMENT.md](https://github.com/recluzegeek/zola-caret/blob/main/DEVELOPMENT.md#add-an-icon).

## Light and dark

caret has light, dark and system modes; the toggle in the nav cycles through them and remembers the choice. The theme is applied before the first paint, so there's no flash.

```toml
[extra]
# used when the visitor has no saved choice and no OS preference
default_theme = "dark"
```

## Analytics and comments

Both are off until you add the keys.

```toml
[extra]
goatcounter_code = "yourcode"   # yourcode.goatcounter.com

giscus_repo        = "you/blog-comments"
giscus_repo_id     = "R_xxx"
giscus_category    = "General"
giscus_category_id = "DIC_xxx"
```

GoatCounter counts visits without cookies, so it needs no consent banner. For Giscus, turn on Discussions in the GitHub repository, install the [giscus app](https://giscus.app/) and copy the four values it generates. Comments follow the site's light/dark toggle.

## Everything else

| Key | What it does | Guide |
|---|---|---|
| `accent`, `accent_dark` | The one accent colour | [Make it yours](@/writings/make-it-yours.md) |
| `[extra.strings]` | Every piece of UI text | [Make it yours](@/writings/make-it-yours.md) |
| `custom_css`, `custom_js` | Your own stylesheets and scripts | [Make it yours](@/writings/make-it-yours.md) |
| `resume_data`, `publications_data` | Data files for the two data pages | [Resume and publications](@/writings/resume-and-publications.md) |
| `og_cards`, `og_image`, `favicon` | Social previews and icons | [Social cards and deploying](@/writings/social-cards-and-deploy.md) |
| `katex_url`, `mermaid_url` | Self-hosting maths and diagrams | [Callouts, maths and diagrams](@/writings/callouts-maths-diagrams.md) |
| `blog_section` | The folder that holds posts | [Getting started](@/writings/getting-started.md) |

The demo's own [`config.toml`](https://github.com/recluzegeek/zola-caret/blob/main/config.toml) sets most of these, with a comment on each.
