window.__B=(window.__B||'')+'5,';
// ── Impor publikasi (Scholar / SINTA / CSV) ──
let IMPORT_ITEMS = [];
function openImport() {
  modal(`${mHead('Impor Publikasi', 'Scholar & SINTA tidak punya API resmi — penarikan bisa gagal. CSV selalu bisa.')}<div class="p-5 space-y-4" id="impBody">
    <div><label class="lbl">Sumber</label><select class="fld" id="impSrc"><option value="openalex">OpenAlex — ORCID atau nama (paling andal)</option><option value="scholar">Google Scholar (link profil / ID)</option><option value="sinta">SINTA (link profil / ID)</option><option value="csv">CSV (tempel / pilih berkas)</option></select></div>
    <div id="impIn"></div><div class="flex justify-end gap-2"><button class="btn btn-ghost" onclick="closeModal()">Tutup</button><button class="btn btn-lime" id="impGo">${icon('search')} Ambil Data</button></div><div id="impOut"></div></div>`, 'wide');
  const drawIn = () => {
    const s = $('#impSrc').value;
    const LBL = { scholar: ['Link profil Google Scholar atau ID', 'https://scholar.google.com/citations?user=XXXX'], sinta: ['Link profil SINTA atau ID', 'https://sinta.kemdikbud.go.id/authors/profile/1234567'], openalex: ['ORCID, ID OpenAlex (A…), atau nama lengkap Anda', '0000-0002-1825-0097 atau nama lengkap'] };
    $('#impIn').innerHTML = s === 'csv'
      ? `<label class="lbl">Data CSV</label><textarea class="fld" id="impVal" rows="6" placeholder="judul,penulis,jenis,nama_venue,tahun,doi_atau_url,indeksasi,sitasi"></textarea><input type="file" accept=".csv,text/csv" id="impFile" class="mt-2 text-xs"><p class="help">Baris pertama = header. Kolom wajib: judul. Kolom lain opsional.</p>`
      : `<label class="lbl">${LBL[s][0]}</label><input class="fld" id="impVal" placeholder="${LBL[s][1]}">`;
    const f = $('#impFile'); if (f) f.onchange = async () => { $('#impVal').value = await new Promise(r => { const x = new FileReader(); x.onload = () => r(x.result); x.readAsText(f.files[0]); }); };
  };
  $('#impSrc').onchange = drawIn; drawIn();
  $('#impGo').onclick = async () => {
    const b = $('#impGo'); busy(b, true, 'Mengambil…');
    try {
      IMPORT_ITEMS = await call('adminFetchPublikasi', S.token, $('#impSrc').value, $('#impVal').value);
      $('#impOut').innerHTML = `<div class="rows mt-2" style="max-height:40vh;overflow:auto">${IMPORT_ITEMS.map((it, i) => `<label class="row-item flex gap-3 items-start cursor-pointer"><input type="checkbox" data-i="${i}" ${it.duplikat ? '' : 'checked'} style="accent-color:#BEF500;margin-top:4px"><span class="text-sm"><b>${esc(it.judul)}</b><br><span class="text-muted">${esc(it.tahun || '')} · ${esc(it.nama_venue || '')} ${it.sitasi ? '· ' + it.sitasi + ' sitasi' : ''}</span>${it.duplikat ? ' <span class="tag tag-warn">Sudah ada</span>' : ''}</span></label>`).join('')}</div><div class="flex justify-end mt-3"><button class="btn btn-lime" id="impSave">Impor yang dipilih</button></div>`;
      $('#impSave').onclick = async () => {
        const pick = $$('#impOut input[type=checkbox]:checked').map(c => IMPORT_ITEMS[+c.dataset.i]);
        const bb = $('#impSave'); busy(bb, true, 'Mengimpor…');
        try { const r = await call('adminImportPublikasi', S.token, pick); bustPub(); admDrop('adminList', 'Publikasi'); admDrop('getAdminDashboard'); closeModal(); toast('Selesai', r.ditambah + ' ditambahkan, ' + r.dilewati + ' dilewati.', 'ok'); navigateTo('admin-publikasi', {}, { silent: true }); }
        catch (er) { busy(bb, false); toast('Gagal', er.message, 'bad'); }
      };
    } catch (e) { $('#impOut').innerHTML = `<div class="card p-4 text-sm text-muted mt-2" style="white-space:pre-line">${esc(e.message)}</div>`; }
    finally { busy(b, false); }
  };
}

