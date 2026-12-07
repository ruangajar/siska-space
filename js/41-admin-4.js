window.__B=(window.__B||'')+'8,';

// ════════════════════════════════════════════════════════
// PANEL ADMIN — Pengajaran, Sertifikasi & Penghargaan, Galeri, Pesan masuk
// ════════════════════════════════════════════════════════
const JENIS_AJAR = ['Video', 'Modul', 'Slide', 'Latihan / Tugas', 'Lainnya'];
const GAL_KAT = ['Pengajaran', 'Penelitian', 'Pengabdian', 'Seminar & Pelatihan', 'Lainnya'];
const urutNum = r => { const n = parseFloat(r.urutan); return n > 0 ? n : 9999; };

CRUD.Pengajaran = {
  nav: 'admin-pengajaran', title: 'Pengajaran & Media',
  cols: [['urutan', '#'], ['matkul', 'Mata kuliah'], ['jenis', 'Jenis'], ['judul', 'Judul'], ['status_tampil', 'Tampil', 'bool']],
  sort: (a, b) => String(a.matkul || '').localeCompare(String(b.matkul || '')) || urutNum(a) - urutNum(b) || String(a.judul || '').localeCompare(String(b.judul || '')),
  defaults: { jenis: 'Video' },
  fields: [
    { k: 'matkul', l: 'Mata kuliah', req: 1, help: 'Tulis sama persis untuk materi dari mata kuliah yang sama, mis. "Konsep Sistem Informasi (KSI)". Di situs, materi dikelompokkan menurut nama ini.' },
    { k: 'jenis', l: 'Jenis', t: 'select', o: JENIS_AJAR },
    { k: 'judul', l: 'Judul materi', req: 1 },
    { k: 'deskripsi', l: 'Deskripsi singkat', t: 'textarea' },
    { k: 'url', l: 'Tautan materi (YouTube, Google Drive, atau situs lain)', help: 'Video YouTube dan berkas Google Drive diputar/dibuka langsung di situs (untuk Drive: Bagikan → "Siapa saja yang memiliki link"). Tautan lain dibuka di tab baru.' },
    { k: 'sampul_file_id', l: 'Gambar sampul (opsional)', t: 'image', folder: 'galeri', help: 'Video YouTube otomatis memakai gambar bawaan YouTube bila sampul kosong.' },
    { k: 'tahun', l: 'Tahun', t: 'number' },
    { k: 'urutan', l: 'Urutan tampil (angka kecil = lebih awal)', t: 'number' },
    { k: 'status_tampil', l: 'Tampilkan di web', t: 'bool' }
  ]
};
CRUD.Penghargaan = {
  nav: 'admin-penghargaan', title: 'Sertifikasi & Penghargaan',
  cols: [['tahun', 'Tahun'], ['jenis', 'Jenis'], ['judul', 'Judul'], ['penerbit', 'Penerbit'], ['status_tampil', 'Tampil', 'bool']],
  defaults: { jenis: 'Sertifikasi' },
  fields: [
    { k: 'jenis', l: 'Jenis', t: 'select', o: ['Sertifikasi', 'Penghargaan', 'Lainnya'] },
    { k: 'judul', l: 'Nama sertifikasi / penghargaan', req: 1 },
    { k: 'penerbit', l: 'Lembaga penerbit / pemberi' },
    { k: 'tahun', l: 'Tahun diperoleh', t: 'number', req: 1 },
    { k: 'berlaku_hingga', l: 'Berlaku hingga (opsional, mis. 2028)' },
    { k: 'kredensial_id', l: 'Nomor / ID kredensial (opsional)' },
    { k: 'link', l: 'Link verifikasi (opsional)' },
    { k: 'gambar_file_id', l: 'Gambar sertifikat / piagam (opsional)', t: 'image', folder: 'galeri', help: 'Gambar ini tampil untuk umum. Hindari dokumen yang memuat data pribadi sensitif (nomor KTP, alamat rumah, dsb.).' },
    { k: 'urutan', l: 'Urutan tampil (pada tahun yang sama)', t: 'number' },
    { k: 'status_tampil', l: 'Tampilkan di web', t: 'bool' }
  ]
};
CRUD.Galeri = {
  nav: 'admin-galeri', title: 'Galeri Kegiatan',
  cols: [['gambar_file_id', 'Foto', 'img'], ['tahun', 'Tahun'], ['judul', 'Judul'], ['kategori', 'Kategori'], ['status_tampil', 'Tampil', 'bool']],
  defaults: { kategori: 'Pengajaran' },
  fields: [
    { k: 'gambar_file_id', l: 'Foto', t: 'image', folder: 'galeri', req: 1, help: 'JPG/PNG/WebP. Otomatis dikecilkan di browser sebelum diunggah.' },
    { k: 'judul', l: 'Judul / nama kegiatan', req: 1 },
    { k: 'keterangan', l: 'Keterangan (opsional)', t: 'textarea' },
    { k: 'kategori', l: 'Kategori', t: 'select', o: GAL_KAT },
    { k: 'tahun', l: 'Tahun', t: 'number' },
    { k: 'lokasi', l: 'Lokasi (opsional)' },
    { k: 'urutan', l: 'Urutan tampil (kosong = terbaru dulu)', t: 'number' },
    { k: 'status_tampil', l: 'Tampilkan di web', t: 'bool' }
  ]
};
CRUD.Topik_Pembicara = {
  nav: 'admin-topik', title: 'Topik Pembicara',
  cols: [['urutan', '#'], ['judul', 'Topik'], ['format', 'Format'], ['sasaran', 'Sasaran'], ['status_tampil', 'Tampil', 'bool']],
  sort: (a, b) => urutNum(a) - urutNum(b) || String(a.judul || '').localeCompare(String(b.judul || '')),
  defaults: { format: 'Seminar' },
  fields: [
    { k: 'judul', l: 'Judul topik', req: 1, help: 'Tulis seperti judul materi yang akan ditawarkan ke penyelenggara, mis. "Business Intelligence untuk UMKM".' },
    { k: 'format', l: 'Format', t: 'select', o: ['Seminar', 'Workshop / Pelatihan', 'Kuliah tamu', 'Webinar', 'Lainnya'] },
    { k: 'sasaran', l: 'Cocok untuk (audiens)', help: 'Mis. Mahasiswa, Guru SMK, Pelaku UMKM, Dosen.' },
    { k: 'deskripsi', l: 'Deskripsi singkat', t: 'textarea', rows: 4, help: 'Apa yang akan peserta dapatkan.' },
    { k: 'urutan', l: 'Urutan tampil (angka kecil = lebih awal)', t: 'number' },
    { k: 'status_tampil', l: 'Tampilkan di web', t: 'bool' }
  ]
};
ROUTES['admin-topik'] = crudRoute('Topik_Pembicara');
ROUTES['admin-pengajaran'] = crudRoute('Pengajaran');
ROUTES['admin-penghargaan'] = crudRoute('Penghargaan');
ROUTES['admin-galeri'] = crudRoute('Galeri');

