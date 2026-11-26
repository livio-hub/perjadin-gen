// Template HTML untuk Surat Pernyataan Tidak Menggunakan Kendaraan Dinas

function renderSuratPernyataanPage(d) {
  const alamatSp = 'Jl. Komodor Yos Sudarso Pangkalbalam, Pangkal Pinang';
  return `
    <div class="a4-page" data-doc-type="pernyataan">
      ${kopResmiBps(alamatSp)}
      <div class="doc-heading">SURAT PERNYATAAN</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <table class="meta-table" style="margin-left:24px;width:calc(100% - 24px);margin-bottom:18px;">
        <tr><td class="meta-label">Nama</td><td class="meta-colon">:</td><td>${escHtml(d.nama)}</td></tr>
        <tr><td class="meta-label">NIP</td><td class="meta-colon">:</td><td>${escHtml(d.nip)}</td></tr>
        <tr><td class="meta-label">Pangkat/Golongan</td><td class="meta-colon">:</td><td>${escHtml(d.pangkat)}/${escHtml(d.golongan)}</td></tr>
        <tr><td class="meta-label">Jabatan</td><td class="meta-colon">:</td><td>${escHtml(d.jabatan)}</td></tr>
        <tr><td class="meta-label">Unit Kerja</td><td class="meta-colon">:</td><td>${escHtml(d.unit_kerja)}</td></tr>
      </table>
      <p style="text-align:justify;">
        bahwa dalam rangka Melaksanakan ${escHtml(d.kegiatan)} untuk melaksanakan tugas kedinasan sesuai surat tugas ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)} saya benar-benar tidak menggunakan kendaraan dinas.
      </p>
      <p style="text-align:justify;">
        Demikian pernyataan ini saya buat dengan sebenarnya-benarnya untuk dipergunakan sebagaimana mestinya. Apabila terdapat kekeliruan dalam pertanggungjawaban SPD dan mengakibatkan kerugian negara, saya bersedia dituntut sesuai peraturan yang berlaku dan mengembalikan biaya transpor lokal yang sudah terlanjur saya terima ke kas negara.
      </p>
      <div class="ttd-right" style="text-align:center;margin-top:42px;">
        <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
        <div>Pelaksana Perjalanan Dinas</div>
        <div class="ttd-space"></div>
        <div>${escHtml(d.nama)}</div>
      </div>
    </div>
  `;
}

function renderAllDocuments(d) {
  return renderDprPage(d) + renderKuitansiPage(d) + renderLaporanPages(d) + renderSuratPernyataanPage(d);
}
