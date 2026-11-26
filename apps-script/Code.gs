/**
 * BACKEND GOOGLE APPS SCRIPT - APLIKASI PERJADIN STAND-ALONE
 * BPS KOTA PANGKAL PINANG
 *
 * Catatan: Foto dokumentasi disimpan khusus di cache browser pengguna (tidak dikirim ke Sheet/Drive)
 * sehingga Google Sheet tetap ringan dan tidak memerlukan izin akses Google Drive.
 *
 * Cara Pasang:
 * 1. Buka Google Sheets baru -> Extensions -> Apps Script.
 * 2. Hapus kode bawaan, tempel seluruh kode ini, lalu simpan (Ctrl+S / Cmd+S).
 * 3. Jalankan fungsi `setupDatabase` sekali saja (Run -> setupDatabase) dan berikan izin.
 * 4. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin URL Web App yang muncul, lalu tempel di menu Pengaturan pada Aplikasi Web.
 */

const SHEET_DATA = 'Data';
const SHEET_PEGAWAI = 'Master_Pegawai';
const SHEET_PENGATURAN = 'Pengaturan';

const DATA_HEADERS = [
  'id',
  'nama',
  'nama_singkat',
  'nip',
  'pangkat',
  'golongan',
  'jabatan',
  'unit_kerja',
  'no_st',
  'tanggal_st',
  'tgl_st',
  'kegiatan',
  'kecamatan',
  'wilayah',
  'lokasi',
  'tanggal_perjadin',
  'hari',
  'tgl_perjadin',
  'tanggal_dok',
  'tgl_dok',
  'uraian_biaya',
  'biaya',
  'biaya_fmt',
  'terbilang',
  'narasi_1',
  'narasi_2',
  'narasi_3',
  'ppk_nama',
  'ppk_nip',
  'bendahara_nama',
  'bendahara_nip',
  'created_at',
  'updated_at'
];

const PEGAWAI_HEADERS = [
  'id',
  'nama',
  'nama_singkat',
  'nip',
  'pangkat',
  'golongan',
  'jabatan',
  'unit_kerja'
];

