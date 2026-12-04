// Template HTML untuk Laporan Hasil Perjalanan Dinas dan Dokumentasi

function kopResmiBps(alamat) {
  return `
    <table class="kop-table" style="width:100%;border-collapse:collapse;margin-bottom:8pt;">
      <tr>
        <td style="width:54pt;vertical-align:middle;padding:0 10pt 6pt 0;border:none;border-bottom:2pt solid #000;">
          <span class="kop-bps-logo">${getBpsLogoSvg()}</span>
        </td>
        <td style="vertical-align:middle;padding:0 0 6pt 0;border:none;border-bottom:2pt solid #000;">
          <div class="kop-text">
            <div class="kop-title">BADAN PUSAT STATISTIK</div>
            <div class="kop-sub">KOTA PANGKAL PINANG</div>
            <div class="kop-addr">${escHtml(alamat)}</div>
          </div>
        </td>
      </tr>
    </table>
  `;
}

function renderLaporanPages(d) {
  const alamatLap = 'Jl. Yos Sudarso No. 94 Kota Pangkal Pinang Provinsi Kepulauan Bangka Belitung';
  const narasiList = [d.narasi_1, d.narasi_2, d.narasi_3]
    .filter(x => x && String(x).trim() !== '')
    .map(x => `<p style="margin:2pt 0;text-align:justify;">${escHtml(x)}</p>`)
    .join('');

  const fotos = [d.foto_1, d.foto_2, d.foto_3]
    .filter(x => x && String(x).trim() !== '')
    .map((src, i) => `<p class="doc-photo-p" style="text-align:center;margin:6pt 0;"><img src="${escHtml(src)}" alt="Dokumentasi ${i + 1}" class="doc-photo-item" /></p>`)
    .join('');

  const hal1 = `
    <div class="a4-page doc-laporan" data-doc-type="laporan">
      ${kopResmiBps(alamatLap)}
      <div class="doc-heading" style="margin:4pt 0 8pt;font-size:12pt;">LAPORAN HASIL PERJALANAN DINAS</div>
      <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:4pt;">
        <tr><td class="meta-label" style="width:105pt;">Kepada</td><td class="meta-colon" style="width:12pt;">:</td><td>Kepala BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label" style="width:105pt;">Tanggal</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.tgl_dok)}</td></tr>
        <tr><td class="meta-label" style="width:105pt;">Sifat</td><td class="meta-colon" style="width:12pt;">:</td><td>Biasa</td></tr>
        <tr><td class="meta-label" style="width:105pt;">Lampiran</td><td class="meta-colon" style="width:12pt;">:</td><td>1 (satu) halaman</td></tr>
        <tr><td class="meta-label" style="width:105pt;">Perihal</td><td class="meta-colon" style="width:12pt;">:</td><td>Laporan ${escHtml(d.kegiatan)}</td></tr>
      </table>
      <div class="lap-section">
        <div class="lap-section-title">I. &nbsp; Dasar</div>
        <div class="lap-indent" style="margin-left:14pt;text-align:justify;">
          Laporan ${escHtml(d.kegiatan)} di Kecamatan ${escHtml(d.kecamatan)} berdasarkan Surat Tugas Kepala BPS Kota Pangkal Pinang Nomor: ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)}.
        </div>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">II. &nbsp; Pegawai Yang Melakukan Kegiatan</div>
        <table class="indent-wrap" style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="width:14pt;border:none;padding:0;"></td>
            <td style="border:none;padding:0;">
              <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:0;">
                <tr><td class="meta-label" style="width:105pt;">Nama/NIP</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.nama_singkat)} / ${escHtml(d.nip)}</td></tr>
                <tr><td class="meta-label" style="width:105pt;">Pangkat/Gol. Ruang</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.pangkat)} / ${escHtml(d.golongan)}</td></tr>
                <tr><td class="meta-label" style="width:105pt;">Jabatan</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.jabatan)}</td></tr>
              </table>
            </td>
          </tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">III. Waktu Pelaksanaan</div>
        <table class="indent-wrap" style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="width:14pt;border:none;padding:0;"></td>
            <td style="border:none;padding:0;">
              <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:0;">
                <tr><td class="meta-label" style="width:105pt;">Hari/tanggal</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.hari)}, ${escHtml(d.tgl_perjadin)}</td></tr>
                <tr><td class="meta-label" style="width:105pt;">Wilayah Tugas</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.wilayah)}</td></tr>
              </table>
            </td>
          </tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">IV. Tujuan Pelaksanaan</div>
        <table class="indent-wrap" style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="width:14pt;border:none;padding:0;"></td>
            <td style="border:none;padding:0;">
              <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:0;">
                <tr><td class="meta-label" style="width:105pt;">Tujuan Tugas</td><td class="meta-colon" style="width:12pt;">:</td><td>Melaksanakan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}</td></tr>
              </table>
            </td>
          </tr>
        </table>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">V. &nbsp; Hasil Pelaksanaan</div>
        <div class="lap-indent lap-narasi" style="margin-left:14pt;">${narasiList}</div>
      </div>
      <div class="lap-section">
        <div class="lap-section-title">VI. Penutup</div>
        <p style="margin-top:3pt;text-align:justify;">
          Demikian Laporan perjalanan dinas ini dibuat sebagai bahan laporan dan untuk dapat dipergunakan sebagaimana mestinya.
        </p>
      </div>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:10pt;table-layout:fixed;">
        <tr>
          <td style="width:52%;border:none;padding:0;"></td>
          <td style="width:48%;vertical-align:top;border:none;padding:0;">
            <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:2pt;">
              <tr><td style="width:74pt;">Dibuat di</td><td style="width:10pt;text-align:center;">:</td><td>Pangkal Pinang</td></tr>
              <tr><td style="width:74pt;">Pada tanggal</td><td style="width:10pt;text-align:center;">:</td><td>${escHtml(d.tgl_dok)}</td></tr>
            </table>
            <div>Yang Melakukan Perjalanan Dinas</div>
            <div class="ttd-space-lap" style="height:30pt;line-height:30pt;">&nbsp;</div>
            <div class="ttd-nama" style="text-align:center;">${escHtml(d.nama_singkat)}</div>
            <div style="text-align:center;">NIP. ${escHtml(d.nip)}</div>
          </td>
        </tr>
      </table>
    </div>
  `;

  const hal2 = `
    <div class="a4-page doc-laporan" data-doc-type="laporan">
      ${kopResmiBps(alamatLap)}
      <div style="text-align:center;font-size:11.5pt;margin:8pt 0 10pt;">
        Dokumentasi Pelaksanaan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}
      </div>
      <div class="doc-photos-wrap">
        ${fotos || '<div class="empty-state">Belum ada foto dokumentasi yang diunggah.</div>'}
      </div>
    </div>
  `;

  return hal1 + hal2;
}
