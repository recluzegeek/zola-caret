/* mermaid.js — diagrams for pages with `mermaid = true` (loaded only there).
   Renders every ```mermaid fence; the library URL comes from the script tag's
   data-mermaid attribute (config: extra.mermaid_url). Colours come from the
   site's tokens (so they follow the accent), and diagrams re-render when the
   light/dark toggle flips. */
const blocks = [...document.querySelectorAll('.prose pre > code[data-lang="mermaid"]')];
if (blocks.length) {
  const src = document.querySelector('script[data-mermaid]').dataset.mermaid;
  const { default: mermaid } = await import(src);
  const figs = blocks.map((code) => {
    const fig = document.createElement('div');
    fig.className = 'mermaid-diagram';
    fig.dataset.src = code.textContent;
    (code.closest('.codeblock') || code.closest('pre')).replaceWith(fig);
    return fig;
  });
  let run = 0;
  const render = async () => {
    const id = ++run;
    const tok = getComputedStyle(document.querySelector('.site') || document.body);
    const v = (name) => tok.getPropertyValue(name).trim();
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      fontFamily: 'JetBrains Mono, monospace',
      flowchart: { subGraphTitleMargin: { top: 4, bottom: 28 } }, // room for two-line subgraph titles
      themeVariables: {
        darkMode: dark, fontSize: '14px', fontFamily: 'JetBrains Mono, monospace',
        background: v('--bg'), textColor: v('--ink'), lineColor: v('--muted'),
        primaryColor: v('--surface-2'), primaryTextColor: v('--ink'), primaryBorderColor: v('--accent'),
        secondaryColor: v('--surface'), tertiaryColor: v('--surface'),
        clusterBkg: v('--surface'), clusterBorder: v('--border-strong'),
        noteBkgColor: v('--surface'), noteTextColor: v('--ink-soft'), noteBorderColor: v('--border-strong'),
        actorBkg: v('--surface-2'), actorBorder: v('--accent'), actorTextColor: v('--ink'),
        signalColor: v('--ink-soft'), signalTextColor: v('--ink'), labelBoxBkgColor: v('--surface'),
        edgeLabelBackground: v('--bg'),
        archEdgeColor: v('--muted'), archEdgeArrowColor: v('--muted'), archGroupBorderColor: v('--border-strong'),
        git0: v('--accent'), git1: v('--muted'), git2: v('--faint'), git3: v('--accent'),
        gitBranchLabel0: v('--accent-ink'), gitBranchLabel1: v('--bg'), gitBranchLabel2: v('--bg'), gitBranchLabel3: v('--accent-ink'), commitLabelColor: v('--ink'), commitLabelBackground: v('--surface-2'),
      },
    });
    for (const [i, fig] of figs.entries()) {
      const { svg } = await mermaid.render(`mermaid-${id}-${i}`, fig.dataset.src);
      if (id !== run) return;
      fig.innerHTML = svg;
      // subgraph titles: draw above the edges so a crossing line can't hide them
      for (const label of fig.querySelectorAll('.cluster-label')) label.closest('.root')?.append(label);
    }
  };
  await render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