// ── Pesan masuk (formulir Kontak & Kolaborasi) ──
let PESAN_ROWS = [];
const pesanTag = s => `<span class="tag ${s === 'Baru' ? 'tag-warn' : s === 'Dibalas' ? 'tag-ok' : 'tag-mute'}">${esc(s || 'Baru')}</span>`;
ROUTES['admin-pesan'] = async () => {
  const raw = await acall('adminList', S.token, 'Pesan_Kontak');
  const rows = raw.slice().sort((a, b) => String(b.waktu).localeCompare(String(a.waktu)));
  PESAN_ROWS = rows;
  const baru = rows.filter(r => r.status === 'Baru').length;
  const body = rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Waktu</th><th>Pengirim</th><th>Keperluan</th><th>Pesan</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r => `<tr>
      <td class="whitespace-nowrap">${fmtTgl(r.waktu)}</td>
      <td><b>${esc(r.nama)}</b><br><span class="text-xs text-muted">${esc(r.email)}${r.instansi ? ' · ' + esc(r.instansi) : ''}</span></td>
      <td>${esc(r.keperluan)}</td>
      <td class="text-soft">${esc(String(r.pesan || '').replace(/\s+/g, ' ').substring(0, 90))}${String(r.pesan || '').length > 90 ? '…' : ''}</td>
      <td>${pesanTag(r.status)}</td>
      <td class="whitespace-nowrap text-right"><button class="btn btn-ghost btn-sm" onclick="pesanOpen('${esc(r.id)}')">${icon('visibility')} Buka</button> <button class="btn btn-danger btn-sm" onclick="crudDel('Pesan_Kontak','${esc(r.id)}')">${icon('delete')}</button></td></tr>`).join('')}</tbody></table></div>`
    : empty('Belum ada pesan', 'Pesan dari formulir Kontak & Kolaborasi akan masuk ke sini dan juga dikirim ke email admin.');
  return { title: 'Pesan Masuk', html: adminShell('admin-pesan', 'Pesan Masuk' + (baru ? ' (' + baru + ' baru)' : ''), body) };
};
async function pesanStatus(id, status) {
  const undo = admSnap('adminList', 'Pesan_Kontak');
  admPatch('Pesan_Kontak', list => { const r = list.find(x => x.id === id); if (r) r.status = status; });
  admDrop('getAdminDashboard');
  if (S.page === 'admin-pesan') navigateTo('admin-pesan', {}, { silent: true });
  try { await call('adminSetPesanStatus', S.token, id, status); }
  catch (e) { undo(); toast('Gagal', e.message, 'bad'); if (S.page === 'admin-pesan') navigateTo('admin-pesan', {}, { silent: true }); }
}
function pesanOpen(id) {
  const r = PESAN_ROWS.find(x => x.id === id); if (!r) return;
  const subj = encodeURIComponent('Re: ' + r.keperluan + ' — ' + (S.profil && S.profil.nama_situs ? S.profil.nama_situs : 'Siska Space'));
  modal(`${mHead(r.keperluan, r.nama + ' · ' + fmtTgl(r.waktu))}<div class="p-5 space-y-4">
    <div class="text-sm"><b>${esc(r.nama)}</b> &lt;<a class="text-accent" href="mailto:${esc(r.email)}">${esc(r.email)}</a>&gt;${r.instansi ? `<br><span class="text-muted">${esc(r.instansi)}</span>` : ''}</div>
    <div class="card p-4 text-sm whitespace-pre-line">${esc(r.pesan)}</div>
    <div class="flex flex-wrap justify-end gap-2"><button class="btn btn-ghost" onclick="closeModal()">Tutup</button>
      <button class="btn btn-ghost" onclick="pesanStatus('${esc(r.id)}','Dibalas');closeModal()">${icon('done_all')} Tandai dibalas</button>
      <a class="btn btn-lime" href="mailto:${esc(r.email)}?subject=${subj}" onclick="pesanStatus('${esc(r.id)}','Dibalas')">${icon('reply')} Balas lewat email</a></div></div>`, 'wide');
  if (r.status === 'Baru') pesanStatus(r.id, 'Dibaca');
}

window.__ok3=1;
