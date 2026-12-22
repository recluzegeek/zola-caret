/* code-copy.js — wrap each .prose <pre> with a bar + copy button */
import str from './strings.js';
const COPY = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>';

// giallo grammar names → the label readers expect
const NAMES = { shellscript: 'bash', shell: 'bash', sh: 'bash', javascript: 'js', typescript: 'ts', jsx: 'jsx', tsx: 'tsx', python: 'py', markdown: 'md', plaintext: 'text', txt: 'text', yml: 'yaml', jinja: 'tera' };

export default function initCodeCopy() {
  document.querySelectorAll('.prose pre').forEach((pre) => {
    if (pre.closest('.codeblock')) return;
    const codeEl = pre.querySelector('code');
    // giallo (Zola 0.22+) puts the fence language on <code data-lang>; older
    // highlighters used a language-* class.
    const cls = ((pre.className || '') + ' ' + (codeEl ? codeEl.className : '')).match(/language-([\w-]+)/);
    const lang = (codeEl && codeEl.dataset.lang) || (cls && cls[1]) || '';
    const label = NAMES[lang] || lang || 'code';
    const wrap = document.createElement('div');
    wrap.className = 'codeblock';
    pre.parentNode.insertBefore(wrap, pre);
    const bar = document.createElement('div');
    bar.className = 'codeblock__bar';
    bar.innerHTML = '<span>' + label + '</span><button class="copybtn" type="button">' + COPY + ' ' + str('copy', 'copy') + '</button>';
    wrap.appendChild(bar);
    wrap.appendChild(pre);
    bar.querySelector('.copybtn').addEventListener('click', function () {
      navigator.clipboard && navigator.clipboard.writeText(pre.innerText);
      this.classList.add('copied');
      const orig = this.innerHTML;
      this.innerHTML = COPY + ' ' + str('copied', 'copied');
      setTimeout(() => { this.classList.remove('copied'); this.innerHTML = orig; }, 1400);
    });
  });
}
