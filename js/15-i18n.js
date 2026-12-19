window.__B=(window.__B||'')+'9,';

// ═══════════════════════════════════════════════════════════════
// BAHASA TAMPILAN (Indonesia / English) untuk situs publik
//  • Teks sumber tetap bahasa Indonesia; mode English menerjemahkan teks antarmuka lewat kamus (16-lang-en.js).
//  • Penerjemah bekerja pada DOM (teks, placeholder, title, aria-label), jadi halaman, jendela, dan toast ikut otomatis.
//  • Isi dari Panel Admin diterjemahkan lewat kolom "_en" (bio_en, deskripsi_en, dst.); kosong = tampil apa adanya.
//  • Panel Admin tidak diterjemahkan.
// ═══════════════════════════════════════════════════════════════
const EN = Object.create(null);   // kamus persis: teks Indonesia -> English
const EN_RULES = [];              // pola: [RegExp, pengganti] untuk teks yang memuat angka/nama

function trStr(s) {
  const k = String(s == null ? '' : s), core = k.trim();
  if (!core) return k;
  let out = EN[core];
  if (out == null) {
    let cur = core;
    for (const r of EN_RULES) cur = cur.replace(r[0], r[1]);
    if (cur !== core) out = cur;
  }
  if (out == null) return k;
  return k.slice(0, k.indexOf(core.charAt(0))) + out + k.slice(k.lastIndexOf(core.charAt(core.length - 1)) + 1);
}
/** Terjemahkan teks antarmuka (hanya bila bahasa = English) */
function t(s) { return LANG === 'en' ? trStr(s) : s; }
/** Ambil isian dwibahasa: obj[k + '_en'] saat English dan terisi, selain itu obj[k] */
function L(o, k) {
  if (!o) return '';
  if (LANG === 'en') { const v = o[k + '_en']; if (v != null && String(v).trim() !== '') return v; }
  return o[k];
}
const brandText = () => LANG === 'en' ? "Siska's Portfolio" : 'Portofolio Siska';
const brandHtml = () => LANG === 'en' ? 'Siska\u2019s <span class="text-accent">Portfolio</span>' : 'Portofolio <span class="text-accent">Siska</span>';

// ── Penerjemah DOM ──
const TR_SKIP_TXT = 'script,style,textarea,pre,code,.prose,[data-nt],.material-symbols-outlined';
const TR_SKIP_ATTR = '[data-nt],.prose';
const TR_ATTRS = ['placeholder', 'title', 'aria-label'];
const trAdmin = () => /^admin/.test(S.page || '');

function trText(n) {
  const v = n.nodeValue;
  if (!v || !v.trim()) return;
  const p = n.parentElement;
  if (!p || p.closest(TR_SKIP_TXT)) return;
  const o = trStr(v);
  if (o !== v) n.nodeValue = o;
}
function trWalk(root) {
  if (LANG !== 'en' || !root || trAdmin()) return;
  if (root.nodeType === 3) { trText(root); return; }
  if (root.nodeType !== 1) return;
  const els = [root].concat(Array.from(root.querySelectorAll('[placeholder],[title],[aria-label],option')));
  els.forEach(el => {
    if (el.closest(TR_SKIP_ATTR)) return;
    /* <option> tanpa value: nilai aslinya (bahasa Indonesia) dikunci dulu agar filter dan formulir tetap bekerja */
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', el.textContent);
    TR_ATTRS.forEach(a => {
      const v = el.getAttribute(a);
      if (v) { const o = trStr(v); if (o !== v) el.setAttribute(a, o); }
    });
  });
  if (root.closest && root.closest(TR_SKIP_TXT)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = []; let n;
  while ((n = w.nextNode())) list.push(n);
  list.forEach(trText);
}
const trObs = new MutationObserver(ms => {
  if (LANG !== 'en') return;
  for (const m of ms) m.addedNodes.forEach(trWalk);
});
trObs.observe(document.documentElement, { childList: true, subtree: true });

// ── Tombol bahasa & penerapan ──
const META_DESC = {
  id: 'Portofolio Siska: rekam jejak publikasi, penelitian, pengabdian, pelatihan, toko karya, dan blog.',
  en: "Siska's Portfolio: publications, research, community service, training, books & digital works, and blog."
};
function renderLang() {
  const el = document.getElementById('langSw');
  if (!el) return;
  el.innerHTML = [['id', 'ID', 'Bahasa Indonesia'], ['en', 'EN', 'English']].map(x =>
    `<button type="button" class="lang-b ${LANG === x[0] ? 'on' : ''}" lang="${x[0]}" onclick="setLang('${x[0]}')" aria-pressed="${LANG === x[0]}" title="${x[2]}" aria-label="${x[2]}">${x[1]}</button>`).join('');
}
function renderBrand() {
  $$('.brand-txt').forEach(e => { e.innerHTML = brandHtml(); });
  const a = document.getElementById('brandLink');
  if (a) a.setAttribute('aria-label', LANG === 'en' ? "Siska's Portfolio - go to home" : 'Portofolio Siska - ke beranda');
  const th = document.getElementById('themeBtn');
  if (th) { const x = LANG === 'en' ? 'Toggle theme' : 'Ganti tema'; th.title = x; th.setAttribute('aria-label', x); }
  const mb = document.getElementById('menuBtn');
  if (mb) mb.setAttribute('aria-label', LANG === 'en' ? 'Menu' : 'Menu');
}
function applyLangUi() {
  document.documentElement.lang = LANG;
  renderLang(); renderBrand();
  const m = document.querySelector('meta[name=description]');
  if (m) m.setAttribute('content', META_DESC[LANG]);
}
/** Dipanggil sekali saat boot: pulihkan pilihan bahasa pengunjung */
function langInit() {
  try { if (localStorage.getItem('ss_lang') === 'en') LANG = 'en'; } catch (e) { /* abaikan */ }
  applyLangUi();
}
function setLang(l) {
  if ((l !== 'id' && l !== 'en') || l === LANG) return;
  LANG = l;
  try { localStorage.setItem('ss_lang', l); } catch (e) { /* abaikan */ }
  applyLangUi();
  closeMenu();
  renderAuth(); renderFooter();
  if (S.page && !trAdmin()) navigateTo(S.page, S.params, { silent: true });
}
