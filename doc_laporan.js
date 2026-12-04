// Template HTML untuk Laporan Hasil Perjalanan Dinas dan Dokumentasi

function kopResmiBps(alamat) {
  return `
    <table class="kop-table" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-bottom:8pt;">
      <tr>
        <td width="72" style="width:54pt;vertical-align:middle;padding:0 10pt 6pt 0;border:none;border-bottom:2pt solid #000000;">
          <span class="kop-bps-logo">${getBpsLogoSvg()}</span>
        </td>
        <td style="vertical-align:middle;padding:0 0 6pt 0;border:none;border-bottom:2pt solid #000000;">
          <div class="kop-text" style="font-family:Arial,Helvetica,sans-serif;">
            <div class="kop-title" style="font-family:Arial,Helvetica,sans-serif;font-size:13pt;font-weight:bold;font-style:italic;line-height:1.15;">BADAN PUSAT STATISTIK</div>
            <div class="kop-sub" style="font-family:Arial,Helvetica,sans-serif;font-size:11.5pt;font-weight:bold;font-style:italic;line-height:1.15;">KOTA PANGKAL PINANG</div>
            <div class="kop-addr" style="font-family:Arial,Helvetica,sans-serif;font-size:8pt;line-height:1.2;margin-top:2pt;">${escHtml(alamat)}</div>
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
    .map(x => `<p style="margin:2pt 0 2pt 14pt;text-align:justify;font-size:10pt;line-height:1.24;">${escHtml(x)}</p>`)
    .join('');

  const fotos = [d.foto_1, d.foto_2, d.foto_3]
    .filter(x => x && String(x).trim() !== '')
    .map((src, i) => `<p class="doc-photo-p" align="center" style="text-align:center;margin:6pt 0;"><img src="${escHtml(src)}" alt="Dokumentasi ${i + 1}" class="doc-photo-item" /></p>`)
    .join('');

  const hal1 = `
    <div class="a4-page doc-laporan" data-doc-type="laporan" style="font-size:10pt;line-height:1.24;">
      ${kopResmiBps(alamatLap)}
      <p class="doc-heading" align="center" style="text-align:center;font-weight:bold;font-size:12pt;margin:4pt 0 8pt 0;">LAPORAN HASIL PERJALANAN DINAS</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="1" style="width:100%;border-collapse:collapse;margin-bottom:4pt;font-size:10pt;">
        <tr><td class="meta-label" width="140" style="width:105pt;padding:1pt 3pt;border:none;vertical-align:top;">Kepada</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">Kepala BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label" width="140" style="width:105pt;padding:1pt 3pt;border:none;vertical-align:top;">Tanggal</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.tgl_dok)}</td></tr>
        <tr><td class="meta-label" width="140" style="width:105pt;padding:1pt 3pt;border:none;vertical-align:top;">Sifat</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">Biasa</td></tr>
        <tr><td class="meta-label" width="140" style="width:105pt;padding:1pt 3pt;border:none;vertical-align:top;">Lampiran</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">1 (satu) halaman</td></tr>
        <tr><td class="meta-label" width="140" style="width:105pt;padding:1pt 3pt;border:none;vertical-align:top;">Perihal</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">Laporan ${escHtml(d.kegiatan)}</td></tr>
      </table>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">I. &nbsp; Dasar</p>
      <p style="margin:0 0 4pt 14pt;text-align:justify;font-size:10pt;line-height:1.24;">
        Laporan ${escHtml(d.kegiatan)} di Kecamatan ${escHtml(d.kecamatan)} berdasarkan Surat Tugas Kepala BPS Kota Pangkal Pinang Nomor: ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)}.
      </p>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">II. &nbsp; Pegawai Yang Melakukan Kegiatan</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="1" style="width:100%;border-collapse:collapse;margin-bottom:2pt;font-size:10pt;">
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Nama/NIP</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.nama_singkat)} / ${escHtml(d.nip)}</td></tr>
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Pangkat/Gol. Ruang</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.pangkat)} / ${escHtml(d.golongan)}</td></tr>
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Jabatan</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.jabatan)}</td></tr>
      </table>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">III. Waktu Pelaksanaan</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="1" style="width:100%;border-collapse:collapse;margin-bottom:2pt;font-size:10pt;">
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Hari/tanggal</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.hari)}, ${escHtml(d.tgl_perjadin)}</td></tr>
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Wilayah Tugas</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">${escHtml(d.wilayah)}</td></tr>
      </table>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">IV. Tujuan Pelaksanaan</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="1" style="width:100%;border-collapse:collapse;margin-bottom:2pt;font-size:10pt;">
        <tr><td class="meta-label" width="158" style="width:118pt;padding:1pt 3pt 1pt 14pt;border:none;vertical-align:top;">Tujuan Tugas</td><td class="meta-colon" width="16" align="center" style="width:12pt;padding:1pt 2pt;border:none;vertical-align:top;text-align:center;">:</td><td style="padding:1pt 3pt;border:none;vertical-align:top;">Melaksanakan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}</td></tr>
      </table>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">V. &nbsp; Hasil Pelaksanaan</p>
      <div class="lap-narasi">${narasiList}</div>

      <p class="lap-section-title" style="margin:5pt 0 2pt 0;font-weight:bold;font-size:10pt;">VI. Penutup</p>
      <p style="margin:2pt 0 0 0;text-align:justify;font-size:10pt;line-height:1.24;">
        Demikian Laporan perjalanan dinas ini dibuat sebagai bahan laporan dan untuk dapat dipergunakan sebagaimana mestinya.
      </p>

      <table class="ttd-table" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-top:10pt;table-layout:fixed;font-size:10pt;">
        <tr>
          <td width="52%" style="width:52%;border:none;padding:0;">&nbsp;</td>
          <td width="48%" style="width:48%;vertical-align:top;border:none;padding:0;">
            <table class="meta-table" width="100%" cellspacing="0" cellpadding="1" style="width:100%;border-collapse:collapse;margin-bottom:2pt;font-size:10pt;">
              <tr><td width="96" style="width:72pt;padding:1pt 2pt;border:none;">Dibuat di</td><td width="14" align="center" style="width:10pt;padding:1pt 2pt;border:none;text-align:center;">:</td><td style="padding:1pt 2pt;border:none;">Pangkal Pinang</td></tr>
              <tr><td width="96" style="width:72pt;padding:1pt 2pt;border:none;">Pada tanggal</td><td width="14" align="center" style="width:10pt;padding:1pt 2pt;border:none;text-align:center;">:</td><td style="padding:1pt 2pt;border:none;">${escHtml(d.tgl_dok)}</td></tr>
            </table>
            <p style="margin:2pt 0 0 0;">Yang Melakukan Perjalanan Dinas</p>
            <p style="margin:0;line-height:30pt;mso-line-height-rule:exactly;">&nbsp;</p>
            <p align="center" class="ttd-nama" style="text-align:center;margin:0;font-size:10pt;">${escHtml(d.nama_singkat)}</p>
            <p align="center" style="text-align:center;margin:0;font-size:10pt;">NIP. ${escHtml(d.nip)}</p>
          </td>
        </tr>
      </table>
    </div>
  `;

  const hal2 = `
    <div class="a4-page doc-laporan" data-doc-type="laporan">
      ${kopResmiBps(alamatLap)}
      <p align="center" style="text-align:center;font-size:11.5pt;margin:8pt 0 10pt 0;">
        Dokumentasi Pelaksanaan ${escHtml(d.kegiatan)} di ${escHtml(d.lokasi)}
      </p>
      <div class="doc-photos-wrap" style="text-align:center;">
        ${fotos || '<div class="empty-state">Belum ada foto dokumentasi yang diunggah.</div>'}
      </div>
    </div>
  `;

  return hal1 + hal2;
}
