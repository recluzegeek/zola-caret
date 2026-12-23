+++
title = "Resume and publications"
date = 2026-11-28

[taxonomies]
tags = ["guide", "data"]

[extra]
dek = "Two pages built from data instead of prose: a resume, and a publications list that reads straight from your BibTeX."
+++

Most blog themes stop at posts. caret adds two pages for people with a career or a research record to show: a [resume](@/resume.md) and a list of [publications and talks](@/publications.md). Both read structured data, so you update a file and the layout follows.

## Turn the pages on

Each page is a one-line content file that picks its template:

```toml
# content/resume.md
+++
title    = "resume"
template = "resume.html"
+++
```

```toml
# content/publications.md
+++
title    = "publications & talks"
template = "publications.html"

[extra]
tagline = "Peer-reviewed work and conference talks."
+++
```

Then add them to the nav with `[[extra.nav]]` entries whose `route` is `resume` and `publications`.

## The resume

The data can live in `config.toml` under `[extra]`, or in its own file, which keeps the config short:

```toml
# config.toml
[extra]
resume_data = "data/resume.toml"
```

```toml
# data/resume.toml
role  = "Research engineer · computer vision"
email = "you@example.com"
resume_pdf = "/resume.pdf"          # optional download link
tools = ["Python", "PyTorch", "Neovim"]

[[experience]]
role    = "Research engineer"
org     = "Example Labs"
date    = "2024 — present"
bullets = ["Shipped a thing.", "Measured it."]

[[education]]
role = "MSc Computer Science"
org  = "Example University"
date = "2023"
note = "Thesis on something specific."

[[skills]]
label = "engineering"
items = ["Python and TypeScript", "Distributed training"]
```

The page heading is your `[extra.identity]` name. The GitHub and LinkedIn links from `[[extra.socials]]` and the email sit under it, and your publications appear as compact rows at the end. The [demo resume](@/resume.md) uses every field, with caret's own releases as its experience.

## Publications from BibTeX

Point `publications_data` at a `.bib` file and caret reads it directly. Put your surname in `publications_me` to highlight it in every author list:

```toml
[extra]
publications_data = "data/publications.bib"
publications_me   = "Hartley"
```

Standard BibTeX fields work as they are: `title`, `author` (shown as initials), `year`, `booktitle` or `journal`, `doi` and `url`. A few optional fields add caret's extras:

```bibtex
@inproceedings{hartley2025depthfuse,
  title     = {DepthFuse: Multi-Scale Depth-Aware Feature Fusion},
  author    = {Hartley, James and Nkomo, Priya},
  booktitle = {CVPR},
  year      = {2025},
  venue     = {IEEE CVPR · 2025},
  status    = {published},
  tldr      = {One line with the headline result in it.},
  talk      = {true},
  pdf       = {https://example.com/paper.pdf},
  slides    = {https://example.com/slides.pdf},
  code      = {https://github.com/you/repo},
  image     = {/publications/depthfuse.png}
}
```

| Field | What it adds |
|---|---|
| `venue` | The label on the left rail; otherwise `booktitle · year` |
| `status` | A badge: filled for `published` or `peer-reviewed`, outlined for anything else, such as `in review` |
| `badge` | Replaces the filled badge's text, such as `best paper` |
| `tldr` | A one-line summary; falls back to `abstract` |
| `talk` | A "Presented as a conference talk." note, so a paper and its talk stay one entry |
| `pdf`, `slides`, `code`, `doi`, `url` | Pill links |
| `image` | A thumbnail, dimmed to sit well in dark mode, tap to zoom |

Every entry gets a **cite** button that copies the entry back as clean BibTeX, without caret's display-only fields. If the clipboard is blocked, the BibTeX appears selected so the reader can copy it by hand.

Prefer TOML, JSON or YAML? Use a file with a `[[publications]]` list instead of `.bib`; the fields and their meanings are in [DEVELOPMENT.md](https://github.com/recluzegeek/zola-caret/blob/main/DEVELOPMENT.md#publications-page-fields).
