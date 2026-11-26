// Template HTML untuk Daftar Pengeluaran Riil (DPR) dan Kuitansi

function renderDprPage(d) {
  return `
    <div class="a4-page" data-doc-type="dpr">
      <div class="doc-heading underline">DAFTAR PENGELUARAN RIIL</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <table class="meta-table" style="margin-left:18px;width:calc(100% - 18px);">
        <tr><td class="meta-label">Nama</td><td class="meta-colon">:</td><td>${escHtml(d.nama)}</td></tr>
        <tr><td class="meta-label">NIP</td><td class="meta-colon">:</td><td>${escHtml(d.nip)}</td></tr>
        <tr><td class="meta-label">Jabatan</td><td class="meta-colon">:</td><td>${escHtml(d.jabatan)}</td></tr>
      </table>
      <p style="text-align:justify;">
        Berdasarkan Surat Tugas (ST) Nomor : ${escHtml(d.no_st)} Tanggal ${escHtml(d.tgl_st)}:
        dengan ini kami menyatakan dengan sesungguhnya bahwa :
      </p>
      <p style="margin-left:16px;text-align:justify;">
        1. Biaya transport pegawai dan/atau biaya penginapan di bawah ini yang tidak dapat diperoleh bukti pengeluarannya meliputi :
      </p>
      <table class="dpr-table" style="margin-left:16px;width:calc(100% - 16px);">
        <thead>
          <tr><th style="width:45px;">No.</th><th>Uraian</th><th style="width:170px;">Jumlah</th></tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:center;">1</td>
            <td>${escHtml(d.uraian_biaya)}</td>
            <td><div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escHtml(d.biaya_fmt)},-</span></div></td>
          </tr>
          <tr>
            <td></td>
            <td style="text-align:center;font-weight:bold;">Jumlah</td>
            <td><div style="display:flex;justify-content:space-between;font-weight:bold;"><span>Rp</span><span>${escHtml(d.biaya_fmt)},-</span></div></td>
          </tr>
        </tbody>
      </table>
      <p style="margin-left:16px;text-align:justify;">
        2. Jumlah uang tersebut pada angka 1 di atas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud
        dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia untuk menyetorkan kelebihan tersebut ke Kas Negara.
      </p>
      <p>Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya,</p>
      <div class="ttd-grid-2">
        <div class="ttd-box">
          <div>Mengetahui/menyetujui</div>
          <div>Pejabat Pembuat Komitmen</div>
          <div>BPS Kota Pangkal Pinang</div>
          <div class="ttd-space"></div>
          <div>${escHtml(d.ppk_nama)}</div>
          <div>NIP. ${escHtml(d.ppk_nip)}</div>
        </div>
        <div class="ttd-box">
          <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
          <div>Pelaksana SPD,</div>
          <div class="ttd-space"></div>
          <div style="margin-top:18px;">${escHtml(d.nama)}</div>
          <div>NIP. ${escHtml(d.nip)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderKuitansiPage(d) {
  return `
    <div class="a4-page" data-doc-type="dpr">
      <div class="kop-kuitansi">
        ${getBpsLogoSvg()}
        <div class="kop-kuitansi-title">BPS KOTA PANGKAL PINANG</div>
      </div>
      <div class="doc-heading">KUITANSI</div>
      <table class="meta-table">
        <tr><td class="meta-label">Sudah terima dari</td><td class="meta-colon">:</td><td>Kuasa Pengguna Anggaran/Pejabat Pembuat Komitmen BPS Kota Pangkal Pinang</td></tr>
        <tr><td class="meta-label">Uang sebanyak</td><td class="meta-colon">:</td><td>Rp. &nbsp; ${escHtml(d.biaya_fmt)},-</td></tr>
        <tr><td class="meta-label">Terbilang</td><td class="meta-colon">:</td><td>${escHtml(d.terbilang)}</td></tr>
        <tr><td class="meta-label">Untuk Pembayaran</td><td class="meta-colon">:</td><td>Perjalanan dinas kurang dari delapan jam dalam rangka ${escHtml(d.kegiatan)} tanggal ${escHtml(d.tgl_perjadin)}</td></tr>
        <tr><td class="meta-label">Berdasarkan ST No.</td><td class="meta-colon">:</td><td>${escHtml(d.no_st)}</td></tr>
        <tr><td class="meta-label">Tanggal</td><td class="meta-colon">:</td><td>${escHtml(d.tgl_st)}</td></tr>
      </table>
      <div class="ttd-grid-3" style="margin-top:44px;">
        <div class="ttd-box">
          <div>Setuju Dibayar</div>
          <div style="padding-left:18px;">Pejabat Pembuat Komitmen</div>
          <div class="ttd-space"></div>
          <div style="padding-left:18px;">${escHtml(d.ppk_nama)}</div>
          <div style="padding-left:18px;">NIP. ${escHtml(d.ppk_nip)}</div>
        </div>
        <div class="ttd-box">
          <div>Lunas Dibayar</div>
          <div style="padding-left:18px;">Bendahara Pengeluaran</div>
          <div class="ttd-space"></div>
          <div style="padding-left:18px;">${escHtml(d.bendahara_nama)}</div>
          <div style="padding-left:18px;">NIP. ${escHtml(d.bendahara_nip)}</div>
        </div>
        <div class="ttd-box">
          <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
          <div style="padding-left:18px;">Yang Menerima,</div>
          <div class="ttd-space"></div>
          <div style="padding-left:18px;">${escHtml(d.nama)}</div>
          <div style="padding-left:18px;">NIP. ${escHtml(d.nip)}</div>
        </div>
      </div>
    </div>
  `;
}
