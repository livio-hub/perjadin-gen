// Template HTML untuk Daftar Pengeluaran Riil (DPR) dan Kuitansi

function renderDprPage(d) {
  return `
    <div class="a4-page doc-dpr" data-doc-type="dpr">
      <div class="doc-heading underline">DAFTAR PENGELUARAN RIIL</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <table class="indent-wrap" style="width:100%;border-collapse:collapse;margin-bottom:8pt;">
        <tr>
          <td style="width:14pt;border:none;padding:0;"></td>
          <td style="border:none;padding:0;">
            <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:0;">
              <tr><td class="meta-label" style="width:105pt;">Nama</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.nama)}</td></tr>
              <tr><td class="meta-label" style="width:105pt;">NIP</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.nip)}</td></tr>
              <tr><td class="meta-label" style="width:105pt;">Jabatan</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.jabatan)}</td></tr>
            </table>
          </td>
        </tr>
      </table>
      <p style="text-align:justify;">
        Berdasarkan Surat Tugas (ST) Nomor : ${escHtml(d.no_st)} Tanggal ${escHtml(d.tgl_st)}: dengan ini kami menyatakan dengan sesungguhnya bahwa :
      </p>
      <p class="dpr-point" style="margin-left:14pt;text-align:justify;">
        1. Biaya transport pegawai dan/atau biaya penginapan di bawah ini yang tidak dapat diperoleh bukti bukti pengeluarannya meliputi :
      </p>
      <table class="indent-wrap" style="width:100%;border-collapse:collapse;margin:6pt 0 8pt;">
        <tr>
          <td style="width:14pt;border:none;padding:0;"></td>
          <td style="border:none;padding:0;">
            <table class="dpr-table" style="width:100%;border-collapse:collapse;">
              <thead>
                <tr>
                  <th style="width:34pt;">No.</th>
                  <th>Uraian</th>
                  <th colspan="2" style="width:125pt;">Jumlah</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="width:34pt;text-align:center;">1</td>
                  <td>${escHtml(d.uraian_biaya)}</td>
                  <td class="dpr-rp" style="width:24pt;border-right:none;text-align:left;">Rp</td>
                  <td class="dpr-nom" style="width:101pt;border-left:none;text-align:right;">${escHtml(d.biaya_fmt)},-</td>
                </tr>
                <tr>
                  <td style="width:34pt;"></td>
                  <td style="text-align:center;font-weight:bold;">Jumlah</td>
                  <td class="dpr-rp" style="width:24pt;border-right:none;text-align:left;font-weight:bold;">Rp</td>
                  <td class="dpr-nom" style="width:101pt;border-left:none;text-align:right;font-weight:bold;">${escHtml(d.biaya_fmt)},-</td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </table>
      <p class="dpr-point" style="margin-left:14pt;text-align:justify;">
        2. Jumlah uang tersebut pada angka 1 di atas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia untuk menyetorkan kelebihan tersebut ke Kas Negara.
      </p>
      <p>Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya,</p>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:22pt;table-layout:fixed;">
        <tr>
          <td style="width:50%;vertical-align:baseline;border:none;padding:0 8pt 0 0;">Mengetahui/menyetujui</td>
          <td style="width:50%;vertical-align:baseline;border:none;padding:0 0 0 18pt;"><div class="ttd-tgl">Pangkal Pinang, ${escHtml(d.tgl_dok)}</div></td>
        </tr>
        <tr>
          <td style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">Pejabat Pembuat Komitmen</td>
          <td style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">Pelaksana SPD,</td>
        </tr>
        <tr>
          <td style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">BPS Kota Pangkal Pinang</td>
          <td style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">&nbsp;</td>
        </tr>
        <tr style="height:48pt;">
          <td colspan="2" class="ttd-space-cell" style="height:48pt;border:none;padding:0;">&nbsp;</td>
        </tr>
        <tr>
          <td style="width:50%;vertical-align:baseline;border:none;padding:0 8pt 0 0;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div></td>
          <td style="width:50%;vertical-align:baseline;border:none;padding:0 0 0 18pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.nama)}</u></strong></div></td>
        </tr>
        <tr>
          <td style="width:50%;vertical-align:top;border:none;padding:0 8pt 0 0;">NIP. ${escHtml(d.ppk_nip)}</td>
          <td style="width:50%;vertical-align:top;border:none;padding:0 0 0 18pt;">NIP. ${escHtml(d.nip)}</td>
        </tr>
      </table>
    </div>
  `;
}

