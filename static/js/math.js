/* math.js — KaTeX for pages with `math = true` (base.html loads it only there).
   Display maths comes from components/math.html; inline maths is inline code
   wrapped in dollars, e.g. `$x_i^2$`, which Markdown leaves untouched. */
const opts = (display) => ({ displayMode: display, throwOnError: false });

document.querySelectorAll('.prose .math-display').forEach((el) => {
  window.katex.render(el.textContent.trim(), el, opts(true));
});

document.querySelectorAll('.prose :not(pre) > code').forEach((code) => {
  const t = code.textContent;
  if (t.length < 3 || t[0] !== '$' || t[t.length - 1] !== '$') return;
  const span = document.createElement('span');
  span.className = 'math-inline';
  window.katex.render(t.slice(1, -1), span, opts(false));
  code.replaceWith(span);
});
