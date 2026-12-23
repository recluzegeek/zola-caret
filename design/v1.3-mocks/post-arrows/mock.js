async (page) => {
  const OUT = '/home/msi/.cache/zc-board/out/';
  const URL = 'http://localhost:8840/zola-caret/writings/writing-posts/';
  const svg = (rot) => `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;transform:rotate(${rot}deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const V = {
    '1-current':  { newer: '← newer', older: 'older →', top: '↑ back to top' },
    '2-ascii':    { newer: '&lt;- newer', older: 'older -&gt;', top: '^ back to top' },
    '3-chevron':  { newer: '‹ newer', older: 'older ›', top: '⌃ back to top' },
    '4-terminal': { newer: '<span style="color:var(--accent)">$</span> cd ../newer', older: '<span style="color:var(--accent)">$</span> cd ../older', top: '<span style="color:var(--accent)">$</span> head' },
    '5-icon':     { newer: `${svg(180)} newer`, older: `older ${svg(0)}`, top: `${svg(-90)} back to top` },
  };
  const browser = page.context().browser(); const done = [];
  for (const theme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    await p.goto('http://localhost:8840/zola-caret/'); await p.evaluate((t) => localStorage.setItem('caret.theme', t), theme);
    await p.goto(URL); await p.waitForTimeout(500);
    for (const [k, v] of Object.entries(V)) {
      await p.evaluate((v) => {
        document.querySelector('.post-nav__newer .post-nav__lbl').innerHTML = v.newer;
        document.querySelector('.post-nav__older .post-nav__lbl').innerHTML = v.older;
        document.querySelector('.post-foot__top').innerHTML = v.top;
      }, v);
      const el = p.locator('.post-foot'); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
      const b = await el.boundingBox(); const t = await p.locator('.post-end').boundingBox();
      const y = t.y - 10, h = b.y + b.height - t.y - 20;
      // two crops: the left end (tags, newer, back to top) and the right end (older + the rail corner)
      await p.screenshot({ path: `${OUT}${k}-${theme}-l.png`, clip: { x: b.x - 14, y, width: 300, height: h } });
      await p.screenshot({ path: `${OUT}${k}-${theme}-r.png`, clip: { x: b.x + b.width - 230, y, width: 262, height: h } });
      done.push(`${k}-${theme}`);
    }
    await ctx.close();
  }
  return done;
}
