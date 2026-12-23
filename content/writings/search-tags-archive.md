+++
title = "Search, tags and the archive"
date = 2026-11-20

[taxonomies]
tags = ["guide", "navigation"]

[extra]
dek = "Three ways readers find their way around: a keyboard-first search across full text, tags, and a year-grouped archive."
+++

## Search

Press **⌘K** (Ctrl K on Windows and Linux) or the search button in the nav. Type to filter; **↑** and **↓** move through the results, **Enter** opens one and **Esc** closes the overlay.

```text
ctrl k  →  type  →  ↑ ↓  →  enter
```

Results rank title matches first, then tags, then the summary, then the body text, so a word that only appears deep inside a post still finds it.

### How it works

The index is a small JSON file, `/search.json`, that Zola writes at build time from a template in the theme. The browser fetches it the first time someone opens search and keeps it for the rest of the visit, so pages stay light and later searches are instant. It needs two lines in `config.toml`:

```toml
generate_feeds = true
feed_filenames = ["atom.xml", "search.json"]
```

There's no search service to run and no account to create.

## Tags

Tags come from a post's front matter:

```toml
[taxonomies]
tags = ["guide", "navigation"]
```

caret then gives you:

- **[/tags](../../tags/)**, every tag with its post count;
- a page per tag, such as [/tags/guide](../../tags/guide/), with a `cd ../tags` link back;
- a row of tag chips at the top of the archive and on each tag page, to jump between them;
- the post's tags under its title and again at its end;
- an RSS feed per tag, with `feed = true` in the taxonomy (as in the getting-started config).

## The archive

The archive lists every post grouped under its year, newest first. This demo spans two years, so you can see the grouping on [the writings page](@/writings/_index.md).

Long archives paginate. Set `paginate_by` in the section's front matter:

```toml
# content/writings/_index.md
+++
title       = "writings"
sort_by     = "date"
paginate_by = 5
+++
```

Each page keeps the year headings for its own posts, and a one-line `cd ../page/2` pager joins the pages. With `exclude_paginated_pages_in_sitemap = "all"` in `config.toml`, as in this demo, only the first page goes into the sitemap. Without `paginate_by`, everything stays on one page.

## Between posts

Each post ends with its tags, links to the newer and the older post, and a "^ back to top" link that works without JavaScript. The first and last post simply show one direction.
