# Panduan Instalasi - Siska Space (Backend GAS + Frontend GitHub Pages)

Pembagian tugas sekarang:
- **Backend** = Google Apps Script (`Kode.gs`). Hanya melayani data (JSON). Tidak lagi menampilkan halaman.
- **Frontend** = berkas statis (`index.html`, `css/`, `js/`) di GitHub Pages. Inilah yang dibuka pengunjung.

Data di Google Sheets, folder Drive, akun admin, pesanan, dan buku semuanya TETAP; tidak ada yang perlu dipindah.

---

## A. Backend (Google Apps Script)

1. Buka proyek Apps Script Siska Space yang sudah ada.
2. Buka berkas `Kode.gs`, hapus seluruh isinya, lalu tempel isi `Kode.gs` yang baru. Simpan.
3. Berkas `Index`, `Stylesheet`, `JavaScript` sudah tidak dipakai. Boleh dihapus (File > hapus) atau dibiarkan.
4. (Wajib) Isi alamat situs. Project Settings (ikon roda gigi) > **Script Properties** > Add script property:
   - Property: `FRONTEND_URL`
   - Value: alamat GitHub Pages Anda, mis. `https://USERNAME.github.io/NAMA-REPO/` (atau domain sendiri nanti)
   - Fungsinya: tautan di email (link unggah sertifikat, "Buka Siska Space" untuk pembeli) mengarah ke situs yang baru.
5. Deploy ulang TANPA mengganti alamat: **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy**.
   - Execute as: **Me**, Who has access: **Anyone** (sama seperti sekarang).
   - Alamat `/exec` tetap sama. Salin alamat itu, dipakai di langkah B1.
6. Uji: buka alamat `/exec` di browser. Harus tampil teks JSON seperti `{"success":true,"data":{"app":"Siska Space",...}}`.
   Lalu tambahkan `?fn=getBootData` di belakang alamat; harus tampil data profil Anda dalam JSON.

> Tombol "Setujui" di email admin (sertifikat/pembayaran) tetap berfungsi, halaman konfirmasinya tetap dilayani Google.

---

## B. Frontend (GitHub Pages)

**B1. Isi alamat API.** Buka `js/config.js` dengan Notepad, ganti:

    const GAS_URL = 'GANTI_DENGAN_URL_EXEC_ANDA';

dengan alamat `/exec` dari langkah A5, tetap diapit tanda kutip. Simpan.

**B2. Folder kerja.** Ekstrak ZIP. Folder hasil ekstraksi adalah folder yang akan di-`git init`
(isinya langsung `index.html`, `css`, `js`). Jangan masuk lebih dalam, jangan naik satu level.

**B3. Verifikasi isi folder** (PowerShell: `dir`; Mac/Linux: `ls`). Harus terlihat `index.html`, `css`, `js` di baris teratas.

**B4. Perintah (satu per satu):**

    git init
    git add .
    git commit -m "Upload pertama"
    git branch -M main
    git remote add origin https://github.com/USERNAME/NAMA-REPO.git
    git push -u origin main

Saat diminta password, tempel **Personal Access Token** (bukan password akun). Layar tidak menampilkan apa pun saat menempel; itu normal.
Buat token di https://github.com/settings/tokens > Generate new token (classic) > centang **repo**.

**B5. Aktifkan Pages.** Repo di GitHub > Settings > Pages > Source: *Deploy from a branch* > Branch: **main** / **(root)** > Save.
Tunggu 1-2 menit; alamat situs muncul di halaman itu. Centang **Enforce HTTPS**.

**B6. Isi alamat situs di Pengaturan.** Masuk admin > Pengaturan Situs > isi `situs_url` dengan alamat GitHub Pages (opsional, dipakai untuk CV).

---

## C. Uji setelah online
1. Beranda tampil lengkap dan data muncul (profil, publikasi, toko).
2. Masuk admin (kode OTP / password) lalu buka Produk atau Profil.
3. Kirim pesan dari menu Kolaborasi; cek email admin.
4. Buka link unggah sertifikat yang dibuat dari admin; harus membuka halaman di situs baru.
5. Tidak ada spanduk biru "Aplikasi ini dibuat oleh pengguna Google Apps Script" lagi.

## D. Update berikutnya
Ubah berkas di folder, lalu: `git add .` > `git commit -m "keterangan"` > `git push`. Tunggu 1-2 menit, tekan Ctrl+Shift+R.
Jika Kode.gs berubah: deploy ulang lewat **Manage deployments > New version** (alamat tetap).

## E. Masalah umum
| Gejala | Penyebab / solusi |
|---|---|
| Halaman kosong, "Gagal terhubung ke server" | `GAS_URL` belum diisi / salah. Buka alamat `/exec?fn=getBootData` langsung di browser untuk memastikan balasan JSON |
| Alamat `/exec` meminta login Google | Deploy belum "Anyone". Deploy > Manage deployments > edit > Who has access: Anyone |
| Data lama muncul setelah update | Cache browser: Ctrl+Shift+R |
| Gambar Drive tidak tampil | Berkas/folder gambar harus dibagikan "Siapa saja yang memiliki link" |
| Setelah ubah Kode.gs tidak ada efek | Belum deploy versi baru (A5) |
| 404 di GitHub Pages | `index.html` tidak di root repo (git init di folder yang salah) |
| Tautan email masih ke alamat lama | `FRONTEND_URL` belum diisi (A4) |
