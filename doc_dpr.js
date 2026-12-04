// Template HTML untuk Daftar Pengeluaran Riil (DPR) dan Kuitansi

function renderDprPage(d) {
  return `
    <div class="a4-page doc-dpr" data-doc-type="dpr">
      <p class="doc-heading underline" align="center" style="text-align:center;font-weight:bold;font-size:13pt;text-decoration:underline;margin:0 0 12pt 0;">DAFTAR PENGELUARAN RIIL</p>
      <p style="margin:5pt 0;">Yang bertanda tangan di bawah ini :</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="2" style="width:100%;border-collapse:collapse;margin:2pt 0 8pt 0;">
        <tr>
          <td class="meta-label" width="140" style="width:105pt;padding:2pt 4pt 2pt 16pt;border:none;vertical-align:top;">Nama</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:2pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:2pt 4pt;border:none;vertical-align:top;">${escHtml(d.nama)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="140" style="width:105pt;padding:2pt 4pt 2pt 16pt;border:none;vertical-align:top;">NIP</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:2pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:2pt 4pt;border:none;vertical-align:top;">${escHtml(d.nip)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="140" style="width:105pt;padding:2pt 4pt 2pt 16pt;border:none;vertical-align:top;">Jabatan</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:2pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:2pt 4pt;border:none;vertical-align:top;">${escHtml(d.jabatan)}</td>
        </tr>
      </table>
      <p style="margin:5pt 0;text-align:justify;">
        Berdasarkan Surat Tugas (ST) Nomor : ${escHtml(d.no_st)} Tanggal ${escHtml(d.tgl_st)}: dengan ini kami menyatakan dengan sesungguhnya bahwa :
      </p>
      <p class="dpr-point" style="margin:6pt 0 6pt 16pt;text-align:justify;">
        1. Biaya transport pegawai dan/atau biaya penginapan di bawah ini yang tidak dapat diperoleh bukti bukti pengeluarannya meliputi :
      </p>
      <table class="dpr-table" width="96%" cellspacing="0" cellpadding="5" style="width:96%;margin:4pt 0 8pt 16pt;border-collapse:collapse;">
        <thead>
          <tr>
            <th width="46" align="center" style="width:34pt;border:1pt solid #000000;padding:5pt 6pt;text-align:center;font-weight:bold;vertical-align:middle;">No.</th>
            <th align="center" style="border:1pt solid #000000;padding:5pt 6pt;text-align:center;font-weight:bold;vertical-align:middle;">Uraian</th>
            <th colspan="2" width="160" align="center" style="width:120pt;border:1pt solid #000000;padding:5pt 6pt;text-align:center;font-weight:bold;vertical-align:middle;">Jumlah</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td width="46" align="center" style="width:34pt;border:1pt solid #000000;padding:5pt 6pt;text-align:center;vertical-align:top;">1</td>
            <td align="left" style="border:1pt solid #000000;padding:5pt 6pt;text-align:left;vertical-align:top;">${escHtml(d.uraian_biaya)}</td>
            <td class="dpr-rp" width="32" align="left" style="width:24pt;border-top:1pt solid #000000;border-bottom:1pt solid #000000;border-left:1pt solid #000000;border-right:none;padding:5pt 2pt 5pt 6pt;text-align:left;vertical-align:top;">Rp</td>
            <td class="dpr-nom" width="128" align="right" style="width:96pt;border-top:1pt solid #000000;border-bottom:1pt solid #000000;border-right:1pt solid #000000;border-left:none;padding:5pt 6pt 5pt 2pt;text-align:right;vertical-align:top;">${escHtml(d.biaya_fmt)},-</td>
          </tr>
          <tr>
            <td width="46" style="width:34pt;border:1pt solid #000000;padding:5pt 6pt;vertical-align:top;">&nbsp;</td>
            <td align="center" style="border:1pt solid #000000;padding:5pt 6pt;text-align:center;font-weight:bold;vertical-align:top;">Jumlah</td>
            <td class="dpr-rp" width="32" align="left" style="width:24pt;border-top:1pt solid #000000;border-bottom:1pt solid #000000;border-left:1pt solid #000000;border-right:none;padding:5pt 2pt 5pt 6pt;text-align:left;font-weight:bold;vertical-align:top;">Rp</td>
            <td class="dpr-nom" width="128" align="right" style="width:96pt;border-top:1pt solid #000000;border-bottom:1pt solid #000000;border-right:1pt solid #000000;border-left:none;padding:5pt 6pt 5pt 2pt;text-align:right;font-weight:bold;vertical-align:top;">${escHtml(d.biaya_fmt)},-</td>
          </tr>
        </tbody>
      </table>
      <p class="dpr-point" style="margin:6pt 0 6pt 16pt;text-align:justify;clear:both;">
        2. Jumlah uang tersebut pada angka 1 di atas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia untuk menyetorkan kelebihan tersebut ke Kas Negara.
      </p>
      <p style="margin:6pt 0;">Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya,</p>
      <table class="ttd-table" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-top:20pt;table-layout:fixed;">
        <tr>
          <td width="50%" style="width:50%;vertical-align:baseline;border:none;padding:0 8pt 0 0;">Mengetahui/menyetujui</td>
          <td width="50%" style="width:50%;vertical-align:baseline;border:none;padding:0 0 0 18pt;"><div class="ttd-tgl">Pangkal Pinang, ${escHtml(d.tgl_dok)}</div></td>
        </tr>
        <tr>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">Pejabat Pembuat Komitmen</td>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">Pelaksana SPD,</td>
        </tr>
        <tr>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">BPS Kota Pangkal Pinang</td>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">&nbsp;</td>
        </tr>
        <tr>
          <td colspan="2" height="62" style="height:46pt;border:none;padding:0;"><p style="margin:0;line-height:46pt;mso-line-height-rule:exactly;">&nbsp;</p></td>
        </tr>
        <tr>
          <td width="50%" style="width:50%;vertical-align:baseline;border:none;padding:0 8pt 0 0;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div></td>
          <td width="50%" style="width:50%;vertical-align:baseline;border:none;padding:0 0 0 18pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.nama)}</u></strong></div></td>
        </tr>
        <tr>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">NIP. ${escHtml(d.ppk_nip)}</td>
          <td width="50%" style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">NIP. ${escHtml(d.nip)}</td>
        </tr>
      </table>
    </div>
  `;
}

