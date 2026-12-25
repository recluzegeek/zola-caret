+++
title = "Social cards and deploying"
date = 2026-11-12

[taxonomies]
tags = ["guide", "deploy"]

[extra]
dek = "Generated preview images for every post, the icon set, and getting public/ onto GitHub Pages, Netlify, Cloudflare Pages or any static host."
+++

## What a shared link shows

Every page carries the metadata that link previews, feed readers and search engines read: a description, a canonical URL, Open Graph and Twitter card tags, an RSS autodiscovery link, and `BlogPosting` structured data on posts. There's nothing to turn on; it comes from each page's `title`, `dek` and dates.

## Generated social cards

caret can draw a 1200×630 preview image for every post, in the same terminal style as the site: the prompt, `cat` of the post's file, its title, summary, date and tags. Long titles shrink to fit.

{{< figure src="/og/writings/getting-started.png" alt="The social card for the getting-started guide" caption="The card for this demo's getting-started guide." />}}

It takes three steps:

1. Add `og-cards.html` to `feed_filenames`, so Zola writes a page holding every card:

   ```toml
   feed_filenames = ["atom.xml", "search.json", "og-cards.html"]
   ```

2. Turn the cards on as the default preview image:

   ```toml
   [extra]
   og_cards = true
   ```

3. After each build, screenshot the cards into `public/og/` with the script that ships with the theme. It needs Chromium or Chrome; set `CHROME` if it isn't on your `PATH`.

   ```bash
   zola build
   themes/caret/scripts/og-cards.sh public
   ```

Open `public/og-cards.html` in a browser to preview every card at once. To use a hand-made image instead, set `og_image` under a page's `[extra]`, or site-wide in `config.toml`.

## Icons

The theme ships a favicon set with its "prompt" mark: `favicon.svg`, a 32 px `favicon.ico` and a 180 px `apple-touch-icon.png`. Put files with the same names in your site's `static/` folder to replace them, or point `favicon` and `apple_touch_icon` in `config.toml` somewhere else.

## Deploying

`zola build` writes the finished site to `public/`. Set `base_url` in `config.toml` to the address the site will live at; every link is built from it.

### GitHub Pages

This demo deploys with a workflow like this one, saved as `.github/workflows/deploy.yml`. In the repository's settings, set **Pages → Source** to **GitHub Actions**.

{% raw %}
```yaml
name: deploy
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: true          # fetch themes/caret
      - run: >
          docker run --rm --user "$(id -u):$(id -g)"
          -v "$PWD:/app" -w /app ghcr.io/getzola/zola:v0.23.6 build
      - run: themes/caret/scripts/og-cards.sh public
        env:
          CHROME: google-chrome
      - uses: actions/upload-pages-artifact@v3
        with:
          path: public

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```
{% endraw %}

Drop the `og-cards.sh` step if you don't use generated cards.

### Netlify

Add a `netlify.toml` at the root of the site:

```toml
[build]
command     = "zola build"
publish     = "public"
environment = { ZOLA_VERSION = "0.23.6" }

[context.deploy-preview]
command = "zola build --base-url $DEPLOY_PRIME_URL"
```

The `deploy-preview` context builds each preview with its own address; see [previews need their own URL](#previews-need-their-own-url).

If your host's build can't run Chrome or Chromium, generate the cards in a CI job instead, or set `og_image`.

### Cloudflare Pages

Zola is preinstalled in the Pages build image ([Cloudflare's Zola guide](https://developers.cloudflare.com/pages/framework-guides/deploy-a-zola-site/)), so you don't need a pre-build script to install it. Under **Settings › Variables and secrets**, set `ZOLA_VERSION` to `0.23.6` in **both** the Production and the Preview environment: preview builds read only the Preview copy. Set the build output to `public` and the build command to:

```sh
if [ "$CF_PAGES_BRANCH" != main ] && [ -n "$CF_PAGES_URL" ]; then zola build --base-url "$CF_PAGES_URL"; else zola build; fi
```

Production (`main` here; use your production branch) keeps `base_url` from `config.toml`. Every other branch builds with its own `*.pages.dev` address, and an empty `$CF_PAGES_URL` falls back to `config.toml`.

> [!WARNING]
> An older workaround installs Zola with asdf from an `UNSTABLE_PRE_BUILD` variable. On the current build image it fails with "Plugin named zola already added", so delete that variable and use `ZOLA_VERSION`.

### Previews need their own URL

Zola writes every link, the stylesheet, the scripts and the search index URL from `base_url`. A preview deployment built with your production `base_url` loads the live site's CSS and JavaScript, sends every click to production, and its search fails because the browser blocks the cross-site fetch. That's why the Netlify and Cloudflare setups above pass the preview's own address with `--base-url`, and keep `base_url` for production.

### Anywhere else

`public/` is plain files. Copy it to any web server:

```bash
zola build
rsync -avz --delete public/ user@host:/var/www/site/
```
