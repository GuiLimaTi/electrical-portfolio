const $ = (s) => document.querySelectorAll(s);
const pick = (words, key) => key.split('.').reduce((o, k) => o[k], words);
let lang = 'en';

function setLang(code) {
  if (!TEXT[code]) return;
  lang = code;
  const w = TEXT[code];
  document.documentElement.lang = code;
  document.title = w.title;
  $('[data-t]').forEach((e) => { e.textContent = pick(w, e.dataset.t); });
  $('[data-alt]').forEach((e) => { e.alt = pick(w, e.dataset.alt); });
  $('[data-label]').forEach((e) => { e.setAttribute('aria-label', pick(w, e.dataset.label)); });
  $('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === code)));
}

$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
}));

// A link ending in #pt or #es opens in that language. Otherwise English, or the visitor's last choice.
const fromLink = () => { const h = location.hash.slice(1); return TEXT[h] ? h : ''; };
let saved = '';
try { saved = localStorage.getItem('lang') || ''; } catch (e) {}
setLang(fromLink() || saved || 'en');
addEventListener('hashchange', () => { if (fromLink()) setLang(fromLink()); });

$('.ba input').forEach((r) => {
  const move = () => r.parentElement.style.setProperty('--p', r.value + '%');
  r.addEventListener('input', move);
  move();
});

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('limaguiti@gmail.com'); copy.textContent = TEXT[lang].copied; }
  catch (e) { copy.textContent = 'limaguiti@gmail.com'; }
  setTimeout(() => { copy.textContent = TEXT[lang].copy; }, 2500);
});
