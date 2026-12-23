+++
title = "Why caret looks the way it does"
date = 2025-12-01

[taxonomies]
tags = ["design"]

[extra]
dek = "Two typefaces with two jobs, one accent colour, and a short list of things the theme deliberately leaves out."
+++

The name is the blinking terminal cursor and the proofreader's insertion mark, the two halves of the theme. These are the decisions behind it, so you know what you're adapting before you change it.

## Two voices

Everything you **read** is set in [Newsreader](https://productiontype.com/font/newsreader), a serif drawn for long reading on screens: titles, body text, summaries, captions. Everything the **machine** says is set in [JetBrains Mono](https://www.jetbrains.com/lp/mono/): the `~/caret` logo, navigation, dates, reading times, labels, code and the homepage terminal.

The split carries meaning. A reader learns quickly that mono text is metadata or something to type, and serif text is the writing itself. It also means the page never needs bold labels or boxes to say "this is a date".

## One accent

The palette is warm greys plus a single accent. The accent marks only what you can act on or where you are: links, the active nav item, tags, the reading-position bar, the terminal prompt. With one colour doing that job, nothing else competes with it, and swapping it, by preset or by hex, retunes the whole site at once.

Text colours are measured, not eyeballed: body text, muted text and the accent all meet WCAG AA contrast (4.5:1) on every background, in both themes. The dark theme gets a lighter accent for the same reason.

## Restraint, on purpose

Some things caret leaves out:

- **No web-font requests to third parties.** The fonts ship with the theme and are preloaded.
- **No framework.** The client side is a handful of small ES modules (theme toggle, search, table of contents, code copy, mobile menu, terminal, publications), about 18 KB before compression.
- **Nothing loaded that a page doesn't use.** KaTeX and Mermaid load only on posts that set `math` or `mermaid`.
- **No tracking by default.** Analytics and comments stay off until you add their keys.
- **No surprises in the build.** Every template guards the config it reads, so a site with an empty `[extra]` still builds.

## Pages most themes don't have

A writer's site is often also a researcher's or an engineer's. That's why caret has a [resume](@/resume.md) and a [publications](@/publications.md) page built from data, with BibTeX support, a TL;DR per paper and a cite button, next to the usual archive and tags.

## Where it came from

caret owes its restraint to Zola's [Apollo](https://www.getzola.org/themes/apollo/), its keyboard search and archive to Astro's [AstroPaper](https://github.com/satnaing/astro-paper), and its sense of space to [thedataquarry.com](https://thedataquarry.com/).
