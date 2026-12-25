# Changelog

## v1.3.0 - 2026-12-25

Requires **Zola 0.23.6** or newer, as before. Every new key is optional, so a v1.2 site upgrades without config changes. Sites that override the `footer_right` block move it to `footer_slot`.

### Added

- Post endings: tags, newer/older links and back to top under each post, and an `updated` date beside the publish date ([#11](https://github.com/recluzegeek/zola-caret/issues/11), [#56](https://github.com/recluzegeek/zola-caret/issues/56))
- Heading anchor links, shown as a link icon on hover and keyboard focus, with `insert_anchor_links = "right"` ([#16](https://github.com/recluzegeek/zola-caret/issues/16))
- Archive pagination with a `cd`-style pager when the section sets `paginate_by` ([#17](https://github.com/recluzegeek/zola-caret/issues/17))
- Callouts (GitHub-style alerts and a `callout` component), and opt-in KaTeX maths and Mermaid diagrams drawn in the site palette, with `math = true` / `mermaid = true` ([#18](https://github.com/recluzegeek/zola-caret/issues/18))
- `accent` presets (teal, indigo, rust, plum) or any hex with `accent_dark`; `custom_css` / `custom_js` hooks and a `body_end` block; every UI string in `[extra.strings]` ([#20](https://github.com/recluzegeek/zola-caret/issues/20))
- Publications from BibTeX or a TOML/JSON/YAML file (`publications_data`), and the resume from a data file (`resume_data`); every BibTeX entry gets a cite button ([#25](https://github.com/recluzegeek/zola-caret/issues/25))
- Tag chip bar on every tag page, with the current tag active ([#22](https://github.com/recluzegeek/zola-caret/issues/22))
- The demo is now caret's manual: eight guide posts, a sample resume and labelled sample publications ([#52](https://github.com/recluzegeek/zola-caret/issues/52))

### Changed

- Muted, faint and dark-mode accent text meet WCAG AA in both themes ([#15](https://github.com/recluzegeek/zola-caret/issues/15))
- Code blocks show their language and follow the light/dark toggle with a `light_theme` / `dark_theme` pair ([#21](https://github.com/recluzegeek/zola-caret/issues/21))
- One footer ("built with caret · rss") with a `footer_slot` block in place of per-page `footer_right` overrides; `{page} · {site}` titles; `$ cd ../writings`-style back links ([#23](https://github.com/recluzegeek/zola-caret/issues/23))
- Newer/older and back to top read `<- newer`, `older ->` and `^ back to top` by default; the `newer`, `older` and `back_to_top` strings override them ([#56](https://github.com/recluzegeek/zola-caret/issues/56))
- The table of contents no longer draws a rail down the full height of the post ([#60](https://github.com/recluzegeek/zola-caret/issues/60))
- README rewritten for onboarding, with a feature showcase ready for the Zola themes gallery; `theme.toml` gains gallery `tags` ([#53](https://github.com/recluzegeek/zola-caret/issues/53), [#58](https://github.com/recluzegeek/zola-caret/issues/58))

### Fixed

- Posts without a date render without one instead of failing the build ([#4](https://github.com/recluzegeek/zola-caret/issues/4))
- The cite button says "copied" only when the clipboard write succeeds, and shows the BibTeX to copy by hand when it fails ([#22](https://github.com/recluzegeek/zola-caret/issues/22))

## v1.2.0 - 2026-12-22

Requires **Zola 0.23.6** or newer. Sites on 0.22 need to upgrade Zola, and posts that call `{{ figure(…) }}` or `{{ video(…) }}` switch to `{{< figure … />}}` / `{{< video … />}}`.

### Breaking

- Migrate to Zola 0.23 and Tera v2: macros and shortcodes become components in `templates/components/` ([#6](https://github.com/recluzegeek/zola-caret/issues/6))

### Added

- Install as a theme from `themes/caret` with an empty `[extra]`; new `extra.blog_section` and `extra.identity.host` keys ([#7](https://github.com/recluzegeek/zola-caret/issues/7))
- Canonical link, Open Graph and Twitter cards, feed autodiscovery and favicon keys ([#10](https://github.com/recluzegeek/zola-caret/issues/10))
- MIT `LICENSE`, `screenshot.png`, and a demo on GitHub Pages built by CI on every pull request ([#8](https://github.com/recluzegeek/zola-caret/issues/8))
- Generated terminal-style social cards per page (`extra.og_cards`, `scripts/og-cards.sh`) and a default icon set: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` ([#38](https://github.com/recluzegeek/zola-caret/issues/38))

### Changed

- Search index moves to a cached `/search.json`, indexes full post content and ranks title hits first ([#12](https://github.com/recluzegeek/zola-caret/issues/12))
- Theme resolves before first paint and follows the OS colour scheme ([#9](https://github.com/recluzegeek/zola-caret/issues/9))
- Self-hosted fonts are preloaded; the unused Google Fonts link is gone ([#19](https://github.com/recluzegeek/zola-caret/issues/19))
- README and DEVELOPMENT.md match the current build ([#24](https://github.com/recluzegeek/zola-caret/issues/24))

### Fixed

- Search escapes the query and post titles when rendering results ([#13](https://github.com/recluzegeek/zola-caret/issues/13))
- Search overlay and mobile menu are keyboard and screen-reader accessible; skip link and `aria-current` added ([#14](https://github.com/recluzegeek/zola-caret/issues/14))

## v1.1.0 - 2026-06-08

- Split monolithic theme.js into modular files under modules/ using theme.js as a barrel export
- Update mobile menu overlay to fill space below the logo and burger nav bar
- Add tap-to-zoom image lightbox & enhanced publications page
- Slim down README, added DEVELOPMENT.md
- Made post rows fully clickable while keeping tag chips independently active
- Add hooks for terminal animation and implement featured/latest post logic

## v1.0.1 - 2026-06-04

### Fixed - Closes [#1](https://github.com/recluzegeek/zola-caret/issues/1)

- **Code Snippets:** Resolved layout overflow on long code snippets (e.g., shell commands) by defining max-width and forcing horizontal scrollbars (`overflow-x: auto`).
- **Responsive Layouts:** Fixed breaking container widths and text/image overflows on pages missing a Table of Contents (TOC).
- **Footer:** Corrected mobile responsiveness issues and alignment on the homepage.
- **Search UI:**
  - Fixed misplaced and overflowing search icon.
  - Resolved missing close icon on inner pages (Publications, Resume).
- **Mobile Navigation:** Fixed an issue where opening the hamburger menu on the writings page introduced unnecessary page-height scrollbars.

### Added

- **Search Accessibility:** Added keyboard navigation support (`Up` / `Down` arrow keys) to easily select and browse search results.

## v1.0.0 - 2026-06-04

### Added

- v1 released.
- Complete Zola theme structure with standard templates.
- Custom CSS styling for the Caret theme layout.
- Mobile-responsive navigation menu.
