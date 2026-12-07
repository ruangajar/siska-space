window.__B=(window.__B||'')+'3,';

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// 5. LOGIN (OTP email), BUKU SAYA, PESANAN
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
ROUTES.login = async params => ({
  title: 'Masuk',
  html: `<section class="py-16"><div class="max-w-md mx-auto px-5">${kicker('Masuk')}<h1 class="font-display font-extrabold text-h1-m mt-1 mb-2">Masuk dengan Email</h1>
    <p class="text-soft text-sm mb-6">Kami kirim kode 6 digit ke email Anda \u2014 tanpa kata sandi. Untuk membeli, membaca buku, atau membuka Panel Admin.</p>
    <div class="card p-6"><form id="lgEmail" class="space-y-4"><div><label class="lbl">Email</label><input class="fld" type="email" id="lgE" required placeholder="nama@email.com" autocomplete="email"></div><button class="btn btn-lime w-full" type="submit">${icon('mail')} Kirim Kode</button></form>
    <form id="lgCode" class="space-y-4" style="display:none"><p class="text-sm text-soft">Kode dikirim ke <b id="lgTo"></b>. Cek kotak masuk (dan folder spam).</p><div><label class="lbl">Kode 6 digit</label><input class="fld text-center font-display font-bold text-2xl tracking-[0.4em]" id="lgC" inputmode="numeric" maxlength="6" required autocomplete="one-time-code"></div><button class="btn btn-lime w-full" type="submit">Masuk</button><button type="button" class="btn btn-ghost w-full" id="lgBack">Ganti email</button></form><form id="lgPw" class="space-y-4" style="display:none"><div><label class="lbl">Email admin</label><input class="fld" type="email" id="lpE" required autocomplete="username"></div><div><label class="lbl">Password</label><input class="fld" type="password" id="lpP" required autocomplete="current-password"></div><button class="btn btn-lime w-full" type="submit">Masuk</button></form><p class="text-center mt-4"><a class="link-arrow" id="lgTog" style="cursor:pointer">Masuk dengan password (khusus admin)</a></p></div></div></section>`,
  after() {
    let email = '';
    $('#lgEmail').onsubmit = async e => {
      e.preventDefault();
      const b = $('#lgEmail button'); busy(b, true, 'Mengirim\u2026');
      try { email = $('#lgE').value.trim().toLowerCase(); await call('requestOtp', email); $('#lgEmail').style.display = 'none'; $('#lgCode').style.display = 'block'; $('#lgTo').textContent = email; $('#lgC').focus(); }
      catch (er) { toast('Gagal', er.message, 'bad'); } finally { busy(b, false); }
    };
    $('#lgBack').onclick = () => { $('#lgCode').style.display = 'none'; $('#lgEmail').style.display = 'block'; };
    let modePw = false;
    $('#lgTog').onclick = () => {
      modePw = !modePw;
      $('#lgPw').style.display = modePw ? 'block' : 'none';
      $('#lgEmail').style.display = modePw ? 'none' : 'block';
      $('#lgCode').style.display = 'none';
      $('#lgTog').textContent = modePw ? 'Masuk dengan kode email' : 'Masuk dengan password (khusus admin)';
    };
    $('#lgPw').onsubmit = async e => {
      e.preventDefault();
      const b = $('#lgPw button[type=submit]'); busy(b, true, 'Memeriksa\u2026');
      try {
        const r = await call('loginAdminPassword', $('#lpE').value, $('#lpP').value);
        S.token = r.token; S.role = r.role; S.email = r.email; saveSess(); renderAuth();
        toast('Berhasil masuk', r.email, 'ok');
        await navigateTo(params.next && params.next !== 'login' ? params.next : 'admin', params.nextParams || {});
      } catch (er) { busy(b, false); toast('Gagal', er.message, 'bad'); }
    };
    $('#lgCode').onsubmit = async e => {
      e.preventDefault();
      const b = $('#lgCode button[type=submit]'); busy(b, true, 'Memeriksa\u2026');
      try {
        const r = await call('verifyOtp', email, $('#lgC').value);
        S.token = r.token; S.role = r.role; S.email = r.email; saveSess(); renderAuth();
        toast('Berhasil masuk', r.email, 'ok');
        const next = params.next && params.next !== 'login' ? params.next : (r.role === 'admin' ? 'admin' : 'buku-saya');
        await navigateTo(next, params.nextParams || {});
        if (params.buy) beli(params.buy);
      } catch (er) { busy(b, false); toast('Gagal', er.message, 'bad'); }
    };
  }
});

