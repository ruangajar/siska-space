window.__B=(window.__B||'')+'2,';

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// 4. HALAMAN PUBLIK
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
ROUTES.beranda = async () => {
  const d = await pub('getHome');
  const p = d.profil, st = d.stats;
  if (!S.profil) { S.profil = p; renderFooter(); }
  const nama = p.nama || 'Dosen';
  const badge = [p.sinta_id ? 'SINTA ID: ' + p.sinta_id : '', p.nidn ? 'NIDN: ' + p.nidn : ''].filter(Boolean).join(' \u2022 ') || '';
  const foto = p.foto_file_id
    ? `<img src="${imgUrl(p.foto_file_id, 1000)}" alt="${esc(nama)}" referrerpolicy="no-referrer">`
    : `<div class="absolute inset-0 flex items-center justify-center font-display font-extrabold text-on-lime" style="font-size:9rem;opacity:.25">${esc(nama.charAt(0))}</div>`;
  const keahlian = String(L(p, 'bidang_keahlian') || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 4);
  const scholar = safeUrl(p.scholar_url);
  const metrics = [
    [st.publikasi, 'Publikasi', st.sitasi ? st.sitasi + ' total sitasi' : 'Terindeks & terdata'],
    [st.penelitian + st.pengabdian, 'Penelitian & Pengabdian', st.penelitian + ' penelitian \u00b7 ' + st.pengabdian + ' PKM'],
    [st.tahun || st.kegiatan, st.tahun ? 'Tahun Dedikasi' : 'Pelatihan & Kegiatan', st.tahun ? 'Mengajar & meneliti' : 'Narasumber, juri, pelatihan'],
    [st.produk, 'Buku & Karya Digital', 'Tersedia di toko']
  ];
  const html = `
  <section class="force-dark relative overflow-hidden">
    <div class="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-lime blur-3xl opacity-[0.08] pointer-events-none"></div>
    ${wrap(`<div class="pt-6 lg:pt-10 pb-10 lg:pb-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div class="lg:col-span-7 space-y-4 lg:space-y-6 relative z-10 min-w-0">
          <div class="flex items-center gap-4 lg:block">
            <div class="hero-portrait lg:hidden w-[88px] shrink-0" style="border-radius:12px">${foto}</div>
            <div class="min-w-0 space-y-2 lg:space-y-6">
              ${badge ? `<div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card2 border border-line max-w-full"><span class="w-2 h-2 rounded-full bg-lime animate-pulse shrink-0"></span><span class="font-display font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-accent truncate">${esc(badge)}</span></div>` : ''}
              <h1 class="font-display font-extrabold text-[1.75rem] leading-tight sm:text-hero-m md:text-hero">Halo, Saya <span class="text-accent" style="text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px;text-decoration-color:rgba(190,245,0,.4)">${esc(nama)}</span>.</h1>
            </div>
          </div>
          <div class="inline-flex items-center bg-lime text-on-lime px-3 py-1.5 lg:px-4 lg:py-2 rounded max-w-full"><span class="font-display font-bold text-sm md:text-lg uppercase tracking-tight">${L(p, 'hero_label') ? esc(L(p, 'hero_label')) : esc(L(p, 'jabatan') || 'Dosen & Peneliti')}</span><span class="cursor-blink"></span></div>
          <p class="text-soft text-base lg:text-lg max-w-xl">${esc(L(p, 'tagline') || '')}</p>
          <div class="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 pt-1">
            <button class="btn btn-lime justify-center" onclick="navigateTo('kontak')">${icon('mail')} Hubungi Saya</button>
            <button class="btn btn-ghost justify-center" onclick="navigateTo('publikasi')">Lihat Publikasi</button>
            ${p.cv_publik !== 'tidak' ? `<button class="btn btn-ghost justify-center" onclick="openCvPublik()">${icon('download')} Unduh CV</button>` : ''}
            ${scholar ? `<a class="btn btn-ghost justify-center whitespace-nowrap" href="${esc(scholar)}" target="_blank" rel="noopener noreferrer">${icon('school')} Scholar</a>` : ''}
          </div>
        </div>
        <div class="lg:col-span-5 hidden lg:flex justify-center lg:justify-end">
          <div class="hero-portrait w-full max-w-[420px] lg:max-w-none">
            <div class="absolute inset-0 p-5 flex justify-between items-start text-on-lime font-display font-bold text-[11px] tracking-[0.15em] uppercase" style="opacity:.3;z-index:0"><span>[ ${esc(nama)} ]</span></div>
            ${foto}
            ${keahlian.length ? `<div class="absolute right-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-3 py-3 px-1.5 rounded-full bg-bg/90 border border-line"><span class="vtext text-[10px] font-display font-bold uppercase tracking-[0.15em] text-accent">Bidang Keahlian</span></div>` : ''}
            <div class="absolute bottom-4 left-4 z-20 bg-bg/95 px-3.5 py-2 rounded-lg border border-line flex items-center gap-2.5"><span class="w-2.5 h-2.5 rounded-full bg-ok"></span><div class="flex flex-col"><span class="text-xs font-display font-semibold">${esc(p.lab_nama || L(p, 'jabatan') || 'Dosen')}</span><span class="text-[10px] text-soft">${esc(keahlian.join(' \u00b7 '))}</span></div></div>
          </div>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-line grid grid-cols-2 md:grid-cols-4 gap-6">
        ${metrics.map((m, i) => `<div><div class="flex items-baseline gap-1"><span class="font-display font-extrabold text-4xl md:text-metric ${i % 3 === 0 ? 'text-accent' : ''}">${m[0]}</span><span class="font-display font-extrabold text-2xl text-accent">+</span></div><div class="font-display font-semibold text-sm mt-1">${esc(m[1])}</div><div class="text-xs text-muted">${esc(m[2])}</div></div>`).join('')}
      </div></div>`)}
  </section>

  <section class="bg-bg2 border-t border-line py-20">${wrap(`
    ${head('Integrasi Rekam Jejak', 'Satu Pintu Ekosistem Tridharma', 'Rekam jejak pengajaran, penelitian, dan pengabdian yang terdata dan dapat diverifikasi.')}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="card card-hover p-6 flex flex-col justify-between gap-6"><div class="space-y-4"><div class="w-12 h-12 rounded bg-card2 text-accent flex items-center justify-center">${icon('menu_book')}</div><h3 class="font-display font-semibold text-h3">Pendidikan & Ajar</h3><p class="text-sm text-muted">Ruang kelas digital: tugas, presensi, dan nilai untuk mahasiswa.</p></div><a class="link-arrow" onclick="navigateTo('portofolio')">Lihat Portofolio Digital ${icon('arrow_forward')}</a></div>
      <div class="card card-hover p-6 flex flex-col justify-between gap-6"><div class="space-y-4"><div class="w-12 h-12 rounded bg-card2 text-accent flex items-center justify-center">${icon('science')}</div><h3 class="font-display font-semibold text-h3">Penelitian</h3><p class="text-sm text-muted">${st.publikasi} publikasi dan ${st.penelitian} kegiatan penelitian tercatat.</p></div><a class="link-arrow" onclick="navigateTo('publikasi')">Telusuri publikasi ${icon('arrow_forward')}</a></div>
      <div class="card card-hover p-6 flex flex-col justify-between gap-6"><div class="space-y-4"><div class="w-12 h-12 rounded bg-card2 text-accent flex items-center justify-center">${icon('volunteer_activism')}</div><h3 class="font-display font-semibold text-h3">Pengabdian (PKM)</h3><p class="text-sm text-muted">${st.pengabdian} kegiatan pengabdian dan ${st.kegiatan} pelatihan/penjurian/narasumber.</p></div><a class="link-arrow" onclick="navigateTo('tridharma',{kat:'Pengabdian'})">Lihat kegiatan ${icon('arrow_forward')}</a></div>
      <div class="rounded-lg p-6 flex flex-col justify-between gap-6 bg-lime text-on-lime relative overflow-hidden" style="box-shadow:0 0 30px rgba(190,245,0,.15)"><div class="space-y-4 relative z-10"><div class="w-12 h-12 rounded bg-bg text-accent flex items-center justify-center" style="color:#BEF500">${icon('cloud_upload')}</div><div><span class="text-[10px] font-display font-bold uppercase tracking-[0.12em] bg-on-lime px-2 py-0.5 rounded" style="color:#BEF500">Fitur Kolaboratif</span><h3 class="font-display font-bold text-h3 mt-1.5">Unggah Sertifikat</h3></div><p class="text-sm" style="opacity:.8">Panitia atau mahasiswa cukup memakai link dari penyelenggara \u2014 tanpa akun.</p></div><button class="w-full py-2.5 rounded font-display font-bold text-sm flex items-center justify-center gap-2" style="background:#0A0A0A;color:#BEF500" onclick="openUploadCode()">Punya Link / Kode? ${icon('open_in_new')}</button></div>
    </div>
    ${S.role === 'admin' ? `<div class="card p-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-3"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded bg-card2 text-accent flex items-center justify-center">${icon('badge')}</div><div><div class="font-display font-bold">Curriculum Vitae</div><div class="text-sm text-muted">Dibuat otomatis dari data portofolio \u00b7 PDF & Word</div></div></div><button class="btn btn-ghost" onclick="navigateTo('admin-cv')">${icon('download')} Buat CV</button></div>` : ''}`)}</section>

  <section class="py-20">${wrap(`
    ${head('Peer-Reviewed Papers', 'Publikasi & Riset Terbaru', '', `<a class="link-arrow" onclick="navigateTo('publikasi')">Semua publikasi ${icon('arrow_forward')}</a>`)}
    ${d.publikasi.length ? `<div class="rows">${d.publikasi.map(pubRow).join('')}</div>` : empty('Belum ada publikasi ditampilkan', 'Tambahkan atau impor dari Scholar/SINTA di Panel Admin.')}`)}</section>

  <section class="bg-bg2 border-t border-line py-20">${wrap(`
    ${head('Toko Karya Akademik', 'Buku & Karya Digital', '', `<span class="flex items-center gap-2 text-sm text-muted">${icon('verified_user')} Dibaca di web dengan tanda air</span>`)}
    ${d.produk.length ? `<div class="grid grid-cols-2 md:grid-cols-4 gap-4">${d.produk.map(produkCard).join('')}</div><div class="mt-6 text-center"><a class="link-arrow" onclick="navigateTo('toko')">Lihat semua karya ${icon('arrow_forward')}</a></div>` : empty('Belum ada produk aktif')}`)}</section>

  <section class="py-20">${wrap(`
    ${head('Wawasan & Edukasi', 'Blog & Catatan', '', `<a class="link-arrow" onclick="navigateTo('blog')">Kunjungi blog ${icon('arrow_forward')}</a>`)}
    ${d.blog.length ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-6">${d.blog.map(blogCard).join('')}</div>` : empty('Belum ada tulisan terbit')}`)}</section>

  <section class="bg-bg2 border-t border-line py-20">${wrap(`
    ${head('Karya Saya', 'Portofolio Digital', 'Situs web dan aplikasi Android yang saya bangun.', `<a class="link-arrow" onclick="navigateTo('portofolio')">Lihat semua ${icon('arrow_forward')}</a>`)}
    ${d.webSaya.length ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-6">${d.webSaya.map(karyaCard).join('')}</div>` : empty('Belum ada karya yang didaftarkan')}`)}</section>

  <section class="py-20">${wrap(`<div class="force-dark rounded-xl border border-line p-8 lg:p-12 relative overflow-hidden" style="background:linear-gradient(90deg,#141414,#201f1f)"><div class="max-w-2xl space-y-5 relative z-10"><span class="tag">Kolaborasi & Kunjungan Akademik</span><h2 class="font-display font-bold text-h1-m md:text-h1">Tertarik berkolaborasi riset atau mengundang sebagai narasumber?</h2><p class="text-soft">Terbuka untuk kolaborasi publikasi, pembicara seminar/lokakarya, review naskah, dan program pengabdian masyarakat.</p><div class="flex flex-wrap gap-3 pt-1"><button class="btn btn-lime" onclick="navigateTo('kontak')">${icon('send')} Hubungi Saya</button><button class="btn btn-ghost" onclick="navigateTo('tentang')">Tentang Saya</button></div></div></div>`)}</section>`;
  return { html: html, title: '' };
};

ROUTES.publikasi = async () => {
  const data = await pub('getPublikasi');
  const years = uniq(data.map(x => x.tahun)).sort((a, b) => b - a);
  const jenis = uniq(data.map(x => x.jenis));
  const html = `<section class="py-14">${wrap(`${head('Peer-Reviewed Papers', 'Publikasi & Riset', data.length + ' publikasi tercatat')}
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
      <input class="fld" id="fQ" placeholder="Cari judul, penulis, jurnal\u2026">
      <select class="fld" id="fY"><option value="">Semua tahun</option>${years.map(y => `<option>${y}</option>`).join('')}</select>
      <select class="fld" id="fJ"><option value="">Semua jenis</option>${jenis.map(y => `<option>${esc(y)}</option>`).join('')}</select>
    </div><div id="pubList"></div>`)}</section>`;
  return {
    html: html, title: 'Publikasi', after() {
      const draw = () => {
        const q = $('#fQ').value.toLowerCase(), y = $('#fY').value, j = $('#fJ').value;
        const rows = data.filter(p => (!y || String(p.tahun) === y) && (!j || p.jenis === j) &&
          (!q || [p.judul, p.penulis, p.nama_venue, p.indeksasi].join(' ').toLowerCase().indexOf(q) >= 0));
        $('#pubList').innerHTML = rows.length ? `<div class="rows">${rows.map(pubRow).join('')}</div>` : empty('Tidak ada publikasi yang cocok');
      };
      ['fQ', 'fY', 'fJ'].forEach(id => $('#' + id).addEventListener('input', draw));
      draw();
    }
  };
};

ROUTES.tridharma = async params => {
  const data = await pub('getTridharma');
  const cats = ['Penelitian', 'Pengabdian', 'Pelatihan', 'Penjurian', 'Narasumber-Seminar'];
  const st = { kat: params.kat || '' };
  const years = uniq(data.map(x => x.tahun)).sort((a, b) => b - a);
  const html = `<section class="py-14">${wrap(`${head('Tridharma Perguruan Tinggi', 'Penelitian, Pengabdian & Kegiatan', data.length + ' kegiatan tercatat')}
    <div class="flex flex-wrap gap-2 mb-4" id="triChips"><button class="chip" data-k="">Semua</button>${cats.map(c => `<button class="chip" data-k="${c}">${c.replace('-', ' / ')}</button>`).join('')}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5"><input class="fld" id="tQ" placeholder="Cari kegiatan\u2026"><select class="fld" id="tY"><option value="">Semua tahun</option>${years.map(y => `<option>${y}</option>`).join('')}</select></div>
    <div id="triList"></div>`)}</section>`;
  return {
    html: html, title: 'Penelitian & PKM', after() {
      const draw = () => {
        $$('#triChips .chip').forEach(c => c.classList.toggle('on', c.dataset.k === st.kat));
        const q = $('#tQ').value.toLowerCase(), y = $('#tY').value;
        const rows = data.filter(t => (!st.kat || t.kategori === st.kat) && (!y || String(t.tahun) === y) &&
          (!q || [t.judul, t.peran, t.penyelenggara_atau_pendana].join(' ').toLowerCase().indexOf(q) >= 0));
        $('#triList').innerHTML = rows.length ? `<div class="rows">${rows.map(triRow).join('')}</div>` : empty('Tidak ada kegiatan yang cocok');
      };
      $$('#triChips .chip').forEach(c => c.addEventListener('click', () => { st.kat = c.dataset.k; draw(); }));
      ['tQ', 'tY'].forEach(id => $('#' + id).addEventListener('input', draw));
      draw();
    }
  };
};

ROUTES.toko = async () => {
  const list = await pub('getProduk');
  const kats = uniq(list.map(x => x.jenis || 'Karya'));
  const cnt = k => list.filter(x => (x.jenis || 'Karya') === k).length;
  return {
    title: 'Buku & Toko',
    html: `<section class="py-14">${wrap(`${head('Toko Karya Akademik', 'Buku & Karya Digital', 'Buku dibaca langsung di web dengan tanda air pembeli. Pembayaran lewat transfer, konfirmasi cepat.')}
    ${list.length ? `<div class="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div class="flex flex-wrap gap-2" id="tkChips"><button class="chip" data-k="">Semua (${list.length})</button>${kats.map(k => `<button class="chip" data-k="${esc(k)}">${esc(k)} (${cnt(k)})</button>`).join('')}</div>
        <input class="fld md:max-w-xs" id="tkQ" placeholder="Cari judul atau tag\u2026" aria-label="Cari karya"></div>
      <div id="tkList"></div>` : empty('Belum ada produk aktif')}`)}</section>`,
    after() {
      if (!list.length) return;
      const st = { k: '' };
      const draw = () => {
        $$('#tkChips .chip').forEach(c => c.classList.toggle('on', c.dataset.k === st.k));
        const q = $('#tkQ').value.toLowerCase().trim();
        const rows = list.filter(x => (!st.k || (x.jenis || 'Karya') === st.k) &&
          (!q || [x.judul, x.deskripsi, x.tag, x.jenis].join(' ').toLowerCase().indexOf(q) >= 0));
        $('#tkList').innerHTML = rows.length
          ? `<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">${rows.map(produkCard).join('')}</div>`
          : empty('Tidak ada karya yang cocok', 'Coba kategori lain atau ubah kata kunci.');
      };
      $$('#tkChips .chip').forEach(c => c.addEventListener('click', () => { st.k = c.dataset.k; draw(); }));
      $('#tkQ').addEventListener('input', draw);
      draw();
    }
  };
};

ROUTES.blog = async () => {
  const list = await pub('getBlogList');
  return {
    title: 'Blog',
    html: `<section class="py-14">${wrap(`${head('Wawasan & Edukasi', 'Blog Riset & Catatan', 'Tulisan dan isi pikiran seputar riset, pengajaran, dan teknologi.')}
    ${list.length ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${list.map(blogCard).join('')}</div>` : empty('Belum ada tulisan terbit')}`)}</section>`
  };
};

ROUTES['blog-post'] = async params => {
  const b = await getPost(params.slug);
  const title = b.meta_title || b.judul;
  return {
    title: title,
    html: `<article class="py-12"><div class="max-w-3xl mx-auto px-5">
      <a class="link-arrow mb-6 inline-flex" onclick="navigateTo('blog')">${icon('arrow_back')} Semua tulisan</a>
      <div class="flex flex-wrap gap-2 mb-3">${(b.tag || '').split(',').filter(t => t.trim()).map(t => `<span class="tag">${esc(t.trim())}</span>`).join('')}</div>
      <h1 class="font-display font-extrabold text-hero-m leading-tight">${esc(b.judul)}</h1>
      <p class="text-sm text-muted mt-3 mb-8">${fmtTgl(b.tanggal_terbit)} \u2022 ${b.menit} mnt baca</p>
      ${b.gambar_sampul ? `<img src="${imgUrl(b.gambar_sampul, 1200)}" alt="${esc(b.alt_gambar || b.judul)}" class="w-full rounded-lg border border-line mb-8" referrerpolicy="no-referrer">` : ''}
      <div class="prose">${b.isi_html || ''}</div></div></article>`,
    after() {
      let m = document.querySelector('meta[name=description]');
      if (m) m.setAttribute('content', b.ringkasan || '');
    }
  };
};

ROUTES.portofolio = async params => {
  const list = await pub('getWebSaya');
  const JN = ['Web', 'Android', 'Lainnya'].filter(j => list.some(x => (x.jenis || 'Web') === j));
  const cnt = k => list.filter(x => (x.jenis || 'Web') === k).length;
  const st = { k: (params && params.k) || '' };
  return {
    title: 'Portofolio Digital',
    html: `<section class="py-14">${wrap(`${head('Karya Saya', 'Portofolio Digital', 'Situs web dan aplikasi Android yang pernah saya bangun.')}
    ${list.length ? `${JN.length > 1 ? `<div class="flex flex-wrap gap-2 mb-6" id="krChips"><button class="chip" data-k="">Semua (${list.length})</button>${JN.map(k => `<button class="chip" data-k="${k}">${k} (${cnt(k)})</button>`).join('')}</div>` : ''}<div id="krList"></div>` : empty('Belum ada karya yang didaftarkan', 'Situs web dan aplikasi Android akan tampil di sini.')}`)}</section>`,
    after() {
      if (!list.length) return;
      const draw = () => {
        $$('#krChips .chip').forEach(c => c.classList.toggle('on', c.dataset.k === st.k));
        const rows = list.filter(x => !st.k || (x.jenis || 'Web') === st.k);
        $('#krList').innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${rows.map(karyaCard).join('')}</div>`;
      };
      $$('#krChips .chip').forEach(c => c.addEventListener('click', () => { st.k = c.dataset.k; draw(); }));
      draw();
    }
  };
};

