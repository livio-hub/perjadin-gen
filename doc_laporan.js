// Template HTML untuk Laporan Hasil Perjalanan Dinas dan Dokumentasi

function kopResmiBps(alamat) {
  return `
    <div class="kop-bps">
      ${getBpsLogoSvg()}
      <div class="kop-text">
        <div class="kop-title">BADAN PUSAT STATISTIK</div>
        <div class="kop-sub">KOTA PANGKAL PINANG</div>
        <div class="kop-addr">${escHtml(alamat)}</div>
      </div>
    </div>
  `;
}

function renderLaporanPages(d) {
  const alamatLap = 'Jl. Yos Sudarso No. 94 Kota Pangkal Pinang Provinsi Kepulauan Bangka Belitung';
  const narasiList = [d.narasi_1, d.narasi_2, d.narasi_3]
    .filter(x => x && String(x).trim() !== '')
    .map(x => `<p>${escHtml(x)}</p>`)
    .join('');

  const fotos = [d.foto_1, d.foto_2, d.foto_3]
    .filter(x => x && String(x).trim() !== '')
    .map((src, i) => `<img src="${escHtml(src)}" alt="Dokumentasi ${i + 1}" class="doc-photo-item" />`)
    .join('');

  const hal1 = `
    <div class="a4-page" data-doc-type="laporan">
      ${kopResmiBps(alamatLap)}
      <div class="doc-heading">LAPORAN HASIL PERJALANAN DINAS</div>
      <table class="meta-table">
        <tr><td class="meta-label">Kepada</td><td class="meta-colon">:</td><td>Kepala BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label">Tanggal</td><td class="meta-colon">:</td><td>${escHtml(d.tgl_dok)}</td></tr>
        <tr><td class="meta-label">Sifat</td><td class="meta-colon">:</td><td>Biasa</td></tr>
        <tr><td class="meta-label">Lampiran</td><td class="meta-colon">:</td><td>1 (satu) halaman</td></tr>
        <tr><td class="meta-label">Perihal</td><td class="meta-colon">:</td><td>Laporan ${escHtml(d.kegiatan)}</td></tr>
      </table>
      <div class="lap-section">
        <div class="lap-section-title">I. &nbsp; Dasar</div>
        <div class="lap-indent" style="text-align:justify;">
          Laporan ${escHtml(d.kegiatan)} di Kecamatan ${escHtml(d.kecamatan)} berdasarkan Surat Tugas Kepala BPS Kota Pangkal Pinang Nomor: ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)}.
        </div>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">II. &nbsp; Pegawai Yang Melakukan Kegiatan</div>
        <table class="meta-table lap-indent" style="width:calc(100% - 18px);">
          <tr><td class="meta-label">Nama/NIP</td><td class="meta-colon">:</td><td>${escHtml(d.nama_singkat)} / ${escHtml(d.nip)}</td></tr>
          <tr><td class="meta-label">Pangkat/Gol. Ruang</td><td class="meta-colon">:</td><td>${escHtml(d.pangkat)} / ${escHtml(d.golongan)}</td></tr>
          <tr><td class="meta-label">Jabatan</td><td class="meta-colon">:</td><td>${escHtml(d.jabatan)}</td></tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">III. Waktu Pelaksanaan</div>
        <table class="meta-table lap-indent" style="width:calc(100% - 18px);">
          <tr><td class="meta-label">Hari/tanggal</td><td class="meta-colon">:</td><td>${escHtml(d.hari)}, ${escHtml(d.tgl_perjadin)}</td></tr>
          <tr><td class="meta-label">Wilayah Tugas</td><td class="meta-colon">:</td><td>${escHtml(d.wilayah)}</td></tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">IV. Tujuan Pelaksanaan</div>
        <table class="meta-table lap-indent" style="width:calc(100% - 18px);">
          <tr><td class="meta-label">Tujuan Tugas</td><td class="meta-colon">:</td><td>Melaksanakan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}</td></tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">V. &nbsp; Hasil Pelaksanaan</div>
        <div class="lap-indent lap-narasi">${narasiList}</div>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">VI. Penutup</div>
        <p style="margin-top:4px;text-align:justify;">
          Demikian Laporan perjalanan dinas ini dibuat sebagai bahan laporan dan untuk dapat dipergunakan sebagaimana mestinya.
        </p>
      </div>
      <div class="ttd-right">
        <table class="meta-table" style="margin-bottom:4px;">
          <tr><td style="width:95px;">Dibuat di</td><td style="width:10px;">:</td><td>Pangkal Pinang</td></tr>
          <tr><td>Pada tanggal</td><td>:</td><td>${escHtml(d.tgl_dok)}</td></tr>
        </table>
        <div>Yang Melakukan Perjalanan Dinas</div>
        <div class="ttd-space"></div>
        <div style="text-align:center;">${escHtml(d.nama_singkat)}</div>
        <div style="text-align:center;">NIP. ${escHtml(d.nip)}</div>
      </div>
    </div>
  `;

  const hal2 = `
    <div class="a4-page" data-doc-type="laporan">
      ${kopResmiBps(alamatLap)}
      <div style="text-align:center;font-size:12pt;margin:10px 0 14px;">
        Dokumentasi Pelaksanaan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}
      </div>
      <div class="doc-photos-wrap">
        ${fotos || '<div class="empty-state">Belum ada foto dokumentasi yang diunggah.</div>'}
      </div>
    </div>
  `;

  return hal1 + hal2;
}
