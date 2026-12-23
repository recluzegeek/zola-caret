+++
title = "Writing posts"
date = 2026-12-15
updated = 2026-12-22

[taxonomies]
tags = ["guide", "writing"]

[extra]
dek = "Front matter, dates and drafts, then the Markdown that caret styles: headings, code, tables, footnotes, quotes and components."
+++

A post is one Markdown file in your posts folder (`content/writings/` by default). This page is itself a sample: it has an `updated` date, a table of contents, code in several languages, a table and footnotes.

## Front matter

Front matter is the TOML block between the `+++` lines at the top of the file.

```toml
+++
title   = "Writing posts"
date    = 2026-12-15
updated = 2026-12-22        # optional: "updated …" beside the date
# draft = true              # skipped by `zola build`

[taxonomies]
tags = ["guide", "writing"]

[extra]
dek      = "One line for lists, search and the social card."
featured = true             # listed first on the homepage
math     = true             # load KaTeX on this page
mermaid  = true             # load Mermaid on this page
og_image = "/cards/custom.png"   # replace this post's social card
+++
```

| Key | Where it shows |
|---|---|
| `title` | Page heading, browser tab, lists, search, social card |
| `date` | Post meta, year groups in the archive, sort order |
| `updated` | "updated …" in the post meta, and `dateModified` for search engines |
| `tags` | Chips under the title and at the end, `/tags` pages, tag feeds |
| `dek` | Under the title, in post lists, search results and the card |
| `featured` | The homepage list, first |

## Dates and drafts

A post's date comes from `date`, or from a `YYYY-MM-DD-` prefix on the file name: `2026-11-02-my-post.md` is published on 2 November 2026 at `/writings/my-post/`. In a section sorted by date, Zola leaves out posts with neither and prints a warning that names them.

Set `draft = true` to keep a post out of `zola build` while you work on it, and run `zola serve --drafts` to preview it.

## Headings and the table of contents

Second- and third-level headings (`##`, `###`) fill the "on this page" list beside the post, and a bar tracks where you are as you scroll. Each heading gets a link icon on hover or keyboard focus, so readers can share a section. On narrow screens the list steps aside and the reading column takes the full width.

### A third-level heading

It's indented under its parent in the table of contents.

## Code

Fenced code blocks get a language label, a copy button and highlighting that follows the light/dark toggle:

```rust
fn main() {
    let theme = "caret";
    println!("Hello from {theme}!");
}
```

```python
def reading_time(words: int, wpm: int = 220) -> int:
    return max(1, round(words / wpm))
```

```bash
zola build && scripts/og-cards.sh public
```

Inline code like `zola serve` sits in a soft box. Long lines scroll inside the block instead of widening the page.

## Tables, quotes and lists

Tables take the full column and keep their header row distinct, like the front-matter table above.

> A blockquote reads as a quiet aside: muted text with an accent rule beside it.

1. Ordered and unordered lists keep the reading rhythm.
2. Nested lists indent:
   - like this
   - and this

## Footnotes

Footnotes use the standard Markdown syntax.[^zola] With `bottom_footnotes = true` under `[markdown]` in `config.toml`, as in this demo, they collect at the end of the post, each with a link back to where it was cited.[^more]

[^zola]: Write `[^label]` where the note belongs and `[^label]: text` anywhere in the post.
[^more]: You can use as many as you like, and the labels can be words.

## Components

Components are small templates you call from Markdown. caret ships four for posts:

| Component | What it adds | Guide |
|---|---|---|
| `figure` | A captioned image, optionally wider than the column | [Figures and video](@/writings/figures-and-video.md) |
| `video` | A self-hosted video with a poster frame | [Figures and video](@/writings/figures-and-video.md) |
| `callout` | A note, tip or warning box that can hold Markdown | [Callouts, maths and diagrams](@/writings/callouts-maths-diagrams.md) |
| `math` | Display maths rendered by KaTeX | [Callouts, maths and diagrams](@/writings/callouts-maths-diagrams.md) |

> [!WARNING]
> Since Zola 0.23 every post is rendered as a template, so text that looks like template syntax, such as two opening braces or a brace and a percent sign, has to sit inside a `raw` block to show up literally. The two demo posts linked above do this for their "Markdown behind it" examples.
