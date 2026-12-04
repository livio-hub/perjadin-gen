// Generator file Word (.docx / OOXML) murni di browser tanpa library eksternal
// Menghasilkan dokumen A4 yang rapi di Microsoft Word, Google Docs, LibreOffice, dan WPS Office

(function () {
  const TEXT_ENC = new TextEncoder();

  // Tabel CRC-32 untuk arsip ZIP (STORE)
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function createZipBlob(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = TEXT_ENC.encode(entry.name);
      const data = entry.data instanceof Uint8Array ? entry.data : TEXT_ENC.encode(entry.data);
      const crc = crc32(data);

      const lh = new ArrayBuffer(30);
      const lv = new DataView(lh);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);

      localParts.push(new Uint8Array(lh), nameBytes, data);

      const ch = new ArrayBuffer(46);
      const cv = new DataView(ch);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);

      centralParts.push(new Uint8Array(ch), nameBytes);
      offset += 30 + nameBytes.length + data.length;
    }

    let centralSize = 0;
    for (const p of centralParts) centralSize += p.length;

    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function xmlEsc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function dataUrlToBytes(dataUrl) {
    const m = String(dataUrl || '').match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!m) return null;
    const mime = m[1].toLowerCase();
    const ext = mime.includes('png') ? 'png' : 'jpg';
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { bytes, ext, mime };
  }

  function wRun(text, opts = {}) {
    const font = opts.font || 'Times New Roman';
    const sz = Math.round((opts.sizePt || 11.5) * 2);
    const rPr = [
      `<w:rFonts w:ascii="${xmlEsc(font)}" w:hAnsi="${xmlEsc(font)}" w:cs="${xmlEsc(font)}"/>`,
      opts.bold ? '<w:b/><w:bCs/>' : '',
      opts.italic ? '<w:i/><w:iCs/>' : '',
      opts.underline ? '<w:u w:val="single"/>' : '',
      `<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>`
    ].join('');
    return `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`;
  }

  function wPara(runsXml, opts = {}) {
    const pPr = [];
    const before = opts.spaceBefore !== undefined ? opts.spaceBefore : 0;
    const after = opts.spaceAfter !== undefined ? opts.spaceAfter : 60;
    const line = opts.line !== undefined ? opts.line : 276; // 1.15x
    pPr.push(`<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`);
    if (opts.indentLeft || opts.hanging) {
      const l = opts.indentLeft || 0;
      const h = opts.hanging ? ` w:hanging="${opts.hanging}"` : '';
      pPr.push(`<w:ind w:left="${l}"${h}/>`);
    }
    if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);
    return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${runsXml || ''}</w:p>`;
  }

  function wPageBreak() {
    return '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>';
  }

  function wBlankLines(count = 4, sizePt = 11.5) {
    let out = '';
    for (let i = 0; i < count; i++) {
      out += wPara(wRun('', { sizePt }), { spaceBefore: 0, spaceAfter: 0, line: 240 });
    }
    return out;
  }

  function wBorderDef(b) {
    if (!b) return '<w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>';
    const side = (s) => s ? `w:val="single" w:sz="${s}" w:space="0" w:color="000000"` : 'w:val="none"';
    return [
      `<w:top ${side(b.top)}/>`,
      `<w:left ${side(b.left)}/>`,
      `<w:bottom ${side(b.bottom)}/>`,
      `<w:right ${side(b.right)}/>`
    ].join('');
  }

  function wCell(contentXml, widthTwips, opts = {}) {
    const tcPr = [
      `<w:tcW w:w="${widthTwips}" w:type="dxa"/>`,
      opts.gridSpan ? `<w:gridSpan w:val="${opts.gridSpan}"/>` : '',
      `<w:tcBorders>${wBorderDef(opts.borders)}</w:tcBorders>`
    ];
    if (opts.margins) {
      const m = opts.margins;
      tcPr.push(
        `<w:tcMar><w:top w:w="${m.top ?? 40}" w:type="dxa"/><w:left w:w="${m.left ?? 80}" w:type="dxa"/><w:bottom w:w="${m.bottom ?? 40}" w:type="dxa"/><w:right w:w="${m.right ?? 80}" w:type="dxa"/></w:tcMar>`
      );
    }
    tcPr.push(`<w:vAlign w:val="${opts.vAlign || 'top'}"/>`);
    return `<w:tc><w:tcPr>${tcPr.join('')}</w:tcPr>${contentXml}</w:tc>`;
  }

  function wTable(rowsXml, colWidthsTwips, opts = {}) {
    const totalW = colWidthsTwips.reduce((a, b) => a + b, 0);
    const grid = colWidthsTwips.map(w => `<w:gridCol w:w="${w}"/>`).join('');
    const indent = opts.indentLeft ? `<w:tblInd w:w="${opts.indentLeft}" w:type="dxa"/>` : '';
    let tblBorders;
    if (opts.allBorders) {
      tblBorders = '<w:tblBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/><w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/><w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/><w:insideH w:val="single" w:sz="6" w:space="0" w:color="000000"/><w:insideV w:val="single" w:sz="6" w:space="0" w:color="000000"/></w:tblBorders>';
    } else if (opts.bottomBorder) {
      tblBorders = `<w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="single" w:sz="${opts.bottomBorder}" w:space="0" w:color="000000"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders>`;
    } else {
      tblBorders = '<w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders>';
    }
    const cellMar = opts.cellMar || '<w:tblCellMar><w:top w:w="30" w:type="dxa"/><w:left w:w="60" w:type="dxa"/><w:bottom w:w="30" w:type="dxa"/><w:right w:w="60" w:type="dxa"/></w:tblCellMar>';
    return `
      <w:tbl>
        <w:tblPr>
          <w:tblW w:w="${totalW}" w:type="dxa"/>
          ${indent}
          ${tblBorders}
          <w:tblLayout w:type="fixed"/>
          ${cellMar}
        </w:tblPr>
        <w:tblGrid>${grid}</w:tblGrid>
        ${rowsXml}
      </w:tbl>
    `;
  }

  let _docPrSeq = 1;

  function wImageDrawing(rId, widthPx, heightPx, name) {
    const docPrId = _docPrSeq++;
    const cx = Math.round(widthPx * 9525);
    const cy = Math.round(heightPx * 9525);
    return `
      <w:r>
        <w:drawing>
          <wp:inline distT="0" distB="0" distL="0" distR="0">
            <wp:extent cx="${cx}" cy="${cy}"/>
            <wp:effectExtent l="0" t="0" r="0" b="0"/>
            <wp:docPr id="${docPrId}" name="${xmlEsc(name)}"/>
            <wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>
            <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
              <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                  <pic:nvPicPr>
                    <pic:cNvPr id="${docPrId}" name="${xmlEsc(name)}"/>
                    <pic:cNvPicPr/>
                  </pic:nvPicPr>
                  <pic:blipFill>
                    <a:blip r:embed="${rId}"/>
                    <a:stretch><a:fillRect/></a:stretch>
                  </pic:blipFill>
                  <pic:spPr>
                    <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                  </pic:spPr>
                </pic:pic>
              </a:graphicData>
            </a:graphic>
          </wp:inline>
        </w:drawing>
      </w:r>
    `;
  }

  // Lebar area cetak A4 (210mm = 11906 twips) dengan margin kiri/kanan 1.8cm (1020 twips) -> 9866 twips
  const PAGE_CONTENT_W = 9866;

  function buildMetaRows(rows, col1W, col2W, col3W, opts = {}) {
    const sz = opts.sizePt || 11.5;
    const pad = opts.pad || { top: 25, bottom: 25, left: 40, right: 40 };
    const line = opts.line || 264;
    return rows.map(([label, val, justify]) => {
      const c1 = wCell(wPara(wRun(label, { sizePt: sz }), { spaceAfter: 0, line }), col1W, { margins: pad });
      const c2 = wCell(wPara(wRun(':', { sizePt: sz }), { align: 'center', spaceAfter: 0, line }), col2W, { margins: { ...pad, left: 10, right: 10 } });
      const c3 = wCell(wPara(wRun(val, { sizePt: sz }), { align: justify ? 'both' : 'left', spaceAfter: 0, line }), col3W, { margins: pad });
      return `<w:tr>${c1}${c2}${c3}</w:tr>`;
    }).join('');
  }

  function buildKopBpsXml(logoRelId, alamat) {
    const logoRun = logoRelId ? wImageDrawing(logoRelId, 56, 45, 'LogoBPS') : wRun('');
    const leftCell = wCell(
      wPara(logoRun, { spaceBefore: 0, spaceAfter: 0, line: 240 }),
      1050,
      {
        vAlign: 'center',
        borders: { bottom: 18 },
        margins: { top: 0, left: 0, bottom: 90, right: 100 }
      }
    );
    const rightContent = [
      wPara(wRun('BADAN PUSAT STATISTIK', { font: 'Arial', sizePt: 13, bold: true, italic: true }), { spaceAfter: 0, line: 240 }),
      wPara(wRun('KOTA PANGKAL PINANG', { font: 'Arial', sizePt: 11.5, bold: true, italic: true }), { spaceAfter: 20, line: 240 }),
      wPara(wRun(alamat, { font: 'Arial', sizePt: 8 }), { spaceAfter: 0, line: 240 })
    ].join('');
    const rightCell = wCell(rightContent, PAGE_CONTENT_W - 1050, {
      vAlign: 'center',
      borders: { bottom: 18 },
      margins: { top: 0, left: 60, bottom: 90, right: 0 }
    });
    return wTable(`<w:tr>${leftCell}${rightCell}</w:tr>`, [1050, PAGE_CONTENT_W - 1050], {
      bottomBorder: 18,
      cellMar: '<w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar>'
    });
  }

  function buildDprXml(d) {
    const parts = [];
    parts.push(wPara(wRun('DAFTAR PENGELUARAN RIIL', { sizePt: 13, bold: true, underline: true }), { align: 'center', spaceAfter: 180 }));
    parts.push(wPara(wRun('Yang bertanda tangan di bawah ini :'), { spaceAfter: 60 }));

    const idRows = buildMetaRows([
      ['Nama', d.nama || ''],
      ['NIP', d.nip || ''],
      ['Jabatan', d.jabatan || '']
    ], 1800, 260, PAGE_CONTENT_W - 2060 - 300, { sizePt: 11.5 });
    parts.push(wTable(idRows, [1800, 260, PAGE_CONTENT_W - 2060 - 300], { indentLeft: 300 }));

    parts.push(wPara(
      wRun(`Berdasarkan Surat Tugas (ST) Nomor : ${d.no_st || ''} Tanggal ${d.tgl_st || ''}: dengan ini kami menyatakan dengan sesungguhnya bahwa :`),
      { align: 'both', spaceBefore: 100, spaceAfter: 100 }
    ));

    parts.push(wPara(
      wRun('1. Biaya transport pegawai dan/atau biaya penginapan di bawah ini yang tidak dapat diperoleh bukti bukti pengeluarannya meliputi :'),
      { align: 'both', indentLeft: 300, hanging: 240, spaceAfter: 100 }
    ));

    const tblIndent = 300;
    const tblW = PAGE_CONTENT_W - tblIndent; // 9566
    const cNo = 720;
    const cRp = 540;
    const cNom = 2000;
    const cUraian = tblW - cNo - cRp - cNom;

    const fullBox = { top: 6, left: 6, bottom: 6, right: 6 };
    const rpBox = { top: 6, left: 6, bottom: 6, right: 0 };
    const nomBox = { top: 6, left: 0, bottom: 6, right: 6 };
    const tblPad = { top: 70, bottom: 70, left: 90, right: 90 };

    const hdrRow = `<w:tr>${
      wCell(wPara(wRun('No.', { bold: true }), { align: 'center', spaceAfter: 0 }), cNo, { borders: fullBox, vAlign: 'center', margins: tblPad }) +
      wCell(wPara(wRun('Uraian', { bold: true }), { align: 'center', spaceAfter: 0 }), cUraian, { borders: fullBox, vAlign: 'center', margins: tblPad }) +
      wCell(wPara(wRun('Jumlah', { bold: true }), { align: 'center', spaceAfter: 0 }), cRp + cNom, { gridSpan: 2, borders: fullBox, vAlign: 'center', margins: tblPad })
    }</w:tr>`;

    const itemRow = `<w:tr>${
      wCell(wPara(wRun('1'), { align: 'center', spaceAfter: 0 }), cNo, { borders: fullBox, margins: tblPad }) +
      wCell(wPara(wRun(d.uraian_biaya || ''), { spaceAfter: 0 }), cUraian, { borders: fullBox, margins: tblPad }) +
      wCell(wPara(wRun('Rp'), { spaceAfter: 0 }), cRp, { borders: rpBox, margins: { ...tblPad, right: 20 } }) +
      wCell(wPara(wRun(`${d.biaya_fmt || '0'},-`), { align: 'right', spaceAfter: 0 }), cNom, { borders: nomBox, margins: { ...tblPad, left: 20 } })
    }</w:tr>`;

    const totRow = `<w:tr>${
      wCell(wPara(wRun(''), { spaceAfter: 0 }), cNo, { borders: fullBox, margins: tblPad }) +
      wCell(wPara(wRun('Jumlah', { bold: true }), { align: 'center', spaceAfter: 0 }), cUraian, { borders: fullBox, margins: tblPad }) +
      wCell(wPara(wRun('Rp', { bold: true }), { spaceAfter: 0 }), cRp, { borders: rpBox, margins: { ...tblPad, right: 20 } }) +
      wCell(wPara(wRun(`${d.biaya_fmt || '0'},-`, { bold: true }), { align: 'right', spaceAfter: 0 }), cNom, { borders: nomBox, margins: { ...tblPad, left: 20 } })
    }</w:tr>`;

    parts.push(wTable(hdrRow + itemRow + totRow, [cNo, cUraian, cRp, cNom], { indentLeft: tblIndent, allBorders: true }));

    parts.push(wPara(
      wRun('2. Jumlah uang tersebut pada angka 1 di atas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia untuk menyetorkan kelebihan tersebut ke Kas Negara.'),
      { align: 'both', indentLeft: 300, hanging: 240, spaceBefore: 120, spaceAfter: 100 }
    ));

    parts.push(wPara(wRun('Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya,'), { spaceAfter: 240 }));

    const halfW = Math.floor(PAGE_CONTENT_W / 2);
    const leftTtd = [
      wPara(wRun('Mengetahui/menyetujui'), { spaceAfter: 10 }),
      wPara(wRun('Pejabat Pembuat Komitmen'), { spaceAfter: 10 }),
      wPara(wRun('BPS Kota Pangkal Pinang'), { spaceAfter: 0 }),
      wBlankLines(4),
      wPara(wRun(d.ppk_nama || '', { bold: true, underline: true }), { spaceAfter: 10 }),
      wPara(wRun(`NIP. ${d.ppk_nip || ''}`), { spaceAfter: 0 })
    ].join('');
    const rightTtd = [
      wPara(wRun(`Pangkal Pinang, ${d.tgl_dok || ''}`), { spaceAfter: 10, indentLeft: 360 }),
      wPara(wRun('Pelaksana SPD,'), { spaceAfter: 10, indentLeft: 360 }),
      wPara(wRun(''), { spaceAfter: 0, indentLeft: 360 }),
      wBlankLines(4),
      wPara(wRun(d.nama || '', { bold: true, underline: true }), { spaceAfter: 10, indentLeft: 360 }),
      wPara(wRun(`NIP. ${d.nip || ''}`), { spaceAfter: 0, indentLeft: 360 })
    ].join('');

    parts.push(wTable(`<w:tr>${wCell(leftTtd, halfW) + wCell(rightTtd, PAGE_CONTENT_W - halfW)}</w:tr>`, [halfW, PAGE_CONTENT_W - halfW]));
    return parts.join('');
  }

  function buildKuitansiXml(d, logoRelId) {
    const parts = [];
    const logoRun = logoRelId ? wImageDrawing(logoRelId, 60, 48, 'LogoKuitansi') : wRun('');
    const kopRow = `<w:tr>${
      wCell(wPara(logoRun, { spaceAfter: 0, line: 240 }), 1050, { vAlign: 'center', margins: { top: 0, left: 0, bottom: 40, right: 120 } }) +
      wCell(wPara(wRun('BPS KOTA PANGKAL PINANG', { font: 'Arial', sizePt: 14, bold: true, italic: true }), { spaceAfter: 0, line: 240 }), PAGE_CONTENT_W - 1050, { vAlign: 'center' })
    }</w:tr>`;
    parts.push(wTable(kopRow, [1050, PAGE_CONTENT_W - 1050]));

    parts.push(wPara(wRun('KUITANSI', { sizePt: 15, bold: true }), { align: 'center', spaceBefore: 160, spaceAfter: 260 }));

    const kRows = buildMetaRows([
      ['Sudah terima dari', 'Kuasa Pengguna Anggaran/Pejabat Pembuat Komitmen BPS Kota Pangkal Pinang'],
      ['Uang sebanyak', `Rp.   ${d.biaya_fmt || '0'},-`],
      ['Terbilang', d.terbilang || ''],
      ['Untuk Pembayaran', `Perjalanan dinas kurang dari delapan jam dalam rangka ${d.kegiatan || ''} tanggal ${d.tgl_perjadin || ''}`, true],
      ['Berdasarkan ST No.', d.no_st || ''],
      ['Tanggal', d.tgl_st || '']
    ], 2450, 260, PAGE_CONTENT_W - 2710, {
      sizePt: 11,
      pad: { top: 75, bottom: 75, left: 40, right: 40 },
      line: 276
    });
    parts.push(wTable(kRows, [2450, 260, PAGE_CONTENT_W - 2710]));

    parts.push(wPara(wRun(''), { spaceAfter: 360 }));

    const c1 = 3260;
    const c2 = 3260;
    const c3 = PAGE_CONTENT_W - c1 - c2;
    const fitSz = (txt, base = 10.5) => {
      const len = String(txt || '').length;
      if (len > 32) return 8.5;
      if (len > 26) return 9.5;
      return base;
    };
    const colBlock = (top1, top2, nama, nip) => [
      wPara(wRun(top1, { sizePt: 11 }), { align: 'center', spaceAfter: 10 }),
      wPara(wRun(top2, { sizePt: 11 }), { align: 'center', spaceAfter: 0 }),
      wBlankLines(4, 11),
      wPara(wRun(nama || '', { sizePt: fitSz(nama), bold: true, underline: true }), { align: 'center', spaceAfter: 10 }),
      wPara(wRun(`NIP. ${nip || ''}`, { sizePt: 10.5 }), { align: 'center', spaceAfter: 0 })
    ].join('');

    parts.push(wTable(
      `<w:tr>${
        wCell(colBlock('Setuju Dibayar', 'Pejabat Pembuat Komitmen', d.ppk_nama, d.ppk_nip), c1, { margins: { top: 20, bottom: 20, left: 40, right: 40 } }) +
        wCell(colBlock('Lunas Dibayar', 'Bendahara Pengeluaran', d.bendahara_nama, d.bendahara_nip), c2, { margins: { top: 20, bottom: 20, left: 40, right: 40 } }) +
        wCell(colBlock(`Pangkal Pinang, ${d.tgl_dok || ''}`, 'Yang Menerima,', d.nama, d.nip), c3, { margins: { top: 20, bottom: 20, left: 40, right: 40 } })
      }</w:tr>`,
      [c1, c2, c3]
    ));

    return parts.join('');
  }

  function buildLaporanHal1Xml(d, logoRelId) {
    const alamatLap = 'Jl. Yos Sudarso No. 94 Kota Pangkal Pinang Provinsi Kepulauan Bangka Belitung';
    const parts = [];
    parts.push(buildKopBpsXml(logoRelId, alamatLap));
    parts.push(wPara(wRun('LAPORAN HASIL PERJALANAN DINAS', { sizePt: 12, bold: true }), { align: 'center', spaceBefore: 100, spaceAfter: 120 }));

    const topMeta = buildMetaRows([
      ['Kepada', 'Kepala BPS Kota Pangkal Pinang'],
      ['Tanggal', d.tgl_dok || ''],
      ['Sifat', 'Biasa'],
      ['Lampiran', '1 (satu) halaman'],
      ['Perihal', `Laporan ${d.kegiatan || ''}`]
    ], 1800, 240, PAGE_CONTENT_W - 2040, { sizePt: 10, pad: { top: 20, bottom: 20, left: 30, right: 30 }, line: 240 });
    parts.push(wTable(topMeta, [1800, 240, PAGE_CONTENT_W - 2040]));

    const secTitle = (t) => wPara(wRun(t, { sizePt: 10, bold: true }), { spaceBefore: 100, spaceAfter: 30, line: 240 });

    parts.push(secTitle('I.   Dasar'));
    parts.push(wPara(
      wRun(`Laporan ${d.kegiatan || ''} di Kecamatan ${d.kecamatan || ''} berdasarkan Surat Tugas Kepala BPS Kota Pangkal Pinang Nomor: ${d.no_st || ''} tanggal ${d.tgl_st || ''}.`, { sizePt: 10 }),
      { align: 'both', indentLeft: 300, spaceAfter: 40, line: 252 }
    ));

    parts.push(secTitle('II.  Pegawai Yang Melakukan Kegiatan'));
    const sec2Rows = buildMetaRows([
      ['Nama/NIP', `${d.nama_singkat || ''} / ${d.nip || ''}`],
      ['Pangkat/Gol. Ruang', `${d.pangkat || ''} / ${d.golongan || ''}`],
      ['Jabatan', d.jabatan || '']
    ], 2100, 240, PAGE_CONTENT_W - 2340 - 300, { sizePt: 10, pad: { top: 15, bottom: 15, left: 30, right: 30 }, line: 240 });
    parts.push(wTable(sec2Rows, [2100, 240, PAGE_CONTENT_W - 2340 - 300], { indentLeft: 300 }));

    parts.push(secTitle('III. Waktu Pelaksanaan'));
    const sec3Rows = buildMetaRows([
      ['Hari/tanggal', `${d.hari || ''}, ${d.tgl_perjadin || ''}`],
      ['Wilayah Tugas', d.wilayah || '']
    ], 2100, 240, PAGE_CONTENT_W - 2340 - 300, { sizePt: 10, pad: { top: 15, bottom: 15, left: 30, right: 30 }, line: 240 });
    parts.push(wTable(sec3Rows, [2100, 240, PAGE_CONTENT_W - 2340 - 300], { indentLeft: 300 }));

    parts.push(secTitle('IV. Tujuan Pelaksanaan'));
    const sec4Rows = buildMetaRows([
      ['Tujuan Tugas', `Melaksanakan ${d.kegiatan || ''} di ${d.lokasi || ''}`]
    ], 2100, 240, PAGE_CONTENT_W - 2340 - 300, { sizePt: 10, pad: { top: 15, bottom: 15, left: 30, right: 30 }, line: 240 });
    parts.push(wTable(sec4Rows, [2100, 240, PAGE_CONTENT_W - 2340 - 300], { indentLeft: 300 }));

    parts.push(secTitle('V.   Hasil Pelaksanaan'));
    [d.narasi_1, d.narasi_2, d.narasi_3]
      .filter(x => x && String(x).trim() !== '')
      .forEach(txt => {
        parts.push(wPara(
          wRun('•  ' + String(txt).trim(), { sizePt: 10 }),
          { align: 'both', indentLeft: 520, hanging: 220, spaceAfter: 40, line: 252 }
        ));
      });

    parts.push(secTitle('VI. Penutup'));
    parts.push(wPara(
      wRun('Demikian Laporan perjalanan dinas ini dibuat sebagai bahan laporan dan untuk dapat dipergunakan sebagaimana mestinya.', { sizePt: 10 }),
      { align: 'both', spaceAfter: 160, line: 252 }
    ));

    const leftEmpty = wCell(wPara(wRun(''), { spaceAfter: 0 }), 5000);
    const sigDateTable = wTable(
      buildMetaRows([
        ['Dibuat di', 'Pangkal Pinang'],
        ['Pada tanggal', d.tgl_dok || '']
      ], 1450, 200, PAGE_CONTENT_W - 5000 - 1650, { sizePt: 10, pad: { top: 10, bottom: 10, left: 20, right: 20 }, line: 240 }),
      [1450, 200, PAGE_CONTENT_W - 5000 - 1650]
    );
    const rightSig = [
      sigDateTable,
      wPara(wRun('Yang Melakukan Perjalanan Dinas', { sizePt: 10 }), { spaceBefore: 40, spaceAfter: 0, line: 240 }),
      wBlankLines(3, 10),
      wPara(wRun(d.nama_singkat || '', { sizePt: 10 }), { align: 'center', spaceAfter: 10, line: 240 }),
      wPara(wRun(`NIP. ${d.nip || ''}`, { sizePt: 10 }), { align: 'center', spaceAfter: 0, line: 240 })
    ].join('');

    parts.push(wTable(`<w:tr>${leftEmpty}${wCell(rightSig, PAGE_CONTENT_W - 5000)}</w:tr>`, [5000, PAGE_CONTENT_W - 5000]));
    return parts.join('');
  }

  function buildLaporanHal2Xml(d, logoRelId, photoInfos) {
    const alamatLap = 'Jl. Yos Sudarso No. 94 Kota Pangkal Pinang Provinsi Kepulauan Bangka Belitung';
    const parts = [];
    parts.push(buildKopBpsXml(logoRelId, alamatLap));
    parts.push(wPara(
      wRun(`Dokumentasi Pelaksanaan ${d.kegiatan || ''} di ${d.lokasi || ''}`, { sizePt: 11.5 }),
      { align: 'center', spaceBefore: 140, spaceAfter: 180 }
    ));

    if (!photoInfos.length) {
      parts.push(wPara(wRun('Belum ada foto dokumentasi yang diunggah.', { sizePt: 10.5, italic: true }), { align: 'center', spaceBefore: 400 }));
      return parts.join('');
    }

    const maxH = photoInfos.length === 1 ? 460 : (photoInfos.length === 2 ? 250 : 175);
    const maxW = 430;
    photoInfos.forEach((p, idx) => {
      const scale = Math.min(maxW / p.w, maxH / p.h, 1);
      const w = Math.max(1, Math.round(p.w * scale));
      const h = Math.max(1, Math.round(p.h * scale));
      parts.push(wPara(
        wImageDrawing(p.relId, w, h, `Dokumentasi_${idx + 1}`),
        { align: 'center', spaceBefore: 40, spaceAfter: 100, line: 240 }
      ));
    });
    return parts.join('');
  }

  function buildPernyataanXml(d) {
    const parts = [];
    parts.push(wPara(wRun('SURAT PERNYATAAN', { sizePt: 14, bold: true }), { align: 'center', spaceAfter: 240 }));
    parts.push(wPara(wRun('Yang bertanda tangan di bawah ini :'), { spaceAfter: 80 }));

    const idRows = buildMetaRows([
      ['Nama', d.nama || ''],
      ['NIP', d.nip || ''],
      ['Pangkat/Golongan', `${d.pangkat || ''}/${d.golongan || ''}`],
      ['Jabatan', d.jabatan || ''],
      ['Unit Kerja', d.unit_kerja || '']
    ], 2200, 260, PAGE_CONTENT_W - 2460 - 340, {
      sizePt: 11.5,
      pad: { top: 45, bottom: 45, left: 40, right: 40 },
      line: 300
    });
    parts.push(wTable(idRows, [2200, 260, PAGE_CONTENT_W - 2460 - 340], { indentLeft: 340 }));

    parts.push(wPara(
      wRun(`bahwa dalam rangka Melaksanakan ${d.kegiatan || ''} untuk melaksanakan tugas kedinasan sesuai surat tugas ${d.no_st || ''} tanggal ${d.tgl_st || ''} saya benar-benar tidak menggunakan kendaraan dinas.`),
      { align: 'both', spaceBefore: 200, spaceAfter: 160, line: 360 }
    ));

    parts.push(wPara(
      wRun('Demikian pernyataan ini saya buat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya. Apabila terdapat kekeliruan dalam pertanggungjawaban SPD dan mengakibatkan kerugian negara, saya bersedia dituntut sesuai peraturan yang berlaku dan mengembalikan biaya transpor lokal yang sudah terlanjur saya terima ke kas negara.'),
      { align: 'both', spaceAfter: 400, line: 360 }
    ));

    const halfW = Math.floor(PAGE_CONTENT_W / 2);
    const rightCol = [
      wPara(wRun(`Pangkal Pinang, ${d.tgl_dok || ''}`), { align: 'center', spaceAfter: 10 }),
      wPara(wRun('Pelaksana Perjalanan Dinas'), { align: 'center', spaceAfter: 0 }),
      wBlankLines(4),
      wPara(wRun(d.nama || ''), { align: 'center', spaceAfter: 0 })
    ].join('');
    parts.push(wTable(`<w:tr>${wCell(wPara(wRun('')), halfW) + wCell(rightCol, PAGE_CONTENT_W - halfW)}</w:tr>`, [halfW, PAGE_CONTENT_W - halfW]));
    return parts.join('');
  }

  async function renderSvgStringToPngBytes(svgMarkup, widthPx, heightPx) {
    return new Promise((resolve) => {
      try {
        const scale = 4;
        const pxW = widthPx * scale;
        const pxH = heightPx * scale;
        const sizedSvg = svgMarkup.replace(
          '<svg ',
          `<svg width="${pxW}" height="${pxH}" `
        );
        const svgBase64 = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(sizedSvg)));
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = pxW;
          canvas.height = pxH;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, pxW, pxH);
          const parsed = dataUrlToBytes(canvas.toDataURL('image/png'));
          resolve(parsed ? parsed.bytes : null);
        };
        img.onerror = () => resolve(null);
        img.src = svgBase64;
      } catch (e) {
        resolve(null);
      }
    });
  }

  async function exportPerjadinDocx(enrichedRecord, activeDocFilter) {
    _docPrSeq = 1;
    const filter = activeDocFilter || 'all';
    const mediaEntries = [];
    const docRels = [
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
    ];
    let nextRelNum = 2;

    let logoRelId = '';
    if (filter === 'all' || filter === 'dpr' || filter === 'laporan') {
      const logoBytes = await renderSvgStringToPngBytes(getBpsLogoSvg(), 60, 48);
      if (logoBytes) {
        logoRelId = `rId${nextRelNum++}`;
        mediaEntries.push({ name: 'word/media/logo.png', data: logoBytes });
        docRels.push(`<Relationship Id="${logoRelId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>`);
      }
    }

    const photoInfos = [];
    if (filter === 'all' || filter === 'laporan') {
      const rawPhotos = [enrichedRecord.foto_1, enrichedRecord.foto_2, enrichedRecord.foto_3].filter(Boolean);
      for (let i = 0; i < rawPhotos.length; i++) {
        const parsed = dataUrlToBytes(rawPhotos[i]);
        if (!parsed) continue;
        const dim = await getImageDimensions(rawPhotos[i]);
        const relId = `rId${nextRelNum++}`;
        const fname = `photo${i + 1}.${parsed.ext}`;
        mediaEntries.push({ name: `word/media/${fname}`, data: parsed.bytes });
        docRels.push(`<Relationship Id="${relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${fname}"/>`);
        photoInfos.push({ relId, w: dim.w, h: dim.h });
      }
    }

    const pagesXml = [];
    if (filter === 'all' || filter === 'dpr') {
      pagesXml.push(buildDprXml(enrichedRecord));
      pagesXml.push(buildKuitansiXml(enrichedRecord, logoRelId));
    }
    if (filter === 'all' || filter === 'laporan') {
      pagesXml.push(buildLaporanHal1Xml(enrichedRecord, logoRelId));
      pagesXml.push(buildLaporanHal2Xml(enrichedRecord, logoRelId, photoInfos));
    }
    if (filter === 'all' || filter === 'pernyataan') {
      pagesXml.push(buildPernyataanXml(enrichedRecord));
    }

    const bodyXml = pagesXml.join(wPageBreak());

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${bodyXml}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="850" w:right="1020" w:bottom="850" w:left="1020" w:header="567" w:footer="567" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
        <w:sz w:val="23"/><w:szCs w:val="23"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr><w:spacing w:before="0" w:after="60" w:line="276" w:lineRule="auto"/></w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
</w:styles>`;

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${docRels.join('\n  ')}
</Relationships>`;

    const blob = createZipBlob([
      { name: '[Content_Types].xml', data: contentTypesXml },
      { name: '_rels/.rels', data: rootRelsXml },
      { name: 'word/_rels/document.xml.rels', data: docRelsXml },
      { name: 'word/styles.xml', data: stylesXml },
      { name: 'word/document.xml', data: documentXml },
      ...mediaEntries
    ]);

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const safeName = (enrichedRecord.nama_singkat || 'Perjadin').replace(/\s+/g, '_');
    a.download = `Dokumen_Perjadin_${safeName}_${enrichedRecord.tanggal_perjadin || 'export'}.docx`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  window.exportPerjadinDocx = exportPerjadinDocx;
})();
