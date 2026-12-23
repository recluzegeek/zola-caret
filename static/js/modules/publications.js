/* publications.js — cite copy · abstract toggle · image tap-to-zoom lightbox.
   Handlers scope lookups with closest() so each entry is self-contained. */
import str from './strings.js';
export default function initPublications() {
  document.addEventListener('click', (e) => {
    const cite = e.target.closest('[data-cite]');
    if (cite) {
      const body = cite.closest('.pubA__body');
      const src = body && body.querySelector('[data-citesrc]');
      const orig = cite.dataset.label || (cite.dataset.label = cite.textContent);
      const show = (text, cls, ms) => {
        cite.classList.remove('is-copied', 'is-failed'); cite.classList.add(cls); cite.textContent = text;
        clearTimeout(cite._t); cite._t = setTimeout(() => { cite.classList.remove(cls); cite.textContent = orig; }, ms);
      };
      // Only claim success once the clipboard write resolves; otherwise show the
      // BibTeX selected so it can be copied by hand.
      const write = src && navigator.clipboard ? navigator.clipboard.writeText(src.value) : Promise.reject();
      write.then(() => show(str('cite_copied', 'copied \u2713'), 'is-copied', 1400), () => {
        show(str('cite_failed', 'copy failed \u00b7 select \u2193'), 'is-failed', 2400);
        if (src) { src.hidden = false; src.focus(); src.select(); }
      });
      return;
    }
  });

  let lb = null;
  function box() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = '<img alt="">';
    (document.querySelector('.site') || document.body).appendChild(lb);
    lb.addEventListener('click', () => lb.classList.remove('open'));
    return lb;
  }
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.pubA__thumb img[data-zoom], .prose figure img');
    if (!img) return;
    const b = box();
    b.querySelector('img').src = img.currentSrc || img.src;
    b.classList.add('open');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb) lb.classList.remove('open'); });
}