const STATUS_TAG = { 'Lunas': 'tag-ok', 'Menunggu Konfirmasi': 'tag-warn', 'Menunggu Bayar': 'tag-warn', 'Ditolak': 'tag-bad', 'Kedaluwarsa': 'tag-mute', 'Disetujui': 'tag-ok', 'Menunggu': 'tag-warn' };
const stTag = s => `<span class="tag ${STATUS_TAG[s] || 'tag-mute'}">${esc(s)}</span>`;

ROUTES['buku-saya'] = async () => {
  const d = await call('getMyData', S.token);
  return {
    title: 'Buku Saya',
    html: `<section class="py-14">${wrap(`${head('Perpustakaan', 'Buku Saya', 'Masuk sebagai ' + d.email)}
      ${d.buku.length ? `<div class="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">${d.buku.map(b => `<div class="card card-hover overflow-hidden flex flex-col"><div class="aspect-[3/4] border-b border-line">${b.sampul_file_id ? `<img src="${imgUrl(b.sampul_file_id, 600)}" class="w-full h-full object-cover" alt="" referrerpolicy="no-referrer">` : `<div class="w-full h-full p-4 flex items-end bg-gradient-to-br from-card2 to-card"><h4 class="font-display font-bold">${esc(b.judul)}</h4></div>`}</div><div class="p-4 flex-1 flex flex-col gap-3"><h3 class="font-display font-bold text-sm">${esc(b.judul)}</h3><button class="btn btn-lime btn-sm mt-auto" onclick="navigateTo('baca',{id:'${b.id}'})">${icon('auto_stories')} Baca</button></div></div>`).join('')}</div>`
        : `<div class="mb-12">${empty('Belum ada buku', 'Buku yang sudah dibeli akan muncul di sini.')}<div class="text-center mt-4"><button class="btn btn-lime" onclick="navigateTo('toko')">Lihat Toko</button></div></div>`}
      <h3 class="font-display font-bold text-xl mb-4">Riwayat Pesanan</h3>
      ${d.pesanan.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kode</th><th>Produk</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>${d.pesanan.map(o => `<tr><td>${esc(o.kode_pesanan)}</td><td>${esc(o.judul_produk)}</td><td>${o.total_bayar ? fmtRp(o.total_bayar) : 'Gratis'}</td><td>${stTag(o.status)}</td><td>${['Menunggu Bayar', 'Menunggu Konfirmasi'].indexOf(o.status) >= 0 ? `<button class="btn btn-ghost btn-sm" onclick="navigateTo('pesanan',{id:'${o.id}'})">Buka</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p class="text-sm text-muted">Belum ada pesanan.</p>'}`)}</section>`
  };
};

function copyTxt(t, msg) {
  const ok = () => toast('Tersalin', msg, 'ok');
  try { navigator.clipboard.writeText(t).then(ok, () => toast('Gagal', 'Salin manual saja.', 'warn')); }
  catch (e) { toast('Gagal', 'Salin manual saja.', 'warn'); }
}

function payBlock(o, pay) {
  var rp = fmtRp(o.total_bayar);
  var adaBank = !!String(pay.bank_info || '').trim();
  var adaQ = !!pay.qris_file_id;
  var h = '<div class="pt-5 border-t border-line"><div class="lbl">Langkah 1 - Pilih cara bayar</div>';
  if (!adaBank && !adaQ) return h + '<p class="text-sm text-muted">Cara pembayaran belum diatur oleh penjual. Silakan hubungi penjual.</p></div>';
  if (adaBank && adaQ) {
    h += '<div class="flex gap-2 mb-4" id="payTabs">'
      + '<button type="button" class="chip on" data-m="bank">' + icon('account_balance') + ' Transfer Rekening</button>'
      + '<button type="button" class="chip" data-m="qris">' + icon('qr_code_2') + ' QRIS / E-Wallet</button></div>';
  }
  if (adaBank) {
    h += '<div id="payBank" class="rounded-lg border border-line p-4 bg-card2">'
      + '<p class="text-sm font-semibold mb-1">Transfer ke rekening berikut</p>'
      + '<p class="text-soft whitespace-pre-line text-sm mb-3" id="bankTxt">' + esc(pay.bank_info) + '</p>'
      + '<div class="flex flex-wrap gap-2">'
      + '<button type="button" class="btn btn-ghost btn-sm" id="cpBank">' + icon('content_copy') + ' Salin info rekening</button>'
      + '<button type="button" class="btn btn-ghost btn-sm" id="cpNom" data-n="' + o.total_bayar + '">' + icon('content_copy') + ' Salin nominal ' + rp + '</button></div>'
      + '<p class="help mt-3">Bisa lewat m-banking, ATM, atau internet banking. Pastikan nominal <b>tepat ' + rp + '</b>.</p></div>';
  }
  if (adaQ) {
    h += '<div id="payQris" class="rounded-lg border border-line p-4 bg-card2"' + (adaBank ? ' style="display:none"' : '') + '>'
      + '<p class="text-sm font-semibold mb-1">Scan QRIS</p>'
      + '<p class="help mb-3">Buka aplikasi e-wallet (GoPay, OVO, DANA, ShopeePay, LinkAja) atau m-banking yang mendukung QRIS, pilih Scan, lalu arahkan ke kode ini. Masukkan nominal <b>tepat ' + rp + '</b>.</p>'
      + '<img src="' + imgUrl(pay.qris_file_id, 700) + '" class="w-56 max-w-full rounded bg-white p-2 mx-auto" alt="QRIS" referrerpolicy="no-referrer"></div>';
  }
  return h + '</div>';
}

ROUTES.pesanan = async params => {
  const [d, pay] = await Promise.all([call('getMyData', S.token), call('getPaymentInfo', S.token)]);
  const o = d.pesanan.find(x => x.id === params.id);
  if (!o) throw new Error('Pesanan tidak ditemukan.');
  const open = o.status === 'Menunggu Bayar' || o.status === 'Menunggu Konfirmasi';
  return {
    title: 'Pesanan ' + o.kode_pesanan,
    html: `<section class="py-14"><div class="max-w-2xl mx-auto px-5"><a class="link-arrow mb-5 inline-flex" onclick="navigateTo('buku-saya')">${icon('arrow_back')} Buku Saya</a>
      <div class="flex items-center justify-between mb-2"><h1 class="font-display font-extrabold text-h1-m">${esc(o.judul_produk)}</h1>${stTag(o.status)}</div><p class="text-sm text-muted mb-6">Kode pesanan ${esc(o.kode_pesanan)}</p>
      <div class="card p-6 space-y-5">
        <div><div class="lbl">Total yang harus ditransfer</div><div class="font-display font-extrabold text-4xl">${fmtRp(o.total_bayar)}</div><p class="help">Transfer <b>tepat ${fmtRp(o.total_bayar)}</b>, jangan dibulatkan. Angka ${o.kode_unik} di belakang adalah kode unik agar pembayaranmu mudah dicocokkan (harga produk ${fmtRp(o.total_bayar - o.kode_unik)}).</p></div>
        ${open ? payBlock(o, pay) : ''}
        ${open ? `<form id="bkForm" class="space-y-3 pt-2 border-t border-line"><div class="lbl pt-3">Langkah 2 - Unggah bukti pembayaran</div><label class="drop block" id="bkDrop"><span class="text-3xl text-muted">${icon('receipt_long')}</span><p class="text-sm text-muted mt-1" id="bkName">${o.ada_bukti ? 'Bukti sudah dikirim \u2014 pilih berkas baru untuk mengganti' : 'Klik untuk memilih screenshot / foto / PDF bukti'}</p><input type="file" id="bkF" accept=".pdf,image/png,image/jpeg" class="hp"></label><button class="btn btn-lime w-full" type="submit">${icon('send')} Kirim Bukti</button><p class="help">Pesanan yang tidak dibayar kedaluwarsa dalam ${pay.jam} jam. Setelah bukti dikirim, pemilik akan memverifikasi dan akses dibuka otomatis.</p></form>`
        : o.status === 'Lunas' ? `<button class="btn btn-lime" onclick="navigateTo('buku-saya')">Buka Buku Saya</button>` : `<p class="text-sm text-muted">Pesanan ini ${esc(o.status.toLowerCase())}.</p>`}
      </div></div></section>`,
    after() {
      const cb = $('#cpBank'), cn = $('#cpNom');
      if (cb) cb.onclick = () => copyTxt($('#bankTxt').textContent, 'Info rekening disalin');
      if (cn) cn.onclick = () => copyTxt(cn.getAttribute('data-n'), 'Nominal disalin');
      document.querySelectorAll('#payTabs .chip').forEach(c => c.onclick = () => {
        document.querySelectorAll('#payTabs .chip').forEach(x => x.classList.toggle('on', x === c));
        const q = c.dataset.m === 'qris';
        $('#payBank').style.display = q ? 'none' : ''; $('#payQris').style.display = q ? '' : 'none';
      });
      const f = $('#bkF'); if (!f) return;
      f.addEventListener('change', e => { const x = e.target.files[0]; if (x) { $('#bkName').textContent = x.name; $('#bkDrop').classList.add('has'); } });
      $('#bkForm').onsubmit = async ev => {
        ev.preventDefault();
        const file = f.files[0]; if (!file) return toast('Berkas kosong', 'Pilih bukti transfer dulu.', 'warn');
        const b = $('#bkForm button[type=submit]'); busy(b, true, 'Mengunggah\u2026');
        try {
          const pf = await prepFile(file, 3, 1600);
          await call('submitBukti', S.token, o.id, { mime: pf.mime, data: pf.data });
          toast('Terkirim', 'Bukti dikirim. Menunggu verifikasi.', 'ok');
          navigateTo('pesanan', { id: o.id });
        } catch (er) { busy(b, false); toast('Gagal', er.message, 'bad'); }
      };
    }
  };
};

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// 6. RUANG BACA \u2014 PDF di web, tanpa unduh, dengan tanda air
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
const PDFJS = 'https:\/\/cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER = 'https:\/\/cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
function loadScript(src) {
  return new Promise((res, rej) => {
    if (window.pdfjsLib) return res();
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Gagal memuat pembaca PDF. Periksa koneksi internet.'));
    document.head.appendChild(s);
  });
}
function b64ToU8(b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }

ROUTES.baca = async params => {
  const meta = await call('getBookMeta', S.token, params.id);
  return {
    title: meta.judul,
    html: `<section class="py-8" id="reader"><div class="max-w-4xl mx-auto px-3 sm:px-5">
      <div class="flex items-center justify-between gap-3 mb-4 flex-wrap"><div class="min-w-0"><a class="link-arrow" onclick="navigateTo('${S.role === 'admin' ? 'admin-produk' : 'buku-saya'}')">${icon('arrow_back')} Kembali</a><h1 class="font-display font-bold text-lg truncate">${esc(meta.judul)}</h1></div>
        <div class="flex items-center gap-2"><span class="text-xs text-muted" id="rdCnt"></span><button class="icon-btn" id="rdMinus" aria-label="Perkecil">${icon('remove')}</button><button class="icon-btn" id="rdPlus" aria-label="Perbesar">${icon('add')}</button></div></div>
      <div id="rdLoad" class="card p-6 text-center"><p class="text-sm text-muted mb-3">Memuat buku\u2026 (${meta.chunks} bagian)</p><div class="bar"><i id="rdProg" style="width:0%"></i></div></div>
      <div id="rdPages"></div>
      <p class="text-center text-xs text-muted mt-4">Dibaca atas nama ${esc(meta.watermark)}. Dilarang menyebarluaskan.</p></div></section>`,
    after() {
      const email = meta.watermark;
      let pdf = null, scale = 1.2, io = null, dead = false;
      const block = e => e.preventDefault();
      const keyBlock = e => { if ((e.ctrlKey || e.metaKey) && ['p', 's', 'u'].indexOf(e.key.toLowerCase()) >= 0) e.preventDefault(); };
      const root = $('#reader');
      root.addEventListener('contextmenu', block); root.addEventListener('dragstart', block); document.addEventListener('keydown', keyBlock);
      S.onLeave = () => { dead = true; document.removeEventListener('keydown', keyBlock); if (io) io.disconnect(); if (pdf) { try { pdf.destroy(); } catch (e) { /* abaikan */ } } };

      async function renderPage(n, wrapEl) {
        const page = await pdf.getPage(n);
        const vp = page.getViewport({ scale: scale });
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const cv = document.createElement('canvas');
        cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr);
        cv.style.width = vp.width + 'px'; cv.style.height = vp.height + 'px';
        const ctx = cv.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        // Tanda air dipanggang ke dalam gambar halaman
        ctx.save(); ctx.globalAlpha = 0.11; ctx.fillStyle = '#000'; ctx.font = '600 15px sans-serif'; ctx.rotate(-Math.PI / 7);
        for (let y = -vp.height; y < vp.height * 1.6; y += 120) for (let x = -vp.width * 0.4; x < vp.width * 1.4; x += 300) ctx.fillText(email, x, y);
        ctx.restore();
        wrapEl.innerHTML = ''; wrapEl.appendChild(cv); wrapEl.dataset.done = '1';
      }
      async function build() {
        const host = $('#rdPages'); host.innerHTML = '';
        if (io) io.disconnect();
        const first = await pdf.getPage(1);
        const vp1 = first.getViewport({ scale: scale });
        io = new IntersectionObserver(es => es.forEach(en => {
          if (!en.isIntersecting) return;
          const w = en.target, n = +w.dataset.n;
          $('#rdCnt').textContent = 'Halaman ' + n + ' / ' + pdf.numPages;
          if (!w.dataset.done && !w.dataset.busy) { w.dataset.busy = '1'; renderPage(n, w).catch(() => { w.dataset.busy = ''; }); }
        }), { rootMargin: '700px 0px' });
        for (let i = 1; i <= pdf.numPages; i++) {
          const w = document.createElement('div');
          w.className = 'pg-wrap'; w.dataset.n = i; w.style.width = vp1.width + 'px'; w.style.height = vp1.height + 'px';
          host.appendChild(w); io.observe(w);
        }
      }
      (async () => {
        try {
          await loadScript(PDFJS);
          pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob(['importScripts("' + PDFJS_WORKER + '");'], { type: 'text/javascript' }));
          const parts = [];
          for (let i = 0; i < meta.chunks; i++) {
            const b64 = await call('getBookChunk', S.token, params.id, i);
            if (dead) return;
            parts.push(b64ToU8(b64));
            $('#rdProg').style.width = Math.round((i + 1) / meta.chunks * 100) + '%';
          }
          const u8 = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
          let o = 0; parts.forEach(p => { u8.set(p, o); o += p.length; });
          pdf = await pdfjsLib.getDocument({ data: u8 }).promise;
          $('#rdLoad').style.display = 'none';
          $('#rdCnt').textContent = pdf.numPages + ' halaman';
          const w = Math.min(window.innerWidth - 24, 900);
          const p1 = await pdf.getPage(1);
          scale = Math.max(0.6, Math.min(2, w / p1.getViewport({ scale: 1 }).width));
          await build();
          $('#rdPlus').onclick = () => { scale = Math.min(3, scale + 0.2); build(); };
          $('#rdMinus').onclick = () => { scale = Math.max(0.5, scale - 0.2); build(); };
        } catch (e) { if (!dead) $('#rdLoad').innerHTML = `<p class="text-sm text-muted">${esc(e.message)}</p>`; }
      })();
    }
  };
};