function renderKuitansiPage(d) {
  return `
    <div class="a4-page doc-kuitansi" data-doc-type="dpr">
      <table class="kop-table-plain" style="width:100%;border-collapse:collapse;margin-bottom:8pt;">
        <tr>
          <td style="width:54pt;vertical-align:middle;padding:0 8pt 4pt 0;border:none;">
            <span class="kop-kuitansi">${getBpsLogoSvg()}</span>
          </td>
          <td style="vertical-align:middle;padding:0 0 4pt 0;border:none;">
            <div class="kop-kuitansi-title">BPS KOTA PANGKAL PINANG</div>
          </td>
        </tr>
      </table>
      <div class="doc-heading" style="font-size:15pt;font-weight:bold;margin:10pt 0 18pt;">KUITANSI</div>
      <table class="meta-table kuitansi-meta" style="width:100%;border-collapse:collapse;">
        <tr><td class="meta-label" style="width:112pt;">Sudah terima dari</td><td class="meta-colon" style="width:12pt;">:</td><td style="font-size:10.5pt;">Kuasa Pengguna Anggaran/Pejabat Pembuat Komitmen BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label" style="width:112pt;">Uang sebanyak</td><td class="meta-colon" style="width:12pt;">:</td><td>Rp. &nbsp; ${escHtml(d.biaya_fmt)},-</td></tr>
        <tr><td class="meta-label" style="width:112pt;">Terbilang</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.terbilang)}</td></tr>
        <tr><td class="meta-label" style="width:112pt;">Untuk Pembayaran</td><td class="meta-colon" style="width:12pt;">:</td><td style="text-align:justify;">Perjalanan dinas kurang dari delapan jam dalam rangka ${escHtml(d.kegiatan)} tanggal ${escHtml(d.tgl_perjadin)}</td></tr>
        <tr><td class="meta-label" style="width:112pt;">Berdasarkan ST No.</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.no_st)}</td></tr>
        <tr><td class="meta-label" style="width:112pt;">Tanggal</td><td class="meta-colon" style="width:12pt;">:</td><td>${escHtml(d.tgl_st)}</td></tr>
      </table>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:34pt;table-layout:fixed;">
        <tr>
          <td style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;">Setuju Dibayar</td>
          <td style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;">Lunas Dibayar</td>
          <td style="width:34%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-tgl">Pangkal Pinang, ${escHtml(d.tgl_dok)}</div></td>
        </tr>
        <tr>
          <td style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Pejabat Pembuat Komitmen</td>
          <td style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Bendahara Pengeluaran</td>
          <td style="width:34%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">Yang Menerima,</td>
        </tr>
        <tr style="height:48pt;">
          <td colspan="3" class="ttd-space-cell" style="height:48pt;border:none;padding:0;">&nbsp;</td>
        </tr>
        <tr>
          <td style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div></td>
          <td style="width:33%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.bendahara_nama)}</u></strong></div></td>
          <td style="width:34%;vertical-align:baseline;text-align:center;border:none;padding:0 4pt;"><div class="ttd-nama" style="line-height:15pt;"><strong><u>${escHtml(d.nama)}</u></strong></div></td>
        </tr>
        <tr>
          <td style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.ppk_nip)}</td>
          <td style="width:33%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.bendahara_nip)}</td>
          <td style="width:34%;vertical-align:top;text-align:center;border:none;padding:0 4pt;">NIP. ${escHtml(d.nip)}</td>
        </tr>
      </table>
    </div>
  `;
}
