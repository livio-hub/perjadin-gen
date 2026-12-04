// Template HTML untuk Surat Pernyataan Tidak Menggunakan Kendaraan Dinas

function renderSuratPernyataanPage(d) {
  return `
    <div class="a4-page doc-pernyataan" data-doc-type="pernyataan">
      <div class="doc-heading" style="font-size:14pt;">SURAT PERNYATAAN</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <table class="indent-wrap" style="width:100%;border-collapse:collapse;margin-bottom:14pt;">
        <tr>
          <td style="width:16pt;border:none;padding:0;"></td>
          <td style="border:none;padding:0;">
            <table class="meta-table" style="width:100%;border-collapse:collapse;margin-bottom:0;">
              <tr>
                <td class="meta-label" style="width:110pt;padding:3pt 4pt;">Nama</td>
                <td class="meta-colon" style="width:12pt;padding:3pt 4pt;">:</td>
                <td style="padding:3pt 4pt;">${escHtml(d.nama)}</td>
              </tr>
              <tr>
                <td class="meta-label" style="width:110pt;padding:3pt 4pt;">NIP</td>
                <td class="meta-colon" style="width:12pt;padding:3pt 4pt;">:</td>
                <td style="padding:3pt 4pt;">${escHtml(d.nip)}</td>
              </tr>
              <tr>
                <td class="meta-label" style="width:110pt;padding:3pt 4pt;">Pangkat/Golongan</td>
                <td class="meta-colon" style="width:12pt;padding:3pt 4pt;">:</td>
                <td style="padding:3pt 4pt;">${escHtml(d.pangkat)}/${escHtml(d.golongan)}</td>
              </tr>
              <tr>
                <td class="meta-label" style="width:110pt;padding:3pt 4pt;">Jabatan</td>
                <td class="meta-colon" style="width:12pt;padding:3pt 4pt;">:</td>
                <td style="padding:3pt 4pt;">${escHtml(d.jabatan)}</td>
              </tr>
              <tr>
                <td class="meta-label" style="width:110pt;padding:3pt 4pt;">Unit Kerja</td>
                <td class="meta-colon" style="width:12pt;padding:3pt 4pt;">:</td>
                <td style="padding:3pt 4pt;">${escHtml(d.unit_kerja)}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
      <p style="text-align:justify;line-height:1.65;">
        bahwa dalam rangka Melaksanakan ${escHtml(d.kegiatan)} untuk melaksanakan tugas kedinasan sesuai surat tugas ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)} saya benar-benar tidak menggunakan kendaraan dinas.
      </p>
      <p style="text-align:justify;line-height:1.65;">
        Demikian pernyataan ini saya buat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya. Apabila terdapat kekeliruan dalam pertanggungjawaban SPD dan mengakibatkan kerugian negara, saya bersedia dituntut sesuai peraturan yang berlaku dan mengembalikan biaya transpor lokal yang sudah terlanjur saya terima ke kas negara.
      </p>
      <table class="ttd-table" style="width:100%;border-collapse:collapse;margin-top:34pt;table-layout:fixed;">
        <tr>
          <td style="width:50%;border:none;padding:0;"></td>
          <td style="width:50%;vertical-align:top;text-align:center;border:none;padding:0;">
            <div>Pangkal Pinang, ${escHtml(d.tgl_dok)}</div>
            <div>Pelaksana Perjalanan Dinas</div>
            <div style="height:48pt;line-height:48pt;">&nbsp;</div>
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