// ── Link unggah ──
ROUTES['admin-link'] = async () => {
  const [links, keg, base] = await Promise.all([acall('adminList', S.token, 'Link_Unggah'), acall('adminList', S.token, 'Tridharma_Kegiatan'), acall('adminBaseUrl', S.token)]);
  const sorted = links.slice().sort((a, b) => String(b.dibuat).localeCompare(String(a.dibuat)));
  return {
    title: 'Link Unggah',
    html: adminShell('admin-link', 'Link Unggah Sertifikat', `<div class="card p-5 mb-6"><h3 class="font-display font-bold mb-3">Buat link baru</h3>
      ${keg.length ? `<form id="lkForm" class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"><div class="md:col-span-7"><label class="lbl">Kegiatan</label><select class="fld" id="lkK">${sortRows(keg).map(k => `<option value="${k.id}">${esc(k.tahun)} — ${esc(k.judul)}</option>`).join('')}</select></div><div class="md:col-span-3"><label class="lbl">Berlaku (hari, kosong = tanpa batas)</label><input class="fld" type="number" id="lkH" value="30" min="1"></div><div class="md:col-span-2"><button class="btn btn-lime w-full" type="submit">${icon('add_link')} Buat</button></div></form>` : '<p class="text-sm text-muted">Tambahkan dulu kegiatan di menu Tridharma, lalu buat link unggahnya di sini.</p>'}</div>
      ${sorted.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kegiatan</th><th>Link (bagikan ke panitia)</th><th>Berlaku s.d.</th><th>Status</th><th></th></tr></thead><tbody>${sorted.map(l => { const url = base + '?u=' + l.token; return `<tr><td>${esc(l.nama_kegiatan)}</td><td><div class="flex gap-2 items-center"><input class="fld" style="min-width:230px" readonly value="${esc(url)}" onclick="this.select()"><button class="btn btn-ghost btn-sm" onclick="copyText('${esc(url)}')">${icon('content_copy')}</button></div></td><td>${l.kadaluarsa ? esc(l.kadaluarsa) : 'Tanpa batas'}</td><td>${l.aktif === 'ya' ? '<span class="tag tag-ok">Aktif</span>' : '<span class="tag tag-mute">Nonaktif</span>'}</td><td class="whitespace-nowrap"><button class="btn btn-ghost btn-sm" onclick="toggleLink('${l.id}',${l.aktif !== 'ya'})">${l.aktif === 'ya' ? 'Nonaktifkan' : 'Aktifkan'}</button> <button class="btn btn-danger btn-sm" onclick="crudDel('Link_Unggah','${l.id}')">${icon('delete')}</button></td></tr>`; }).join('')}</tbody></table></div>` : empty('Belum ada link unggah')}`),
    after() {
      const f = $('#lkForm'); if (!f) return;
      f.onsubmit = async e => {
        e.preventDefault();
        const b = $('button', f); busy(b, true);
        try { await call('adminCreateLink', S.token, $('#lkK').value, $('#lkH').value); admDrop('adminList', 'Link_Unggah'); toast('Link dibuat', 'Salin dan bagikan ke panitia.', 'ok'); navigateTo('admin-link', {}, { silent: true }); }
        catch (er) { busy(b, false); toast('Gagal', er.message, 'bad'); }
      };
    }
  };
};
async function toggleLink(id, aktif) {
  /* Optimistik: status langsung berubah di layar */
  const undo = admSnap('adminList', 'Link_Unggah');
  admPatch('Link_Unggah', list => { const r = list.find(x => x.id === id); if (r) r.aktif = aktif ? 'ya' : 'tidak'; });
  navigateTo('admin-link', {}, { silent: true });
  try { await call('adminToggleLink', S.token, id, aktif); }
  catch (e) { undo(); toast('Gagal', e.message, 'bad'); navigateTo('admin-link', {}, { silent: true }); }
}

// ── Moderasi sertifikat ──
ROUTES['admin-moderasi'] = async params => {
  const list = await acall('adminListSertifikat', S.token);
  const f = params.f || 'Menunggu';
  const rows = list.filter(c => f === 'Semua' || c.status === f);
  const chips = ['Menunggu', 'Disetujui', 'Ditolak', 'Semua'].map(x => `<button class="chip ${x === f ? 'on' : ''}" onclick="navigateTo('admin-moderasi',{f:'${x}'})">${x}${x === 'Menunggu' ? ' (' + list.filter(c => c.status === 'Menunggu').length + ')' : ''}</button>`).join('');
  return {
    title: 'Moderasi',
    html: adminShell('admin-moderasi', 'Moderasi Sertifikat', `<div class="flex gap-2 mb-4 flex-wrap">${chips}</div>
      ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kode</th><th>Kegiatan</th><th>Pemilik</th><th>Diunggah oleh</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(c => `<tr><td>${esc(c.kode)}<div class="text-xs text-muted">${fmtTgl(c.waktu)}</div></td><td>${esc(c.kegiatan)}</td><td>${esc(c.penerima)}</td><td>${esc(c.pengunggah)}${c.email ? '<div class="text-xs text-muted">' + esc(c.email) + '</div>' : ''}</td><td>${stTag(c.status)}${c.status === 'Disetujui' ? (c.tampil ? ' <span class="tag">Tampil</span>' : ' <span class="tag tag-mute">Arsip</span>') : ''}</td><td class="whitespace-nowrap"><button class="btn btn-ghost btn-sm" onclick="previewAdminFile('${c.file_id}')">${icon('visibility')} Lihat</button> ${c.status !== 'Disetujui' ? `<button class="btn btn-lime btn-sm" onclick="moderasi('${c.id}','Disetujui',true)">Setujui & tampilkan</button> <button class="btn btn-ghost btn-sm" onclick="moderasi('${c.id}','Disetujui',false)">Arsip</button>` : `<button class="btn btn-ghost btn-sm" onclick="moderasi('${c.id}','Disetujui',${!c.tampil})">${c.tampil ? 'Sembunyikan' : 'Tampilkan'}</button>`} ${c.status !== 'Ditolak' ? `<button class="btn btn-danger btn-sm" onclick="tolakSert('${c.id}')">Tolak</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada data', 'Antrean moderasi kosong.')}`)
  };
};
async function moderasi(id, status, tampil, catatan) {
  /* Optimistik: status berubah seketika di layar, server menyusul */
  const undo = admSnap('adminListSertifikat');
  const key = admKey('adminListSertifikat', [null]), hit = ADM_C[key];
  if (hit) { ADM_W++; const r = hit.d.find(c => c.id === id); if (r) { r.status = status; r.tampil = !!tampil; r.catatan = status === 'Ditolak' ? (catatan || '') : r.catatan; hit.s = JSON.stringify(hit.d); hit.t = Date.now(); } }
  toast('Tersimpan', 'Status diperbarui.', 'ok'); navigateTo('admin-moderasi', S.params, { silent: true });
  try { await call('adminModerasi', S.token, id, status, tampil, catatan || ''); bustPub(); admDrop('getAdminDashboard'); }
  catch (e) { undo(); toast('Gagal', e.message, 'bad'); navigateTo('admin-moderasi', S.params, { silent: true }); }
}
function tolakSert(id) {
  modal(`${mHead('Tolak sertifikat')}<form class="p-5 space-y-4" id="tkForm"><div><label class="lbl">Alasan (opsional, tampil di halaman status)</label><textarea class="fld" id="tkC" rows="3"></textarea></div><div class="flex justify-end gap-2"><button type="button" class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-danger" type="submit">Tolak</button></div></form>`);
  $('#tkForm').onsubmit = e => { e.preventDefault(); const c = $('#tkC').value; closeModal(); moderasi(id, 'Ditolak', false, c); };
}

// ── Pesanan ──
ROUTES['admin-pesanan'] = async () => {
  const rows = await acall('adminListPesanan', S.token);
  return {
    title: 'Pesanan',
    html: adminShell('admin-pesanan', 'Pesanan & Konfirmasi Pembayaran', rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kode</th><th>Produk</th><th>Pembeli</th><th>Total (kode unik)</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(o => `<tr><td>${esc(o.kode)}<div class="text-xs text-muted">${fmtTgl(o.waktu)}</div></td><td>${esc(o.produk)}</td><td>${esc(o.nama)}<div class="text-xs text-muted">${esc(o.email)}</div></td><td>${o.total ? fmtRp(o.total) : 'Gratis'}${o.kode_unik ? ' <span class="text-xs text-accent">(+' + o.kode_unik + ')</span>' : ''}</td><td>${stTag(o.status)}</td><td class="whitespace-nowrap">${o.bukti ? `<button class="btn btn-ghost btn-sm" onclick="previewAdminFile('${o.bukti}')">${icon('receipt_long')} Bukti</button> ` : ''}${['Menunggu Konfirmasi', 'Menunggu Bayar'].indexOf(o.status) >= 0 ? `<button class="btn btn-lime btn-sm" onclick="konfPesanan('${o.id}','setujui')">Setujui</button> <button class="btn btn-danger btn-sm" onclick="konfPesanan('${o.id}','tolak')">Tolak</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada pesanan'))
  };
};
async function konfPesanan(id, aksi) {
  if (!await confirmBox(aksi === 'setujui' ? 'Tandai pesanan LUNAS dan buka akses buku untuk pembeli?' : 'Tolak pesanan ini?', aksi === 'setujui' ? 'Setujui' : 'Tolak')) return;
  try { await call('adminKonfirmasiPesanan', S.token, id, aksi); admDrop('adminListPesanan'); admDrop('getAdminDashboard'); toast('Tersimpan', 'Pesanan diperbarui.', 'ok'); navigateTo('admin-pesanan', {}, { silent: true }); }
  catch (e) { toast('Gagal', e.message, 'bad'); }
}



window.__ok1=1;
