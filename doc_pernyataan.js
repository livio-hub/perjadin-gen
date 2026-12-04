// Template HTML untuk Surat Pernyataan Tidak Menggunakan Kendaraan Dinas

function renderSuratPernyataanPage(d) {
  return `
    <div class="a4-page doc-pernyataan" data-doc-type="pernyataan">
      <p class="doc-heading" align="center" style="text-align:center;font-weight:bold;font-size:14pt;margin:0 0 14pt 0;">SURAT PERNYATAAN</p>
      <p style="margin:6pt 0;">Yang bertanda tangan di bawah ini :</p>
      <table class="meta-table" width="100%" cellspacing="0" cellpadding="3" style="width:100%;border-collapse:collapse;margin:4pt 0 14pt 0;">
        <tr>
          <td class="meta-label" width="156" style="width:118pt;padding:3pt 4pt 3pt 16pt;border:none;vertical-align:top;">Nama</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:3pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:3pt 4pt;border:none;vertical-align:top;">${escHtml(d.nama)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="156" style="width:118pt;padding:3pt 4pt 3pt 16pt;border:none;vertical-align:top;">NIP</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:3pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:3pt 4pt;border:none;vertical-align:top;">${escHtml(d.nip)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="156" style="width:118pt;padding:3pt 4pt 3pt 16pt;border:none;vertical-align:top;">Pangkat/Golongan</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:3pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:3pt 4pt;border:none;vertical-align:top;">${escHtml(d.pangkat)}/${escHtml(d.golongan)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="156" style="width:118pt;padding:3pt 4pt 3pt 16pt;border:none;vertical-align:top;">Jabatan</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:3pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:3pt 4pt;border:none;vertical-align:top;">${escHtml(d.jabatan)}</td>
        </tr>
        <tr>
          <td class="meta-label" width="156" style="width:118pt;padding:3pt 4pt 3pt 16pt;border:none;vertical-align:top;">Unit Kerja</td>
          <td class="meta-colon" width="16" align="center" style="width:12pt;padding:3pt 2pt;border:none;vertical-align:top;text-align:center;">:</td>
          <td style="padding:3pt 4pt;border:none;vertical-align:top;">${escHtml(d.unit_kerja)}</td>
        </tr>
      </table>
      <p style="margin:8pt 0;text-align:justify;line-height:1.65;">
        bahwa dalam rangka Melaksanakan ${escHtml(d.kegiatan)} untuk melaksanakan tugas kedinasan sesuai surat tugas ${escHtml(d.no_st)} tanggal ${escHtml(d.tgl_st)} saya benar-benar tidak menggunakan kendaraan dinas.
      </p>
      <p style="margin:8pt 0;text-align:justify;line-height:1.65;">
        Demikian pernyataan ini saya buat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya. Apabila terdapat kekeliruan dalam pertanggungjawaban SPD dan mengakibatkan kerugian negara, saya bersedia dituntut sesuai peraturan yang berlaku dan mengembalikan biaya transpor lokal yang sudah terlanjur saya terima ke kas negara.
      </p>
      <table class="ttd-table" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-top:32pt;table-layout:fixed;">
        <tr>
          <td width="50%" style="width:50%;border:none;padding:0;">&nbsp;</td>
          <td width="50%" align="center" style="width:50%;vertical-align:top;text-align:center;border:none;padding:0;">
            <p style="margin:0;text-align:center;">Pangkal Pinang, ${escHtml(d.tgl_dok)}</p>
            <p style="margin:0;text-align:center;">Pelaksana Perjalanan Dinas</p>
            <p style="margin:0;line-height:46pt;mso-line-height-rule:exactly;">&nbsp;</p>
            <p class="ttd-nama" align="center" style="margin:0;text-align:center;">${escHtml(d.nama)}</p>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function renderAllDocuments(d) {
  return renderDprPage(d) + renderKuitansiPage(d) + renderLaporanPages(d) + renderSuratPernyataanPage(d);
}