ROUTES.tentang = async () => {
  const p = await pub('getProfil');
  const keahlian = String(L(p, 'bidang_keahlian') || '').split(',').map(x => x.trim()).filter(Boolean);
  return {
    title: 'Tentang',
    html: `<section class="py-14">${wrap(`<div class="grid grid-cols-1 md:grid-cols-12 gap-10">
      <div class="md:col-span-4">${p.foto_file_id ? `<img src="${imgUrl(p.foto_file_id, 800)}" alt="${esc(p.nama)}" class="w-full rounded-xl border border-line" referrerpolicy="no-referrer">` : `<div class="aspect-[4/5] rounded-xl bg-lime"></div>`}</div>
      <div class="md:col-span-8 space-y-6">${kicker('Tentang')}<h1 class="font-display font-extrabold text-hero-m">${esc(p.nama || '')}${p.gelar ? ', ' + esc(p.gelar) : ''}</h1>
        <p class="text-soft">${esc([L(p, 'jabatan'), p.afiliasi].filter(Boolean).join(' \u00b7 '))}</p>
        <p class="text-soft whitespace-pre-line">${esc(L(p, 'bio') || '')}</p>
        ${keahlian.length ? `<div><div class="lbl">Bidang keahlian</div><div class="flex flex-wrap gap-2">${keahlian.map(k => `<span class="tag">${esc(k)}</span>`).join('')}</div></div>` : ''}
        ${L(p, 'pendidikan') ? `<div><div class="lbl">Riwayat pendidikan</div><p class="text-soft whitespace-pre-line text-sm">${esc(L(p, 'pendidikan'))}</p></div>` : ''}
        <div class="flex flex-wrap gap-3"><button class="btn btn-lime" onclick="navigateTo('kontak')">${icon('mail')} Hubungi Saya</button>${p.cv_publik !== 'tidak' ? `<button class="btn btn-ghost" onclick="openCvPublik()">${icon('download')} Unduh CV</button>` : ''}</div></div></div>`)}</section>`
  };
};

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// PENGAJARAN, PENGHARGAAN, GALERI, KONTAK & UNDUH CV
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/); return m ? m[1] : ''; };
const drvId = u => { const m = String(u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?(?:[^#]*&)?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/); return m ? m[1] : ''; };
const embedUrl = u => { const y = ytId(u); if (y) return 'https:\/\/www.youtube-nocookie.com/embed/' + y + '?rel=0'; const d = drvId(u); return d ? 'https:\/\/drive.google.com/file/d/' + d + '/preview' : ''; };
const JENIS_IKON = { 'Video': 'play_circle', 'Modul': 'menu_book', 'Slide': 'slideshow', 'Latihan / Tugas': 'assignment', 'Lainnya': 'folder_open' };
const KEPERLUAN = ['Kolaborasi riset', 'Narasumber / seminar', 'Review naskah / jurnal', 'Pengabdian masyarakat', 'Mahasiswa / bimbingan', 'Lainnya'];
let PENG_MAP = {}, AWD_MAP = {}, GAL_CUR = [], GAL_I = 0;

/** Kartu materi ajar: video (YouTube/Drive) diputar di jendela pemutar, modul/slide dibuka di pratinjau atau tab baru */
function pengCard(m) {
  PENG_MAP[m.id] = m;
  const yt = ytId(m.url), link = safeUrl(m.url), can = !!(embedUrl(m.url) || link);
  const thumb = m.sampul_file_id ? imgUrl(m.sampul_file_id, 640) : (yt ? 'https:\/\/i.ytimg.com/vi/' + yt + '/hqdefault.jpg' : '');
  const vid = m.jenis === 'Video', id = esc(m.id);
  return `<article class="card card-hover overflow-hidden flex flex-col">
    <div class="mthumb ${can ? 'cursor-pointer' : ''}" ${can ? `onclick="openMedia('${id}')"` : ''}>
      ${thumb ? `<img src="${esc(thumb)}" alt="${esc(m.judul)}" loading="lazy" referrerpolicy="no-referrer">` : `<div class="mthumb-ph">${icon(JENIS_IKON[m.jenis] || 'folder_open')}</div>`}
      ${vid && can ? `<span class="mplay">${icon('play_arrow')}</span>` : ''}
    </div>
    <div class="p-4 flex flex-col gap-2 flex-1">
      <div class="flex items-center gap-2 flex-wrap"><span class="tag">${esc(m.jenis || 'Materi')}</span>${m.tahun ? `<span class="text-xs text-muted font-semibold">${m.tahun}</span>` : ''}</div>
      <h4 class="font-display font-semibold text-base leading-snug">${esc(m.judul)}</h4>
      ${m.deskripsi ? `<p class="text-sm text-muted">${esc(m.deskripsi)}</p>` : ''}
      ${can ? `<div class="mt-auto pt-2"><button class="btn btn-lime btn-sm" onclick="openMedia('${id}')">${icon(vid ? 'play_arrow' : 'visibility')} ${vid ? 'Putar' : 'Buka'}</button></div>` : ''}
    </div></article>`;
}
function openMedia(id) {
  const m = PENG_MAP[id]; if (!m) return;
  const emb = embedUrl(m.url), link = safeUrl(m.url);
  if (!emb) { if (link) window.open(link, '_blank', 'noopener'); return; }
  modal(`${mHead(m.judul, m.matkul)}<div class="p-3"><div class="mframe ${ytId(m.url) ? '' : 'tall'}"><iframe src="${esc(emb)}" title="${esc(m.judul)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    ${m.deskripsi ? `<p class="text-sm text-soft px-2 pt-3">${esc(m.deskripsi)}</p>` : ''}
    <div class="px-2 pt-3 pb-1 flex justify-end"><a class="link-arrow" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Buka di tab baru ${icon('north_east')}</a></div></div>`, 'xl');
}

ROUTES.pengajaran = async params => {
  const data = await pub('getPengajaran');
  PENG_MAP = {};
  const jenis = uniq(data.map(x => x.jenis)), matkul = uniq(data.map(x => x.matkul));
  const st = { j: (params && params.j) || '' };
  const html = `<section class="py-14">${wrap(`${head('Pengajaran & Media', 'Materi Ajar, Modul & Video', data.length ? data.length + ' materi dari ' + matkul.length + ' mata kuliah' : '')}
    ${data.length ? `<div class="flex flex-wrap gap-2 mb-4" id="pgChips"><button class="chip" data-k="">Semua</button>${jenis.map(j => `<button class="chip" data-k="${esc(j)}">${esc(j)}</button>`).join('')}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"><input class="fld" id="pgQ" placeholder="Cari materi\u2026"><select class="fld" id="pgM"><option value="">Semua mata kuliah</option>${matkul.map(m => `<option>${esc(m)}</option>`).join('')}</select></div>
    <div id="pgList"></div>` : empty('Belum ada materi', 'Modul dan video pengajaran akan muncul di sini.')}`)}</section>`;
  return {
    html: html, title: 'Pengajaran', after() {
      if (!data.length) return;
      const draw = () => {
        $$('#pgChips .chip').forEach(c => c.classList.toggle('on', c.dataset.k === st.j));
        const q = $('#pgQ').value.toLowerCase(), mk = $('#pgM').value;
        const rows = data.filter(r => (!st.j || r.jenis === st.j) && (!mk || r.matkul === mk) && (!q || [r.judul, r.deskripsi, r.matkul].join(' ').toLowerCase().indexOf(q) >= 0));
        const groups = [], idx = {};
        rows.forEach(r => { const k = r.matkul || 'Lainnya'; if (!(k in idx)) { idx[k] = groups.length; groups.push({ k: k, items: [] }); } groups[idx[k]].items.push(r); });
        $('#pgList').innerHTML = groups.length ? groups.map(g => `<div class="mb-10"><div class="flex items-center gap-3 mb-4 flex-wrap"><h3 class="font-display font-bold text-h3">${esc(g.k)}</h3><span class="tag tag-mute">${g.items.length} materi</span></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${g.items.map(pengCard).join('')}</div></div>`).join('') : empty('Tidak ada materi yang cocok');
      };
      $$('#pgChips .chip').forEach(c => c.addEventListener('click', () => { st.j = c.dataset.k; draw(); }));
      ['pgQ', 'pgM'].forEach(id => $('#' + id).addEventListener('input', draw));
      draw();
    }
  };
};

function awdRow(a) {
  AWD_MAP[a.id] = a;
  const link = safeUrl(a.link);
  const meta = [a.berlaku_hingga ? 'Berlaku hingga ' + a.berlaku_hingga : '', a.kredensial_id ? 'ID: ' + a.kredensial_id : ''].filter(Boolean).join(' \u00b7 ');
  return `<article class="row-item grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
    <div class="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-2"><span class="tag">${esc(a.jenis || 'Sertifikasi')}</span><span class="text-sm text-muted font-semibold">${a.tahun || ''}</span></div>
    <div class="lg:col-span-7 space-y-1"><h3 class="font-display font-semibold text-base">${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer" class="hover:text-accent">${esc(a.judul)}</a>` : esc(a.judul)}</h3>
      ${a.penerbit ? `<p class="text-sm text-muted">${esc(a.penerbit)}</p>` : ''}${meta ? `<p class="text-xs text-muted">${esc(meta)}</p>` : ''}</div>
    <div class="lg:col-span-3 flex lg:justify-end items-center gap-2">
      ${a.gambar_file_id ? `<button class="btn btn-ghost btn-sm" onclick="openAward('${esc(a.id)}')">${icon('workspace_premium')} Lihat bukti</button>` : ''}
      ${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer" class="icon-btn" title="Verifikasi / tautan">${icon('open_in_new')}</a>` : ''}
    </div></article>`;
}
function openAward(id) {
  const a = AWD_MAP[id]; if (!a) return;
  modal(`${mHead(a.judul, [a.penerbit, a.tahun].filter(Boolean).join(' \u00b7 '))}<div class="p-4 text-center"><img src="${imgUrl(a.gambar_file_id, 1600)}" alt="${esc(a.judul)}" class="max-w-full mx-auto rounded bg-white" style="max-height:72vh" referrerpolicy="no-referrer"></div>`, 'wide');
}
ROUTES.penghargaan = async params => {
  const data = await pub('getPenghargaan');
  AWD_MAP = {};
  const jenis = uniq(data.map(x => x.jenis));
  const st = { j: (params && params.j) || '' };
  const html = `<section class="py-14">${wrap(`${head('Rekam Jejak Profesional', 'Sertifikasi & Penghargaan', data.length ? data.length + ' pencapaian tercatat' : '')}
    ${data.length ? `<div class="flex flex-wrap gap-2 mb-5" id="awChips"><button class="chip" data-k="">Semua</button>${jenis.map(j => `<button class="chip" data-k="${esc(j)}">${esc(j)}</button>`).join('')}</div><div id="awList"></div>` : empty('Belum ada sertifikasi atau penghargaan', 'Daftar pencapaian akan muncul di sini.')}`)}</section>`;
  return {
    html: html, title: 'Sertifikasi & Penghargaan', after() {
      if (!data.length) return;
      const draw = () => {
        $$('#awChips .chip').forEach(c => c.classList.toggle('on', c.dataset.k === st.j));
        const rows = data.filter(r => !st.j || r.jenis === st.j);
        $('#awList').innerHTML = rows.length ? `<div class="rows">${rows.map(awdRow).join('')}</div>` : empty('Tidak ada data pada kategori ini');
      };
      $$('#awChips .chip').forEach(c => c.addEventListener('click', () => { st.j = c.dataset.k; draw(); }));
      draw();
    }
  };
};

function openGaleri(i) {
  const n = GAL_CUR.length, g = GAL_CUR[i]; if (!g) return;
  GAL_I = i;
  const meta = [g.kategori, g.tahun, g.lokasi].filter(Boolean).join(' \u00b7 ');
  modal(`${mHead(g.judul, meta)}<div class="p-3"><div class="glb"><img id="glbImg" src="${imgUrl(g.gambar_file_id, 1600)}" alt="${esc(g.judul)}" referrerpolicy="no-referrer">
    ${n > 1 ? `<button class="glb-nav glb-prev" onclick="glbGo(-1)" aria-label="Sebelumnya">${icon('chevron_left')}</button><button class="glb-nav glb-next" onclick="glbGo(1)" aria-label="Berikutnya">${icon('chevron_right')}</button>` : ''}</div>
    ${g.keterangan ? `<p class="text-sm text-soft px-2 pt-3 whitespace-pre-line">${esc(g.keterangan)}</p>` : ''}${n > 1 ? `<p class="text-xs text-muted px-2 pt-2">${i + 1} / ${n}</p>` : ''}</div>`, 'xl');
}
function glbGo(d) { const n = GAL_CUR.length; if (n > 1) openGaleri((GAL_I + d + n) % n); }
document.addEventListener('keydown', e => {
  if (!document.getElementById('glbImg')) return;
  if (e.key === 'ArrowLeft') glbGo(-1); else if (e.key === 'ArrowRight') glbGo(1); else if (e.key === 'Escape') closeModal();
});
/** Unduh CV untuk pengunjung: pilih gaya, lalu pratinjau cetak (Simpan sebagai PDF) */
function openCvPublik() {
  modal(`${mHead('Unduh CV', 'Dibuat otomatis dari data yang tampil di situs ini')}
    <form id="cvPub" class="p-5 space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label class="card p-4 cursor-pointer"><input type="radio" name="g" value="modern" checked style="accent-color:#BEF500"> <b>CV Modern</b><p class="help">Desain berwarna dengan foto. Cocok untuk kolaborasi dan portofolio.</p></label>
        <label class="card p-4 cursor-pointer"><input type="radio" name="g" value="ats" style="accent-color:#BEF500"> <b>CV ATS</b><p class="help">Hitam putih, satu kolom. Cocok untuk sistem seleksi dan pelamaran.</p></label></div>
      <div><label class="lbl">Bahasa CV</label><select class="fld" name="cl"><option value="id" ${LANG === 'id' ? 'selected' : ''}>Bahasa Indonesia</option><option value="en" ${LANG === 'en' ? 'selected' : ''}>English</option></select></div>
      <p class="help">Pratinjau akan terbuka. Klik <b>Cetak / Simpan PDF</b>, lalu pilih tujuan <b>Simpan sebagai PDF</b>.</p>
      <div class="flex justify-end gap-2"><button type="button" class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-lime" type="submit">${icon('download')} Buat CV</button></div></form>`);
  const f = $('#cvPub');
  f.onsubmit = async e => {
    e.preventDefault();
    const g = ($('[name=g]:checked', f) || {}).value || 'modern';
    const b = $('button[type=submit]', f); busy(b, true, 'Menyiapkan CV\u2026');
    try {
      const d = await call('getCvPublik', { foto: g === 'modern' });
      closeModal();
      cvOpen(d, g, ['Publikasi', 'Penelitian', 'Pengabdian', 'Pelatihan', 'Penjurian', 'Narasumber-Seminar'], ($('[name=cl]', f) || {}).value || 'id');
    } catch (er) { busy(b, false); toast('Gagal', er.message, 'bad'); }
  };
}

ROUTES.pembicara = async () => {
  const [p, topik, tri, gal] = await Promise.all([pub('getProfil'), pub('getTopik'), pub('getTridharma'), pub('getGaleri')]);
  const riwayat = tri.filter(t => t.kategori === 'Narasumber-Seminar').sort((a, b) => b.tahun - a.tahun);
  const foto = gal.filter(g => g.kategori === 'Seminar & Pelatihan').slice(0, 6);
  const keahlian = String(L(p, 'bidang_keahlian') || '').split(',').map(x => x.trim()).filter(Boolean);
  const intro = L(p, 'pembicara_intro') || 'Bersedia menjadi narasumber seminar, workshop, pelatihan, dan kuliah tamu. Silakan lihat topik yang dapat saya bawakan di bawah ini, lalu kirim undangan atau pertanyaan Anda lewat formulir.';
  const undang = `navigateTo('kontak',{keperluan:'Narasumber / seminar'})`;
  GAL_CUR = foto;
  const topikCard = t => `<article class="card card-hover p-5 flex flex-col gap-2">
    <div class="flex items-center gap-2 flex-wrap">${t.format ? `<span class="tag tag-mute tag-s">${esc(t.format)}</span>` : ''}${t.sasaran ? `<span class="text-xs text-muted">${esc(t.sasaran)}</span>` : ''}</div>
    <h3 class="font-display font-semibold text-base leading-snug">${esc(t.judul)}</h3>${t.deskripsi ? `<p class="text-sm text-muted whitespace-pre-line">${esc(t.deskripsi)}</p>` : ''}</article>`;
  const rwRow = t => { const link = safeUrl(t.link); return `<article class="row-item grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
    <div class="lg:col-span-2"><span class="text-sm text-muted font-semibold">${t.tahun || ''}</span></div>
    <div class="lg:col-span-9 space-y-1"><h3 class="font-display font-semibold text-base">${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer" class="hover:text-accent">${esc(t.judul)}</a>` : esc(t.judul)}</h3>
      ${[t.peran, t.penyelenggara_atau_pendana].filter(Boolean).length ? `<p class="text-sm text-muted">${esc([t.peran, t.penyelenggara_atau_pendana].filter(Boolean).join(' \u00b7 '))}</p>` : ''}</div>
    <div class="lg:col-span-1 flex lg:justify-end">${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer" class="icon-btn" title="Buka tautan">${icon('open_in_new')}</a>` : ''}</div></article>`; };
  return {
    title: 'Pembicara',
    html: `<section class="py-14">${wrap(`<div class="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6"><div>${kicker('Narasumber & Pembicara')}<h1 class="font-display font-bold text-[1.625rem] md:text-[2rem] leading-tight mt-1">Undang Saya Sebagai Pembicara</h1></div><button class="btn btn-ghost btn-sm self-start md:self-auto" onclick="${undang}">${icon('mail')} Undang Saya</button></div>
      <div class="card p-5 mb-9 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"><div class="md:col-span-8 space-y-3"><p class="text-soft whitespace-pre-line">${esc(intro)}</p>
        ${keahlian.length ? `<div class="flex flex-wrap gap-2">${keahlian.map(k => `<span class="tag tag-mute tag-s">${esc(k)}</span>`).join('')}</div>` : ''}</div>
        <div class="md:col-span-4 grid grid-cols-2 gap-4 text-center md:border-l md:border-line"><div><div class="font-display font-semibold text-3xl">${riwayat.length}</div><div class="text-[0.7rem] text-muted uppercase tracking-wider mt-0.5">Kali menjadi narasumber</div></div>
        <div><div class="font-display font-semibold text-3xl">${topik.length}</div><div class="text-[0.7rem] text-muted uppercase tracking-wider mt-0.5">Topik tersedia</div></div></div></div>
      <div class="mb-9">${kicker('Topik')}<h2 class="font-display font-semibold text-xl md:text-2xl mt-1 mb-4">Topik yang Dapat Saya Bawakan</h2>
        ${topik.length ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">${topik.map(topikCard).join('')}</div>` : empty('Topik pembicaraan segera ditambahkan', 'Sementara itu, silakan hubungi saya langsung untuk membahas kebutuhan acara Anda.')}</div>
      <div class="mb-9">${kicker('Rekam jejak')}<h2 class="font-display font-semibold text-xl md:text-2xl mt-1 mb-4">Riwayat Narasumber</h2>
        ${riwayat.length ? `<div class="rows">${riwayat.map(rwRow).join('')}</div>` : empty('Belum ada riwayat narasumber tercatat')}</div>
      ${foto.length ? `<div class="mb-9"><div class="flex items-end justify-between gap-3 mb-4"><div>${kicker('Dokumentasi')}<h2 class="font-display font-semibold text-xl md:text-2xl mt-1">Di Atas Panggung</h2></div></div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">${foto.map((g, i) => `<figure class="gal-i" style="margin:0" onclick="openGaleri(${i})"><img src="${imgUrl(g.gambar_file_id, 700)}" alt="${esc(g.judul)}" loading="lazy" referrerpolicy="no-referrer"><figcaption><b>${esc(g.judul)}</b></figcaption></figure>`).join('')}</div></div>` : ''}
      <div class="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"><div><h3 class="font-display font-semibold text-lg">Tertarik mengundang saya?</h3><p class="text-sm text-muted mt-0.5">Ceritakan acara, tanggal, dan audiensnya. Saya balas lewat email.</p></div>
        <button class="btn btn-lime" onclick="${undang}">${icon('mail')} Kirim Undangan</button></div>`)}</section>`
  };
};

ROUTES.kontak = async params => {
  const p = await pub('getProfil');
  const mail = p.email_kontak || p.email;
  const links = [['Google Scholar', p.scholar_url, 'school'], ['SINTA', p.sinta_url, 'lan'], ['Scopus', p.scopus_url, 'travel_explore'], ['ORCID', p.orcid_url, 'badge']].filter(x => safeUrl(x[1]));
  const pre = (params && params.keperluan) || '';
  return {
    title: 'Kontak & Kolaborasi',
    html: `<section class="py-14">${wrap(`<div class="max-w-2xl mb-10">${kicker('Kontak & Kolaborasi')}<h1 class="font-display font-extrabold text-hero-m mt-1 mb-3">Mari Berkolaborasi</h1>
      <p class="text-soft">Terbuka untuk kolaborasi publikasi, narasumber seminar/lokakarya, review naskah, dan program pengabdian masyarakat. Tulis kebutuhan Anda, saya balas lewat email.</p></div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7" id="ctBox">
          <form id="ctForm" class="card p-6 space-y-4" novalidate>
            <h3 class="font-display font-bold text-lg">Kirim pesan</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="lbl">Nama *</label><input class="fld" name="nama" maxlength="100" autocomplete="name"></div><div><label class="lbl">Email *</label><input class="fld" type="email" name="email" maxlength="120" autocomplete="email"></div></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="lbl">Instansi (opsional)</label><input class="fld" name="instansi" maxlength="120" autocomplete="organization"></div><div><label class="lbl">Keperluan</label><select class="fld" name="keperluan">${KEPERLUAN.map(k => `<option ${k === pre ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div></div>
            <div><label class="lbl">Pesan *</label><textarea class="fld" name="pesan" rows="6" maxlength="2000" placeholder="Ceritakan singkat rencana atau kebutuhan Anda\u2026"></textarea><p class="help"><span id="ctN">0</span>/2000 karakter</p></div>
            <div style="position:absolute;left:-9999px;top:auto" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
            <button class="btn btn-lime" type="submit">${icon('send')} Kirim Pesan</button>
          </form></div>
        <div class="lg:col-span-5 space-y-4">
          <div class="card p-6 space-y-4"><h3 class="font-display font-bold text-lg">Kontak langsung</h3>
            ${mail ? `<div class="flex items-center gap-3"><span class="text-accent">${icon('mail')}</span><a class="hover:text-accent break-all" href="mailto:${esc(mail)}">${esc(mail)}</a></div>` : ''}
            ${p.telepon ? `<div class="flex items-center gap-3"><span class="text-accent">${icon('call')}</span><span>${esc(p.telepon)}</span></div>` : ''}
            ${links.map(l => `<div class="flex items-center gap-3"><span class="text-accent">${icon(l[2])}</span><a class="hover:text-accent" target="_blank" rel="noopener noreferrer" href="${esc(safeUrl(l[1]))}">${l[0]}</a></div>`).join('')}
            ${!mail && !p.telepon && !links.length ? '<p class="text-sm text-muted">Gunakan formulir di samping.</p>' : ''}</div>
          ${p.cv_publik !== 'tidak' ? `<div class="card p-6 flex items-center justify-between gap-3 flex-wrap"><div><h3 class="font-display font-bold">Curriculum Vitae</h3><p class="text-sm text-muted">Versi Modern atau ATS, siap cetak PDF.</p></div><button class="btn btn-ghost" onclick="openCvPublik()">${icon('download')} Unduh CV</button></div>` : ''}
        </div></div>`)}</section>`,
    after() {
      const f = $('#ctForm'); if (!f) return;
      f.pesan.addEventListener('input', () => { $('#ctN').textContent = f.pesan.value.length; });
      f.onsubmit = async e => {
        e.preventDefault();
        const v = { nama: f.nama.value.trim(), email: f.email.value.trim(), instansi: f.instansi.value.trim(), keperluan: f.keperluan.value, pesan: f.pesan.value.trim(), website: f.website.value };
        if (v.nama.length < 2) return toast('Belum lengkap', 'Nama wajib diisi.', 'warn');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return toast('Belum lengkap', 'Isi email yang valid agar saya bisa membalas.', 'warn');
        if (v.pesan.length < 10) return toast('Belum lengkap', 'Pesan terlalu singkat (minimal 10 karakter).', 'warn');
        const b = $('button[type=submit]', f); busy(b, true, 'Mengirim\u2026');
        try {
          await call('kirimPesan', v);
          $('#ctBox').innerHTML = `<div class="card p-8 text-center space-y-3"><div class="text-5xl text-accent">${icon('mark_email_read')}</div><h3 class="font-display font-bold text-xl">Pesan terkirim</h3>
            <p class="text-soft text-sm">Terima kasih, ${esc(v.nama)}. Balasan akan dikirim ke <b>${esc(v.email)}</b>.</p><button class="btn btn-ghost" onclick="navigateTo('kontak')">Kirim pesan lain</button></div>`;
        } catch (er) { busy(b, false); toast('Gagal mengirim', er.message, 'bad'); }
      };
    }
  };
};


const PRIVASI_TXT = {
  id: `<p>Halaman ini menjelaskan data apa yang dikumpulkan situs ini dan bagaimana data tersebut digunakan.</p>
<h2>Data yang dikumpulkan</h2>
<ul><li><b>Formulir kontak</b>: nama, email, instansi (bila diisi), keperluan, dan isi pesan, untuk membalas pesan Anda.</li><li><b>Pesanan</b>: nama dan email pembeli, untuk memproses pesanan dan mengirim akses buku.</li><li><b>Bukti pembayaran</b>: hanya untuk verifikasi pembayaran oleh pemilik situs.</li><li><b>Sertifikat yang diunggah</b>: beserta nama pengunggah dan pemilik sertifikat, untuk didokumentasikan sebagai rekam jejak dan, bila disetujui, ditampilkan di situs.</li></ul>
<h2>Penggunaan dan penyimpanan</h2>
<p>Data disimpan di layanan Google (Sheets, Drive, dan Gmail) milik pemilik situs dan tidak dijual. Berkas privat tidak ditampilkan kepada publik.</p>
<h2>Penyimpanan di browser</h2>
<p>Situs menyimpan pilihan tema, pilihan bahasa, dan salinan data publik di browser Anda agar halaman lebih cepat dibuka. Anda dapat menghapusnya lewat pengaturan browser.</p>
<h2>Layanan pihak ketiga</h2>
<p>Situs ini dihosting di GitHub Pages dan memuat font, gambar, atau video dari layanan seperti Google dan YouTube. Layanan tersebut dapat menerima data teknis, misalnya alamat IP dan jenis browser, sesuai kebijakan privasi masing-masing.</p>
<h2>Iklan dan cookie</h2>
<p>Halaman blog dapat menampilkan iklan dari Google AdSense. Vendor pihak ketiga, termasuk Google, menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan Anda sebelumnya ke situs ini atau situs lain. Anda dapat menonaktifkan iklan yang dipersonalisasi di <a href="https://adssettings.google.com" rel="noopener">Setelan Iklan Google</a>, dan mempelajari <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">cara Google menggunakan data dari situs yang memakai layanannya</a>.</p>
<h2>Hak Anda</h2>
<p>Anda dapat meminta melihat, memperbaiki, atau menghapus data Anda dengan menghubungi pemilik situs melalui <a href="{KONTAK}">halaman Kontak</a>.</p>`,
  en: `<p>This page explains what data this site collects and how it is used.</p>
<h2>Data collected</h2>
<ul><li><b>Contact form</b>: name, email, institution (if provided), purpose, and message, used to reply to you.</li><li><b>Orders</b>: buyer name and email, used to process orders and deliver book access.</li><li><b>Proof of payment</b>: used only by the site owner to verify payment.</li><li><b>Uploaded certificates</b>: with the names of the uploader and the certificate holder, kept as a record of activities and, if approved, shown on the site.</li></ul>
<h2>Use and storage</h2>
<p>Data is stored in Google services (Sheets, Drive, and Gmail) owned by the site owner and is not sold. Private files are not shown to the public.</p>
<h2>Browser storage</h2>
<p>The site stores your theme choice, language choice, and a copy of public data in your browser so pages open faster. You can clear it in your browser settings.</p>
<h2>Third-party services</h2>
<p>This site is hosted on GitHub Pages and loads fonts, images, or videos from services such as Google and YouTube. These services may receive technical data, such as your IP address and browser type, under their own privacy policies.</p>
<h2>Ads and cookies</h2>
<p>Blog pages may show ads from Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other sites. You can turn off personalised ads in <a href="https://adssettings.google.com" rel="noopener">Google Ads Settings</a> and learn <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses data from sites that use its services</a>.</p>
<h2>Your rights</h2>
<p>You may ask to see, correct, or delete your data by contacting the site owner through the <a href="{KONTAK}">Contact page</a>.</p>`
};
ROUTES.privasi = async () => ({
  title: 'Kebijakan Privasi',
  html: `<section class="py-14"><div class="max-w-3xl mx-auto px-5">${kicker('Legal')}<h1 class="font-display font-extrabold text-hero-m mt-1 mb-6">Kebijakan Privasi</h1>
  <div class="prose">${PRIVASI_TXT[LANG === 'en' ? 'en' : 'id'].replace('href="{KONTAK}"', `href="kontak/" onclick="navigateTo('kontak');return false"`)}</div></div></section>`
});

// \u2500\u2500 Unggah sertifikat lewat link \u2500\u2500
function openUploadCode() {
  modal(`${mHead('Unggah Sertifikat', 'Tempel link atau kode unggah dari penyelenggara')}<form class="p-5 space-y-4" id="ucForm">
    <div><label class="lbl">Link / kode unggah</label><input class="fld" id="ucVal" required placeholder="Tempel link atau kode, mis. a1b2c3d4e5"></div>
    <div class="flex justify-end gap-2"><button type="button" class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-lime" type="submit">Lanjut</button></div></form>`);
  $('#ucForm').onsubmit = e => {
    e.preventDefault();
    const v = $('#ucVal').value.trim();
    const m = v.match(/[?&]u=([\w-]+)/);
    closeModal();
    navigateTo('unggah', { token: m ? m[1] : v });
  };
}

ROUTES.unggah = async params => {
  const info = await call('getUploadInfo', params.token);
  return {
    title: 'Unggah Sertifikat',
    html: `<section class="py-14"><div class="max-w-xl mx-auto px-5">${kicker('Unggah Sertifikat')}<h1 class="font-display font-extrabold text-h1-m mt-1">${esc(info.nama_kegiatan)}</h1>
      <p class="text-soft text-sm mt-2 mb-6">Tidak perlu akun. Sertifikat akan ditinjau pemilik sebelum ditampilkan. Format PDF/JPG/PNG, maksimal ${info.max_mb} MB.</p>
      <form class="card p-6 space-y-4" id="upForm">
        <div><label class="lbl">Nama Anda (pengunggah)</label><input class="fld" id="upA" required maxlength="80"></div>
        <div><label class="lbl">Nama pemilik sertifikat</label><input class="fld" id="upB" required maxlength="80" placeholder="Nama yang tertera di sertifikat"></div>
        <div><label class="lbl">Email (opsional)</label><input class="fld" type="email" id="upE" maxlength="100"></div>
        <input class="hp" id="upW" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div><label class="lbl">Berkas sertifikat</label><label class="drop block" id="upDrop"><span class="text-3xl text-muted">${icon('upload_file')}</span><p class="text-sm text-muted mt-1" id="upName">Klik untuk memilih berkas</p><input type="file" id="upF" accept=".pdf,image/png,image/jpeg" class="hp"></label></div>
        <button class="btn btn-lime w-full" type="submit">${icon('send')} Kirim</button></form>
      <div id="upDone"></div></div></section>`,
    after() {
      $('#upF').addEventListener('change', e => { const f = e.target.files[0]; $('#upName').textContent = f ? f.name : 'Klik untuk memilih berkas'; $('#upDrop').classList.toggle('has', !!f); });
      $('#upForm').onsubmit = async ev => {
        ev.preventDefault();
        const f = $('#upF').files[0];
        if (!f) return toast('Berkas kosong', 'Pilih berkas sertifikat dulu.', 'warn');
        const b = $('#upForm button[type=submit]');
        busy(b, true, 'Mengunggah\u2026');
        try {
          const pf = await prepFile(f, info.max_mb, 1600);
          const r = await call('submitSertifikat', params.token, { nama_pengunggah: $('#upA').value, nama_penerima: $('#upB').value, email: $('#upE').value, website: $('#upW').value, mime: pf.mime, data: pf.data });
          $('#upForm').style.display = 'none';
          $('#upDone').innerHTML = `<div class="card p-6 text-center space-y-3"><div class="text-5xl text-ok">${icon('check_circle')}</div><h2 class="font-display font-bold text-xl">Berhasil diunggah</h2><p class="text-sm text-muted">Simpan kode tanda terima ini untuk memeriksa status:</p><div class="font-display font-extrabold text-3xl tracking-widest text-accent">${esc(r.kode)}</div><button class="btn btn-ghost" onclick="navigateTo('status',{kode:'${esc(r.kode)}'})">Lihat status</button></div>`;
        } catch (e) { busy(b, false); toast('Gagal', e.message, 'bad'); }
      };
    }
  };
};

ROUTES.status = async params => {
  let box = '';
  if (params.kode) {
    try {
      const s = await call('getStatusSertifikat', params.kode);
      const cls = s.status === 'Disetujui' ? 'tag-ok' : s.status === 'Ditolak' ? 'tag-bad' : 'tag-warn';
      box = `<div class="card p-6 space-y-2 mt-6"><div class="flex items-center justify-between"><span class="font-display font-bold">${esc(s.kode)}</span><span class="tag ${cls}">${esc(s.status)}</span></div><p class="text-sm text-soft">${esc(s.kegiatan)} \u2014 ${esc(s.nama)}</p><p class="text-xs text-muted">Diunggah ${fmtTgl(s.waktu)}</p>${s.catatan ? `<p class="text-sm text-muted">Catatan: ${esc(s.catatan)}</p>` : ''}</div>`;
    } catch (e) { box = `<div class="card p-5 mt-6 text-sm text-muted">${esc(e.message)}</div>`; }
  }
  return {
    title: 'Status Unggahan',
    html: `<section class="py-14"><div class="max-w-xl mx-auto px-5">${kicker('Status')}<h1 class="font-display font-extrabold text-h1-m mt-1 mb-5">Cek Status Unggahan</h1>
      <form class="flex gap-2" id="stForm"><input class="fld" id="stK" placeholder="Kode tanda terima, mis. SRT-AB12CD" value="${esc(params.kode || '')}" required><button class="btn btn-lime" type="submit">Cek</button></form>${box}</div></section>`,
    after() { $('#stForm').onsubmit = e => { e.preventDefault(); navigateTo('status', { kode: $('#stK').value.trim() }); }; }
  };
};