function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let wsData = ss.getSheetByName(SHEET_DATA);
  if (!wsData) wsData = ss.insertSheet(SHEET_DATA);
  if (wsData.getLastRow() === 0) {
    wsData.appendRow(DATA_HEADERS);
    wsData.getRange(1, 1, 1, DATA_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0f3d6e')
      .setFontColor('#ffffff');
    wsData.setFrozenRows(1);
  }

  let wsPegawai = ss.getSheetByName(SHEET_PEGAWAI);
  if (!wsPegawai) wsPegawai = ss.insertSheet(SHEET_PEGAWAI);
  if (wsPegawai.getLastRow() === 0) {
    wsPegawai.appendRow(PEGAWAI_HEADERS);
    wsPegawai.getRange(1, 1, 1, PEGAWAI_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0f3d6e')
      .setFontColor('#ffffff');
    wsPegawai.setFrozenRows(1);
    wsPegawai.appendRow([
      'PEG-001',
      'Nama Pegawai Contoh, S.ST',
      'Nama Contoh',
      '199001012015031001',
      'Penata Muda Tk. I',
      'III/b',
      'Statistisi Ahli Pertama',
      'BPS Kota Pangkal Pinang'
    ]);
  }

  let wsPengaturan = ss.getSheetByName(SHEET_PENGATURAN);
  if (!wsPengaturan) wsPengaturan = ss.insertSheet(SHEET_PENGATURAN);
  if (wsPengaturan.getLastRow() === 0) {
    wsPengaturan.appendRow(['key', 'value']);
    wsPengaturan.getRange(1, 1, 1, 2)
      .setFontWeight('bold')
      .setBackground('#0f3d6e')
      .setFontColor('#ffffff');
    wsPengaturan.appendRow(['ppk_nama', 'Nama PPK, S.Si, M.Si']);
    wsPengaturan.appendRow(['ppk_nip', '198001012005011001']);
    wsPengaturan.appendRow(['bendahara_nama', 'Nama Bendahara, A.Md']);
    wsPengaturan.appendRow(['bendahara_nip', '198505052010012001']);
  }

  const sheet1 = ss.getSheetByName('Sheet1');
  if (sheet1 && ss.getSheets().length > 1 && sheet1.getLastRow() === 0) {
    ss.deleteSheet(sheet1);
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'list';
    if (action === 'ping') {
      return jsonResponse({ ok: true, message: 'Apps Script Perjadin aktif' });
    }
    if (action === 'list') {
      return jsonResponse({
        ok: true,
        data: getAllRows_(SHEET_DATA),
        pegawai: getAllRows_(SHEET_PEGAWAI),
        pengaturan: getSettings_()
      });
    }
    return jsonResponse({ ok: false, error: 'Action tidak dikenal: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action || '';

    if (action === 'create') {
      const record = body.data || {};
      if (!record.id) {
        record.id = 'PJD-' + Utilities.getUuid().slice(0, 8).toUpperCase();
      }
      const now = new Date().toISOString();
      record.created_at = now;
      record.updated_at = now;
      appendRecord_(SHEET_DATA, DATA_HEADERS, record);
      return jsonResponse({ ok: true, data: record });
    }

    if (action === 'update') {
      const record = body.data || {};
      if (!record.id) return jsonResponse({ ok: false, error: 'ID wajib diisi untuk update' });
      record.updated_at = new Date().toISOString();
      const updated = updateRecordById_(SHEET_DATA, DATA_HEADERS, record.id, record);
      if (!updated) return jsonResponse({ ok: false, error: 'Data tidak ditemukan' });
      return jsonResponse({ ok: true, data: record });
    }

    if (action === 'delete') {
      const id = body.id;
      if (!id) return jsonResponse({ ok: false, error: 'ID wajib diisi untuk hapus' });
      const deleted = deleteRecordById_(SHEET_DATA, id);
      return jsonResponse({ ok: deleted, message: deleted ? 'Terhapus' : 'Tidak ditemukan' });
    }

    if (action === 'savePegawai') {
      const peg = body.data || {};
      if (!peg.id) {
        peg.id = 'PEG-' + Utilities.getUuid().slice(0, 6).toUpperCase();
        appendRecord_(SHEET_PEGAWAI, PEGAWAI_HEADERS, peg);
      } else {
        const ok = updateRecordById_(SHEET_PEGAWAI, PEGAWAI_HEADERS, peg.id, peg);
        if (!ok) appendRecord_(SHEET_PEGAWAI, PEGAWAI_HEADERS, peg);
      }
      return jsonResponse({ ok: true, data: peg });
    }

    if (action === 'deletePegawai') {
      const ok = deleteRecordById_(SHEET_PEGAWAI, body.id);
      return jsonResponse({ ok: ok });
    }

    if (action === 'saveSettings') {
      saveSettings_(body.data || {});
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: 'Action POST tidak dikenal: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

/* -------------------- HELPER INTERNAL -------------------- */

function getSheetOrInit_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let ws = ss.getSheetByName(name);
  if (!ws) {
    setupDatabase();
    ws = ss.getSheetByName(name);
  }
  return ws;
}

function getAllRows_(sheetName) {
  const ws = getSheetOrInit_(sheetName);
  const values = ws.getDataRange().getValues();
  if (values.length <= 1) return [];
  const headers = values[0].map(h => String(h).trim());
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row.every(cell => cell === '' || cell === null)) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      let val = row[idx];
      if (val instanceof Date) {
        val = Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      }
      obj[h] = val;
    });
    rows.push(obj);
  }
  return rows;
}

function appendRecord_(sheetName, headers, record) {
  const ws = getSheetOrInit_(sheetName);
  const row = headers.map(h => record[h] !== undefined && record[h] !== null ? record[h] : '');
  ws.appendRow(row);
}

function updateRecordById_(sheetName, headers, id, record) {
  const ws = getSheetOrInit_(sheetName);
  const values = ws.getDataRange().getValues();
  const idCol = headers.indexOf('id');
  if (idCol === -1) return false;
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][idCol]) === String(id)) {
      const merged = headers.map((h, idx) => {
        if (record[h] !== undefined) return record[h];
        return values[i][idx];
      });
      ws.getRange(i + 1, 1, 1, headers.length).setValues([merged]);
      return true;
    }
  }
  return false;
}

function deleteRecordById_(sheetName, id) {
  const ws = getSheetOrInit_(sheetName);
  const values = ws.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) {
      ws.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}

function getSettings_() {
  const ws = getSheetOrInit_(SHEET_PENGATURAN);
  const values = ws.getDataRange().getValues();
  const out = {};
  for (let i = 1; i < values.length; i++) {
    if (values[i][0]) out[String(values[i][0]).trim()] = values[i][1];
  }
  return out;
}

function saveSettings_(obj) {
  const ws = getSheetOrInit_(SHEET_PENGATURAN);
  const values = ws.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < values.length; i++) {
    map[String(values[i][0]).trim()] = i + 1;
  }
  Object.keys(obj).forEach(k => {
    if (map[k]) {
      ws.getRange(map[k], 2).setValue(obj[k]);
    } else {
      ws.appendRow([k, obj[k]]);
    }
  });
}
