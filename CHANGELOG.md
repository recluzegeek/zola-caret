# Changelog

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
