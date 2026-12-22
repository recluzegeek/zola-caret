async (page) => {
  const OUT = '/tmp/claude-1000/-home-msi-git-pg-zola-caret/1bdf7c30-2e74-4467-b495-62fdb635e4ec/scratchpad/mock/out/';
  const B = 'http://127.0.0.1:8830', BL = 'http://127.0.0.1:8831';
  const browser = page.context().browser();
  const done = [];
  // shot: open url, inject css + run act(page), crop around selector with pads [t,r,b,l]
  const shot = async (file, { url, scheme = 'light', w = 1200, h = 900, css = '', act, sel, pad = [16, 16, 16, 16], full = false, dpr = 1, hover }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, deviceScaleFactor: dpr });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'networkidle' });
    if (css) await p.addStyleTag({ content: css });
    if (act) await act(p);
    if (hover) await p.hover(hover);
    await p.waitForTimeout(250);
    if (sel) {
      const el = p.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      const b = await el.boundingBox();
      const sy = await p.evaluate(() => window.scrollY);
      await p.screenshot({ path: OUT + file, fullPage: true, clip: { x: Math.max(0, b.x - pad[3]), y: Math.max(0, b.y + sy - pad[0]), width: b.width + pad[1] + pad[3], height: b.height + pad[0] + pad[2] } });
    } else await p.screenshot({ path: OUT + file, fullPage: full });
    await ctx.close();
    done.push(file);
  };
  const reset = `.prose .m a, .m a{text-decoration:none}`;

  /* ---------- #11 post end: prev/next, tags, back-to-top, updated date ---------- */
  const css11 = reset + `
  .m-end{margin:56px 0 0;font-family:var(--mono);font-size:12.5px;color:var(--muted)}
  .m-end .m-tags{display:flex;gap:10px;align-items:baseline;padding-bottom:22px;border-bottom:1px solid var(--border)}
  .m-end .m-tags a{color:var(--accent)}
  .m-pnA{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}
  .m-pnA a{display:block;border:1px solid var(--border);border-radius:10px;padding:14px 16px;background:var(--surface)}
  .m-pnA .lbl,.m-pnC .lbl{display:block;font:400 11.5px var(--mono);color:var(--muted)}
  .m-pnA .t{display:block;margin-top:6px;font:500 17px/1.3 var(--serif);color:var(--ink)}
  .m-pnA .next,.m-pnC .next{text-align:right}
  .m-pnB{margin-top:22px;background:var(--code-bg);border:1px solid var(--border);border-radius:10px;padding:12px 18px;line-height:2}
  .m-pnB .p{color:var(--accent)} .m-pnB a{color:var(--ink)} .m-pnB .c{color:var(--muted)}
  .m-pnC{display:flex;justify-content:space-between;gap:24px;margin-top:22px}
  .m-pnC a{color:var(--ink);font:400 16px/1.35 var(--serif);max-width:46%}
  .m-pnC .lbl{margin-bottom:4px}
  .m-top{display:inline-block;margin-top:26px;color:var(--muted);font:400 12px var(--mono)}
  .m-updated{color:var(--accent)}`;
  const tags = `<div class="m-tags"><span>tagged</span><a href="#">#cv</a><a href="#">#research</a></div>`;
  const pn = {
    A: `<nav class="m-pnA"><a href="#"><span class="lbl">← newer</span><span class="t">Why I moved my blog from Astro to Zola</span></a><a class="next" href="#"><span class="lbl">older →</span><span class="t">A minimal i3 + Arch setup for focused work</span></a></nav>`,
    B: `<div class="m-pnB"><div><span class="p">msi@msidev</span> ~ $ <a href="#">cd ../astro-to-zola</a> <span class="c"># newer · Why I moved my blog from Astro to Zola</span></div><div><span class="p">msi@msidev</span> ~ $ <a href="#">cd ../i3-arch-setup</a> <span class="c"># older · A minimal i3 + Arch setup</span></div></div>`,
    C: `<nav class="m-pnC"><a href="#"><span class="lbl">← newer</span>Why I moved my blog from Astro to Zola</a><a class="next" href="#"><span class="lbl">older →</span>A minimal i3 + Arch setup for focused work</a></nav>`,
  };
  const act11 = (v) => async (p) => p.evaluate(([v, tags]) => {
    document.querySelector('.article__meta').children[0].insertAdjacentHTML('afterend', '<span class="dotsep m-updated">updated 12 Jun 2026</span>');
    document.querySelector('.prose').insertAdjacentHTML('beforeend', `<div class="m m-end">${tags}${v}<a class="m-top" href="#">↑ back to top</a></div>`);
  }, [v, tags]);
  for (const k of ['A', 'B', 'C']) await shot(`11-${k}-light.png`, { url: B + '/writings/frequency-cues/', css: css11, act: act11(pn[k]), sel: '.m-end', pad: [34, 24, 24, 24] });
  for (const k of ['A', 'C']) await shot(`11-${k}-dark.png`, { url: B + '/writings/frequency-cues/', scheme: 'dark', css: css11, act: act11(pn[k]), sel: '.m-end', pad: [34, 24, 24, 24] });
  for (const s of ['light', 'dark']) await shot(`11-meta-${s}.png`, { url: B + '/writings/frequency-cues/', scheme: s, css: css11, act: act11(''), sel: '.article__head', pad: [14, 24, 14, 24] });

  /* ---------- back-arrow glyph variants (crumb + post footer) ---------- */
  const arrows = {
    '1-current': { crumb: '← writings', foot: '← all writings' },
    '2-chevron': { crumb: '‹ writings', foot: '‹ all writings' },
    '3-long': { crumb: '⟵ writings', foot: '⟵ all writings' },
    '4-ligature': { crumb: '<span class="lig">&lt;-</span> writings', foot: '<span class="lig">&lt;-</span> all writings' },
    '5-cd': { crumb: '<span class="pr">$</span> cd ../writings', foot: '<span class="pr">$</span> cd ../writings' },
    '6-path': { crumb: '<span class="pr">~/</span>writings', foot: '<span class="pr">~/</span>writings' },
    '7-icon': { crumb: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg> writings', foot: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg> all writings' },
  };
  const cssA = `.crumb .pr,.foot .pr{color:var(--accent)} .lig{font-variant-ligatures:contextual;font-feature-settings:"calt" 1}
    .crumb .ico,.foot .ico{width:1.05em;height:1.05em;vertical-align:-.17em}`;
  for (const [k, v] of Object.entries(arrows)) for (const s of ['light', 'dark']) {
    const act = async (p) => p.evaluate((v) => {
      document.querySelector('.crumb').innerHTML = v.crumb;
      const f = document.querySelector('.foot__right a'); if (f) f.innerHTML = v.foot;
    }, v);
    await shot(`arrow-${k}-${s}-crumb.png`, { url: B + '/writings/frequency-cues/', scheme: s, css: cssA, act, sel: '.crumb', pad: [12, 160, 12, 14], dpr: 2 });
    await shot(`arrow-${k}-${s}-foot.png`, { url: B + '/writings/frequency-cues/', scheme: s, css: cssA, act, sel: '.foot__right', pad: [12, 14, 12, 40], dpr: 2 });
  }

  /* ---------- #16 heading anchors ---------- */
  const css16 = reset + `.prose h2{position:relative}
    .ha{font-family:var(--mono);font-weight:400;color:var(--accent);opacity:0;transition:none;text-decoration:none!important}
    .prose h2:hover .ha,.ha:focus{opacity:1}
    .haA{position:absolute;left:-1.1em;font-size:.8em;top:.12em}
    .haB{margin-left:.35em;font-size:.75em}
    .prose h2 .haA,.prose h2 .haB{color:var(--accent)!important} .haC{margin-left:.35em;font-size:.8em} .prose h2 .haC,.prose h2 .haD{color:var(--muted)!important}
    .haD svg{width:.62em;height:.62em;margin-left:.4em;vertical-align:.02em;color:var(--muted)}`;
  const ha = { A: '<a class="ha haA" href="#x" aria-label="Link to this section">#</a>', B: '<a class="ha haB" href="#x" aria-label="Link to this section">#</a>', C: '<a class="ha haC" href="#x" aria-label="Link to this section">¶</a>', D: '<a class="ha haD" href="#x" aria-label="Link to this section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg></a>' };
  for (const [k, v] of Object.entries(ha)) {
    const act = async (p) => p.evaluate((v) => { const h = document.querySelector('.prose h2'); if (v.includes('haA')) h.insertAdjacentHTML('afterbegin', v); else h.insertAdjacentHTML('beforeend', v); }, v);
    await shot(`16-${k}.png`, { url: B + '/writings/astro-to-zola/', css: css16, act, sel: '.prose h2', pad: [14, 40, 10, 60], hover: '.prose h2', dpr: 2 });
  }

  /* ---------- #17 archive pagination ---------- */
  const css17 = reset + `.m-pg{display:flex;align-items:center;justify-content:space-between;margin-top:40px;padding-top:18px;border-top:1px solid var(--border);font:400 12.5px var(--mono);color:var(--muted)}
    .m-pg a{color:var(--accent)} .m-pg .off{color:var(--faint)}
    .m-pgB{display:flex;gap:6px;justify-content:center;margin-top:40px;font:400 12.5px var(--mono)}
    .m-pgB a,.m-pgB span{min-width:30px;text-align:center;padding:5px 9px;border:1px solid var(--border);border-radius:8px;color:var(--muted)}
    .m-pgB .on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
    .m-pgC{margin-top:40px;font:400 12.5px var(--mono);color:var(--muted);text-align:center}
    .m-pgC a{color:var(--accent)}`;
  const pg = {
    A: '<nav class="m m-pg"><a href="#">← newer</a><span>page 2 of 5</span><a href="#">older →</a></nav>',
    B: '<nav class="m m-pgB"><a href="#">←</a><a href="#">1</a><span class="on">2</span><a href="#">3</a><a href="#">4</a><a href="#">5</a><a href="#">→</a></nav>',
    C: '<nav class="m m-pgC"><a href="#">cd ../page/1</a> · <span>~/writings/page/2</span> · <a href="#">cd ../page/3</a></nav>',
  };
  for (const [k, v] of Object.entries(pg)) {
    const act = async (p) => p.evaluate((v) => { [...document.querySelectorAll('.archive__year')].pop().insertAdjacentHTML('afterend', v); }, v);
    await shot(`17-${k}.png`, { url: B + '/writings/', css: css17, act, sel: '.m', pad: [150, 30, 30, 30] });
  }

  /* ---------- #18 callouts ---------- */
  const css18 = reset + `
    .co{margin:18px 0;padding:12px 16px;border-radius:10px;font-size:16px;line-height:1.55}
    .co p{margin:0}
    .co .lbl{display:block;font:500 11.5px var(--mono);letter-spacing:.03em;margin-bottom:4px}
    .coA{border-left:3px solid var(--c);background:color-mix(in oklab,var(--c) 7%,transparent);border-radius:0 10px 10px 0}
    .coA .lbl{color:var(--c)}
    .coB{border:1px solid color-mix(in oklab,var(--c) 35%,transparent);background:var(--surface)}
    .coB .lbl{color:var(--c)}
    .note{--c:var(--accent)} .tip{--c:#3d7cc9} .warning{--c:#b26a00} .danger{--c:#c0392b}
    :root[data-theme="dark"] .tip{--c:#7aa7e6} :root[data-theme="dark"] .warning{--c:#e0a33a} :root[data-theme="dark"] .danger{--c:#ef7a6b}`;
  const co = (cls) => [['note', 'Zola needs the date in front matter or a filename prefix.'], ['tip', 'Run <code>zola serve</code> with <code>--drafts</code> to preview unpublished posts.'], ['warning', 'Shortcodes were removed in Zola 0.23; use components.'], ['danger', 'Force-pushing <code>main</code> rewrites history for everyone.']]
    .map(([t, txt]) => `<div class="co ${cls} ${t}"><span class="lbl">// ${t}</span><p>${txt}</p></div>`).join('');
  for (const [k, cls] of [['A', 'coA'], ['B', 'coB']]) for (const s of ['light', 'dark']) {
    if (k === 'B' && s === 'dark') continue;
    const act = async (p) => p.evaluate((h) => { document.querySelector('.prose h2').insertAdjacentHTML('beforebegin', `<div class="m m-co">${h}</div>`); }, co(cls));
    await shot(`18-${k}-${s}.png`, { url: B + '/writings/astro-to-zola/', scheme: s, css: css18, act, sel: '.m-co', pad: [16, 24, 16, 24] });
  }

  /* ---------- #21 code block header + light code theme ---------- */
  const relabel = async (p) => p.evaluate(() => { document.querySelectorAll('.codeblock').forEach(cb => { const c = cb.querySelector('pre code'); const l = (c && c.dataset.lang) || 'code'; const map = { shellscript: 'bash', html: 'html', toml: 'toml', javascript: 'js' }; cb.querySelector('.codeblock__bar span').textContent = map[l] || l; }); });
  await shot('21-before-light.png', { url: B + '/writings/astro-to-zola/', sel: '.codeblock', pad: [12, 12, 12, 12] });
  await shot('21-after-light.png', { url: BL + '/writings/astro-to-zola/', act: relabel, sel: '.codeblock', pad: [12, 12, 12, 12] });
  await shot('21-after-dark.png', { url: B + '/writings/astro-to-zola/', scheme: 'dark', act: relabel, sel: '.codeblock', pad: [12, 12, 12, 12] });

  /* ---------- #22 chip bar on tag pages + cite feedback ---------- */
  const actTag = async (p) => {
    const bar = await p.evaluate(async () => {
      const html = await (await fetch('/writings/')).text();
      const d = new DOMParser().parseFromString(html, 'text/html');
      return d.querySelector('.filterbar').outerHTML;
    });
    await p.evaluate((bar) => {
      const h = document.querySelector('h1') || document.querySelector('main').firstElementChild;
      const head = h.closest('header') || h;
      head.insertAdjacentHTML('afterend', bar);
      document.querySelectorAll('.filterbar__chip').forEach(c => c.classList.toggle('is-active', c.textContent.trim() === '#linux'));
    }, bar);
  };
  await shot('22-tag-before.png', { url: B + '/tags/linux/', sel: 'main', pad: [10, 10, 10, 10] });
  await shot('22-tag-after.png', { url: B + '/tags/linux/', act: actTag, sel: 'main', pad: [10, 10, 10, 10] });
  const css22 = `.pubA__cite.is-fail{border-color:#c0392b;color:#c0392b}`;
  await shot('22-cite-ok.png', { url: B + '/publications/', css: css22, act: async (p) => p.evaluate(() => { const c = document.querySelector('[data-cite]'); c.classList.add('is-copied'); c.textContent = 'copied ✓'; }), sel: '.pubA__links', pad: [10, 20, 10, 10], dpr: 2 });
  await shot('22-cite-fail.png', { url: B + '/publications/', css: css22, act: async (p) => p.evaluate(() => { const c = document.querySelector('[data-cite]'); c.classList.add('is-fail'); c.textContent = 'copy failed · select ↓'; }), sel: '.pubA__links', pad: [10, 20, 10, 10], dpr: 2 });

  /* ---------- #23 one footer ---------- */
  const actFoot = (slot) => async (p) => p.evaluate((slot) => {
    const r = document.querySelector('.foot__right');
    r.innerHTML = (slot ? `<a href="#">${slot}</a><span class="sep"> · </span>` : '') + 'built with <a href="#">caret</a> <a class="foot__rss" href="#">' + r.querySelector('.foot__rss').innerHTML + '</a>';
  }, slot);
  for (const [k, u] of [['home', '/'], ['writings', '/writings/'], ['post', '/writings/frequency-cues/']]) {
    await shot(`23-${k}-before.png`, { url: B + u, sel: '.foot', pad: [8, 8, 8, 8] });
    await shot(`23-${k}-after.png`, { url: B + u, css: '.foot .sep{color:var(--faint)}', act: actFoot(k === 'post' ? '← all writings' : ''), sel: '.foot', pad: [8, 8, 8, 8] });
  }

  /* ---------- #15 contrast: post rows before/after ---------- */
  const tok15 = `.site{--faint:#6f6b63;--muted:#5d5950} :root[data-theme="dark"] .site{--faint:#8c887d;--muted:#a8a498;--accent:#1fa383}`;
  for (const s of ['light', 'dark']) {
    await shot(`15-${s}-before.png`, { url: B + '/writings/', scheme: s, sel: '.post-row', pad: [40, 20, 100, 20] });
    await shot(`15-${s}-after.png`, { url: B + '/writings/', scheme: s, css: tok15, sel: '.post-row', pad: [40, 20, 100, 20] });
  }

  /* ---------- #20 accent from config ---------- */
  for (const [k, c] of [['teal', '#137a63'], ['indigo', '#4b55c3'], ['rust', '#b0502a'], ['plum', '#8a3f7a']]) {
    await shot(`20-${k}.png`, { url: B + '/', css: `:root{--accent:${c}}`, w: 1200, h: 760 });
  }
  return done.length + ' shots';
}
