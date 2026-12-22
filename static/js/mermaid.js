/* mermaid.js — diagrams for pages with `mermaid = true` (loaded only there).
   Renders every ```mermaid fence; the library URL comes from the script tag's
   data-mermaid attribute (config: extra.mermaid_url).
   ponytail: picks the light/dark theme once at load; re-render on toggle if
   readers switch themes mid-page often. */
const blocks = [...document.querySelectorAll('.prose pre > code[data-lang="mermaid"]')];
if (blocks.length) {
  const src = document.querySelector('script[data-mermaid]').dataset.mermaid;
  const { default: mermaid } = await import(src);
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', fontFamily: 'JetBrains Mono, monospace' });
  for (const [i, code] of blocks.entries()) {
    const { svg } = await mermaid.render(`mermaid-${i}`, code.textContent);
    const fig = document.createElement('div');
    fig.className = 'mermaid-diagram';
    fig.innerHTML = svg;
    (code.closest('.codeblock') || code.closest('pre')).replaceWith(fig);
  }
}
