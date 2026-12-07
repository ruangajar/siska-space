// Penangkap galat: jika ada skrip yang gagal, layar muat tidak menggantung dan pesannya tampil.
(function () {
  function tampil(msg) {
    var o = document.getElementById('loadingOverlay'); if (o) o.style.display = 'none';
    var c = document.getElementById('app-container');
    if (c && !c.getAttribute('data-err')) {
      c.setAttribute('data-err', '1');
      c.innerHTML = '<div style="max-width:640px;margin:60px auto;padding:24px;color:#ddd;font-family:sans-serif"><h3 style="margin:0 0 8px">Terjadi kesalahan</h3><pre style="white-space:pre-wrap;font-size:13px;opacity:.8">' + String(msg).replace(/</g, '&lt;') + '</pre></div>';
    }
  }
  window.addEventListener('error', function (e) { tampil(e.message + ' (baris ' + e.lineno + ')'); });
  window.addEventListener('unhandledrejection', function (e) { tampil((e.reason && e.reason.message) || e.reason); });
})();
