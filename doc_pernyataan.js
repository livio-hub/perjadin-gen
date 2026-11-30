// Template HTML untuk Surat Pernyataan Tidak Menggunakan Kendaraan Dinas

function renderSuratPernyataanPage(d) {
  return `
    <div class="a4-page" data-doc-type="pernyataan">
      <div class="doc-heading" style="font-size:14pt;">SURAT PERNYATAAN</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <div style="padding-left:21px;">
        <table class="meta-table" style="width:100%;margin-bottom:18px;border:none;">
        <tr>
          <td class="meta-label" style="line-height:1.8;">Nama</td>
          <td class="meta-colon" style="line-height:1.8;">:</td>
          <td style="line-height:1.8;">${escHtml(d.nama)}</td>
        </tr>
        <tr>
          <td class="meta-label" style="line-height:1.8;">NIP</td>
          <td class="meta-colon" style="line-height:1.8;">:</td>
          <td style="line-height:1.8;">${escHtml(d.nip)}</td>
        </tr>
        <tr>
          <td class="meta-label" style="line-height:1.8;">Pangkat/Golongan</td>
          <td class="meta-colon" style="line-height:1.8;">:</td>
          <td style="line-height:1.8;">${escHtml(d.pangkat)}/${escHtml(d.golongan)}</td>
        </tr>
        <tr>
          <td class="meta-label" style="line-height:1.8;">Jabatan</td>
          <td class="meta-colon" style="line-height:1.8;">:</td>
          <td style="line-height:1.8;">${escHtml(d.jabatan)}</td>
        </tr>
        <tr>
          <td class="meta-label" style="line-height:1.8;">Unit Kerja</td>
          <td class="meta-colon" style="line-height:1.8;">:</td>
          <td style="line-height:1.8;">${escHtml(d.unit_kerja)}</td>
        </tr>
      </table>
      </div>
      <p style="text-align:justify;line-height:1.8;">
        bahwa dalam rangka Melaksanakan ${escHtml(d.kegiatan)} untuk melaksanakan tugas kedinasan sesuai surat tugas ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)} saya benar-benar tidak menggunakan kendaraan dinas.
      </p>
      <p style="text-align:justify;line-height:1.8;">
        Demikian pernyataan ini saya buat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya. Apabila terdapat kekeliruan dalam pertanggungjawaban SPD dan mengakibatkan kerugian negara, saya bersedia dituntut sesuai peraturan yang berlaku dan mengembalikan biaya transpor lokal yang sudah terlanjur saya terima ke kas negara.
      </p>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:42px;table-layout:fixed;">
        <tr>
          <td style="width:50%;border:none;padding:0;"></td>
          <td style="width:50%;vertical-align:top;text-align:center;border:none;padding:0;">
            <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
            <div>Pelaksana Perjalanan Dinas </div>
            <p class="ttd-space">&nbsp;</p>
            <div class="ttd-nama">${escHtml(d.nama)}</div>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function renderAllDocuments(d) {
  return renderDprPage(d) + renderKuitansiPage(d) + renderLaporanPages(d) + renderSuratPernyataanPage(d);
}
