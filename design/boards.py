import os, html
D = os.path.dirname(os.path.abspath(__file__))
O = os.path.join(D, 'out')
FONTS = '/home/msi/git-pg/zola-caret/static/fonts'
CSS = f"""
@font-face{{font-family:N;font-weight:600;src:url(file://{FONTS}/newsreader-v26-latin-600.woff2)}}
@font-face{{font-family:J;font-weight:400;src:url(file://{FONTS}/jetbrains-mono-v24-latin-regular.woff2)}}
@font-face{{font-family:J;font-weight:500;src:url(file://{FONTS}/jetbrains-mono-v24-latin-500.woff2)}}
body{{margin:0;background:#e9e6dd}}
.board{{width:1500px;padding:36px 44px 44px;box-sizing:border-box;background:#f4f2ec;font-family:J,monospace;color:#1c1b19}}
h1{{font:600 34px N,serif;margin:0 0 4px}} .sub{{font-size:14px;color:#6f6b63;margin-bottom:26px;line-height:1.5}}
.row{{display:grid;gap:18px;align-items:start;margin-bottom:22px}}
.cell{{background:#fff;border:1px solid #dbd7cb;border-radius:12px;padding:12px;}}
.cell img{{display:block;max-width:100%;border-radius:6px}}
.cap{{font-size:13px;margin:0 0 8px;font-weight:500}} .cap small{{display:block;font-weight:400;color:#6f6b63;margin-top:3px;line-height:1.4}}
.tag{{display:inline-block;background:#137a63;color:#fff;border-radius:6px;padding:1px 7px;margin-right:6px;font-size:12px}}
.rec{{border:2px solid #137a63}}
table{{border-collapse:collapse;font-size:13px;width:100%}} td,th{{text-align:left;padding:7px 10px;border-bottom:1px solid #e9e6dd}}
"""
def img(f, w=None):
    return f'<img src="file://{O}/{f}"' + (f' style="width:{w}px"' if w else '') + '>'
def cell(cap, body, small='', rec=False):
    return f'<div class="cell{" rec" if rec else ""}"><p class="cap">{cap}<small>{small}</small></p>{body}</div>'
def row(cols, *cells):
    return f'<div class="row" style="grid-template-columns:{cols}">' + ''.join(cells) + '</div>'
def board(name, title, sub, body):
    with open(os.path.join(D, f'board-{name}.html'), 'w') as f:
        f.write(f'<!doctype html><meta charset=utf-8><style>{CSS}</style><div class="board" id="b"><h1>{title}</h1><div class="sub">{sub}</div>{body}</div>')

# back arrows
arrows = [('1-current', '← writings', 'U+2190 in JetBrains Mono. What ships today.'),
          ('2-chevron', '‹ writings', 'Single guillemet: quieter, reads as "back" in breadcrumbs.'),
          ('3-long', '⟵ writings', 'U+27F5 long arrow. Not in JetBrains Mono, so it falls back to another font.'),
          ('4-ligature', '&lt;- writings', 'ASCII "&lt;-" that JetBrains Mono turns into an arrow ligature. Copies as plain text.'),
          ('5-cd', '$ cd ../writings', 'Terminal voice, like the OG cards. Longer.'),
          ('6-path', '~/writings', 'Path breadcrumb echoing the ~/msi logo. No arrow at all.'),
          ('7-icon', 'svg arrow + writings', 'The icon set\'s arrow, mirrored. Crisp, matches the nav icons.')]
body = ''
for k, g, note in arrows:
    body += row('260px 1fr 1fr 1fr', f'<div><p class="cap">{k.split("-",1)[0]} · {html.escape(g) if "&" not in g else g}<small>{note}</small></p></div>',
                cell('crumb · light', img(f'arrow-{k}-light-crumb.png', 330)), cell('crumb · dark', img(f'arrow-{k}-dark-crumb.png', 330)), cell('post footer · light', img(f'arrow-{k}-light-foot.png', 330)))
board('arrows', 'Back-arrow glyph', 'Same glyph is used in the post crumb, the post footer and the 404 "back home" link. Rendered at 2× in the real page.', body)

# 11
body = row('1fr 1fr', cell('Updated date in the meta line · light', img('11-meta-light.png')), cell('· dark', img('11-meta-dark.png')))
body += row('1fr 1fr 1fr', cell('A · two cards', img('11-A-light.png'), 'Bordered cards, serif titles. Most clickable.'),
            cell('B · terminal', img('11-B-light.png'), '<code>cd ../slug</code> lines with a # comment.'),
            cell('C · quiet row', img('11-C-light.png'), 'No boxes; labels in mono, titles in serif.'))
body += row('1fr 1fr 1fr', cell('A · dark', img('11-A-dark.png')), cell('', '<p class="cap"><small>All variants share: tags repeated under the article, a divider, and "↑ back to top" (a plain #top link, no JS). Prev/next hide on the first/last post.</small></p>'), cell('C · dark', img('11-C-dark.png')))
board('11', '#11 · End of post: prev/next, tags, back to top, updated date', 'Mocked on /writings/frequency-cues/ (it has both a newer and an older post).', body)