function renderKuitansiPage(d) {
  return `
    <div class="a4-page doc-kuitansi" data-doc-type="dpr">
      <table class="kop-table-plain" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-bottom:8pt;">
        <tr>
          <td width="68" style="width:52pt;vertical-align:middle;padding:0 8pt 4pt 0;border:none;">
            <span class="kop-kuitansi">${getBpsLogoSvg()}</span>
          </td>
          <td style="vertical-align:middle;padding:0 0 4pt 0;border:none;font-family:Arial,Helvetica,sans-serif;font-weight:bold;font-size:14pt;font-style:italic;">
            <div class="kop-kuitansi-title" style="font-family:Arial,Helvetica,sans-serif;font-weight:bold;font-size:14pt;font-style:italic;">BPS KOTA PANGKAL PINANG</div>
          </td>
        </tr>
      </table>
      <p class="doc-heading" align="center" style="text-align:center;font-weight:bold;font-size:15pt;margin:10pt 0 18pt 0;">KUITANSI</p>
      <table class="meta-table kuitansi-meta" width="100%" cellspacing="0" cellpadding="4" style="width:100%;border-collapse:collapse;">
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Sudah terima dari</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;font-size:10.5pt;">Kuasa Pengguna Anggaran/Pejabat Pembuat Komitmen BPS Kota Pangkal Pinang</td>
        </tr>
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Uang sebanyak</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;">Rp. &nbsp; ${escHtml(d.biaya_fmt)},-</td>
        </tr>
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Terbilang</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;">${escHtml(d.terbilang)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Untuk Pembayaran</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;text-align:justify;">Perjalanan dinas kurang dari delapan jam dalam rangka ${escHtml(d.kegiatan)} tanggal ${escHtml(d.tgl_perjadin)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Berdasarkan ST No.</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;">${escHtml(d.no_st)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="150" style="width:112pt;padding:4pt;border:none;vertical-align:top;">Tanggal</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:4pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:4pt;border:none;vertical-align:top;">${escHtml(d.tgl_st)}</td>
        </tr>
      </table>
      <table class="ttd-table" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-top:32pt;table-layout:fixed;">
        <tr>
          <td width="33%" align="center" style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;">Setuju Dibayar</td>
          <td width="33%" align="center" style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;">Lunas Dibayar</td>
          <td width="34%" align="center" style="width:34%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-tgl">Pangkal Pinang, ${escHtml(d.tgl_dok)}</div></td>
        </tr>
        <tr>
          <td width="33%" align="center" style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Pejabat Pembuat Komitmen</td>
          <td width="33%" align="center" style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Bendahara Pengeluaran</td>
          <td width="34%" align="center" style="width:34%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Yang Menerima,</td>
        </tr>
        <tr>
          <td colspan="3" height="62" style="height:46pt;border:none;padding:0;"><p style="margin:0;line-height:46pt;mso-line-height-rule:exactly;">&nbsp;</p></td>
        </tr>
        <tr>
          <td width="33%" align="center" style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div></td>
          <td width="33%" align="center" style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.bendahara_nama)}</u></strong></div></td>
          <td width="34%" align="center" style="width:34%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.nama)}</u></strong></div></td>
        </tr>
        <tr>
          <td width="33%" align="center" style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.ppk_nip)}</td>
          <td width="33%" align="center" style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.bendahara_nip)}</td>
          <td width="34%" align="center" style="width:34%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.nip)}</td>
        </tr>
      </table>
    </div>
  `;
}
