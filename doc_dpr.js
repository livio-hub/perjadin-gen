// Template HTML untuk Daftar Pengeluaran Riil (DPR) dan Kuitansi

function renderDprPage(d) {
  return `
    <div class="a4-page" data-doc-type="dpr">
      <div class="doc-heading underline">DAFTAR PENGELUARAN RIIL</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <div style="padding-left:18px;">
        <table class="meta-table" style="width:100%;">
          <tr><td class="meta-label">Nama</td><td class="meta-colon">:</td><td>${escHtml(d.nama)}</td></tr>
          <tr><td class="meta-label">NIP</td><td class="meta-colon">:</td><td>${escHtml(d.nip)}</td></tr>
          <tr><td class="meta-label">Jabatan</td><td class="meta-colon">:</td><td>${escHtml(d.jabatan)}</td></tr>
        </table>
      </div>
      <p style="text-align:justify;">
        Berdasarkan Surat Tugas (ST) Nomor : ${escHtml(d.no_st)} Tanggal ${escHtml(d.tgl_st)}: dengan ini kami menyatakan dengan sesungguhnya bahwa :
      </p>
      <p style="margin-left:16px;text-align:justify;">
        1. Biaya transport pegawai dan/atau biaya penginapan di bawah ini yang tidak dapat diperoleh bukti bukti pengeluarannya meliputi :
      </p>
      <div style="padding-left:16px;">
        <table class="dpr-table" style="width:100%;">
        <thead>
          <tr><th style="width:45px;">No.</th><th>Uraian</th><th style="width:170px;">Jumlah</th></tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:center;">1</td>
            <td>${escHtml(d.uraian_biaya)}</td>
            <td>
              <table class="no-border-table" style="width:100%;border-collapse:collapse;border:none;">
                <tr>
                  <td style="border:none;padding:0 2px;text-align:left;">Rp</td>
                  <td style="border:none;padding:0 2px;text-align:right;">${escHtml(d.biaya_fmt)},-</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td></td>
            <td style="text-align:center;font-weight:bold;">Jumlah</td>
            <td>
              <table class="no-border-table" style="width:100%;border-collapse:collapse;border:none;">
                <tr>
                  <td style="border:none;padding:0 2px;text-align:left;font-weight:bold;">Rp</td>
                  <td style="border:none;padding:0 2px;text-align:right;font-weight:bold;">${escHtml(d.biaya_fmt)},-</td>
                </tr>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      </div>
      <p style="margin-left:16px;text-align:justify;">
        2. Jumlah uang tersebut pada angka 1 di atas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia untuk menyetorkan kelebihan tersebut ke Kas Negara.
      </p>
      <p>Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya,</p>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:28px;table-layout:fixed;">
        <tr>
          <td style="width:50%;vertical-align:top;border:none;padding:0 10px 0 0;">
            <div>Mengetahui/menyetujui</div>
            <div>Pejabat Pembuat Komitmen</div>
            <div>BPS Kota Pangkal Pinang</div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div>
            <div>NIP. ${escHtml(d.ppk_nip)}</div>
          </td>
          <td style="width:50%;vertical-align:top;border:none;padding:0 0 0 24px;">
            <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
            <div>Pelaksana SPD,</div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama" style="margin-top:14px;"><strong><u>${escHtml(d.nama)}</u></strong></div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;NIP. ${escHtml(d.nip)}</div>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function renderKuitansiPage(d) {
  return `
    <div class="a4-page" data-doc-type="dpr">
      <table class="kop-table-plain" style="width:100%;border-collapse:collapse;margin-bottom:10px;">
        <tr>
          <td style="width:72px;vertical-align:middle;padding:0 10px 4px 0;border:none;">
            <span class="kop-kuitansi">${getBpsLogoSvg()}</span>
          </td>
          <td style="vertical-align:middle;padding:0 0 4px 0;border:none;">
            <div class="kop-kuitansi-title">BPS KOTA PANGKAL PINANG</div>
          </td>
        </tr>
      </table>
      <div class="doc-heading" style="font-size:15pt;font-weight:bold;margin:12px 0 22px;">KUITANSI</div>
      <table class="meta-table kuitansi-meta">
        <tr><td class="meta-label" style="width:138px;">Sudah  terima  dari</td><td class="meta-colon">:</td><td style="letter-spacing:-0.25px;">Kuasa Pengguna Anggaran/Pejabat Pembuat Komitmen BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label" style="width:138px;">Uang  sebanyak</td><td class="meta-colon">:</td><td>Rp. &nbsp; ${escHtml(d.biaya_fmt)},-</td></tr>
        <tr><td class="meta-label" style="width:138px;">Terbilang</td><td class="meta-colon">:</td><td>${escHtml(d.terbilang)}</td></tr>
        <tr><td class="meta-label" style="width:138px;">Untuk  Pembayaran</td><td class="meta-colon">:</td><td style="text-align:justify;">Perjalanan dinas kurang dari delapan jam dalam rangka ${escHtml(d.kegiatan)} tanggal ${escHtml(d.tgl_perjadin)}</td></tr>
        <tr><td class="meta-label" style="width:138px;">Berdasarkan ST  No.</td><td class="meta-colon">:</td><td>${escHtml(d.no_st)}</td></tr>
        <tr><td class="meta-label" style="width:138px;">Tanggal</td><td class="meta-colon">:</td><td>${escHtml(d.tgl_st)}</td></tr>
      </table>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:46px;table-layout:fixed;">
        <tr>
          <td style="width:33.33%;vertical-align:top;border:none;padding:0 6px 0 0;">
            <div>Setuju Dibayar</div>
            <div style="padding-left:18px;">Pejabat Pembuat Komitmen</div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama" style="text-align:center;"><strong><u>${escHtml(d.ppk_nama)}</u></strong></div>
            <div style="text-align:center;">NIP. ${escHtml(d.ppk_nip)}</div>
          </td>
          <td style="width:33.33%;vertical-align:top;border:none;padding:0 6px;">
            <div>Lunas Dibayar</div>
            <div style="padding-left:18px;">Bendahara Pengeluaran</div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama" style="text-align:center;"><strong><u>${escHtml(d.bendahara_nama)}</u></strong></div>
            <div style="text-align:center;">NIP. ${escHtml(d.bendahara_nip)}</div>
          </td>
          <td style="width:33.33%;vertical-align:top;border:none;padding:0 0 0 6px;">
            <div class="ttd-tgl" style="white-space:nowrap;">Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
            <div style="padding-left:18px;">Yang Menerima,</div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama" style="text-align:center;"><strong><u>${escHtml(d.nama)}</u></strong></div>
            <div style="text-align:center;">NIP. ${escHtml(d.nip)}</div>
          </td>
        </tr>
      </table>
    </div>
  `;
}