# 16
body = row('1fr 1fr', cell('A · # hanging in the left margin', img('16-A.png'), 'GitHub-docs style. Heading text never shifts.'), cell('B · # after the heading, accent', img('16-B.png'), 'Visible on hover/focus only.'))
body += row('1fr 1fr', cell('C · ¶ after the heading, muted', img('16-C.png'), 'Pilcrow, classic print feel.'), cell('D · link icon after the heading', img('16-D.png'), 'Matches the svg icon set.'))
board('16', '#16 · Heading anchor links', 'Shown in the hover state on the first h2 of a post. All are real &lt;a&gt; links, so they work without JS and are reachable by Tab.', body)

# 17
body = row('1fr', cell('A · newer / page x of y / older', img('17-A.png', 900), 'Mono row under a divider; first/last page show the missing side dimmed.')) + row('1fr', cell('B · numbered pills', img('17-B.png', 900), 'Current page filled with the accent.')) + row('1fr', cell('C · terminal paths', img('17-C.png', 900), 'cd-style links, like the OG cards and variant 5 of the back arrow.'))
board('17', '#17 · Archive pagination', 'Bottom of /writings/ (the demo only has one page; the control is mocked under the last row).', body)

# 18
body = row('1fr 1fr', cell('A · left bar, tinted · light', img('18-A-light.png'), '"// note" label in mono, like the rest of the machine layer.'), cell('A · dark', img('18-A-dark.png')))
body += row('1fr 1fr', cell('B · outlined card · light', img('18-B-light.png'), 'Calmer; colour only on the border and label.'), cell('', '<p class="cap"><small>Four types: note (theme accent), tip, warning, danger. Authors write GitHub-style <code>&gt; [!NOTE]</code> or a <code>{{&lt; callout type="tip" &gt;}}</code> component. KaTeX/Mermaid render with their own default look, loaded only on pages that opt in.</small></p>'))
board('18', '#18 · Callouts', 'Inserted above the first heading of a post.', body)

# 21
body = row('1fr 1fr 1fr', cell('Before · light mode', img('21-before-light.png'), 'Label always "code"; code stays dark in light mode.'),
           cell('After · light mode', img('21-after-light.png'), 'Language from giallo\'s data-lang; github-light theme.'),
           cell('After · dark mode', img('21-after-dark.png'), 'github-dark, same label.'))
board('21', '#21 · Code blocks', 'Real giallo output from two builds (github-light / github-dark).', body)

# 22
body = row('1fr 1fr', cell('Tag page · before', img('22-tag-before.png'), 'No chip bar; the context of the archive is lost.'), cell('Tag page · after', img('22-tag-after.png'), 'Same chip bar as /writings, current tag active.'))
body += row('1fr 1fr', cell('cite · copied', img('22-cite-ok.png'), 'Only after clipboard.writeText resolves.'), cell('cite · failed', img('22-cite-fail.png'), 'When the clipboard is unavailable or the write rejects; the BibTeX is selected instead.'))
board('22', '#22 · Tag chip bar and cite feedback', '/tags/linux/ and /publications/.', body)

# 23
body = ''
for k, lbl in [('home', 'home'), ('writings', '/writings'), ('post', 'a post')]:
    body += row('1fr 1fr', cell(f'{lbl} · before', img(f'23-{k}-before.png')), cell(f'{lbl} · after', img(f'23-{k}-after.png')))
body += '<div class="cell"><p class="cap">Page titles · one pattern: {page} · {site}</p><table><tr><th>page</th><th>today</th><th>proposed</th></tr><tr><td>home</td><td>msidev.pk</td><td>msidev.pk</td></tr><tr><td>post</td><td>Supabase row-level… · msidev.pk</td><td>same</td></tr><tr><td>resume</td><td>Salman · resume</td><td>resume · msidev.pk</td></tr><tr><td>tag</td><td>#linux · msidev.pk</td><td>same</td></tr></table><p class="cap" style="margin-top:12px"><small>Theme name: "caret" everywhere (theme.toml, README, footer); repo stays zola-caret.</small></p></div>'
board('23', '#23 · One footer, one title pattern', 'Footer: same right side on every page ("built with caret · rss"), with one optional slot that posts use for the back link.', body)

# 15
body = row('1fr 1fr', cell('Light · before', img('15-light-before.png'), 'faint 2.47:1 · muted 4.47:1'), cell('Light · after', img('15-light-after.png'), 'faint #6f6b63 ≥4.5:1 on every surface · muted #5d5950'))
body += row('1fr 1fr', cell('Dark · before', img('15-dark-before.png'), 'faint 3.45:1 · accent text 3.65:1'), cell('Dark · after', img('15-dark-after.png'), 'faint #8c887d · muted #a8a498 · accent #1fa383 (the favicon cursor green), all ≥4.8:1'))
board('15', '#15 · Contrast to WCAG AA', 'Post rows on /writings: dates, reading time and tag chips are the small text that failed.', body)

# 20
body = row('1fr 1fr', cell('teal (default) #137a63', img('20-teal.png')), cell('indigo #4b55c3', img('20-indigo.png')))
body += row('1fr 1fr', cell('rust #b0502a', img('20-rust.png')), cell('plum #8a3f7a', img('20-plum.png')))
board('20', '#20 · Accent from config', '<code>accent = "#4b55c3"</code> in config.toml becomes the --accent custom property; everything else derives from it. UI strings and custom CSS/JS hooks have no visual change.', body)
print('ok')
