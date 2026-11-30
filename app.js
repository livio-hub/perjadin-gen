// Aplikasi Utama Sistem Perjadin Stand-Alone — BPS Kota Pangkal Pinang

const LS_KEYS = {
  DATA: 'perjadin_data_v1',
  PEGAWAI: 'perjadin_pegawai_v1',
  SETTINGS: 'perjadin_settings_v1',
  PHOTOS: 'perjadin_photos_cache_v1'
};

let state = {
  records: [],
  pegawai: [],
  photoCache: {},
  settings: {
    gas_url: '',
    ppk_nama: 'Nama PPK, S.Si, M.Si',
    ppk_nip: '198001012005011001',
    bendahara_nama: 'Nama Bendahara, A.Md',
    bendahara_nip: '198505052010012001'
  },
  photos: { 1: '', 2: '', 3: '' },
  activeDocFilter: 'all',
  selectedPreviewId: ''
};

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === tabId));
  if (tabId === 'tab-preview') {
    fitSignatureNames();
  }
}

function loadLocalState() {
  try {
    const savedSettings = JSON.parse(localStorage.getItem(LS_KEYS.SETTINGS) || 'null');
    if (savedSettings) state.settings = { ...state.settings, ...savedSettings };

    const savedPhotos = JSON.parse(localStorage.getItem(LS_KEYS.PHOTOS) || 'null');
    if (savedPhotos && typeof savedPhotos === 'object') {
      state.photoCache = savedPhotos;
    }

    const savedPegawai = JSON.parse(localStorage.getItem(LS_KEYS.PEGAWAI) || 'null');
    if (Array.isArray(savedPegawai) && savedPegawai.length) {
      state.pegawai = savedPegawai;
    } else {
      state.pegawai = [{
        id: 'PEG-001',
        nama: 'Budi Santoso, S.ST',
        nama_singkat: 'Budi Santoso',
        nip: '199001012015031001',
        pangkat: 'Penata Muda Tk. I',
        golongan: 'III/b',
        jabatan: 'Statistisi Ahli Pertama',
        unit_kerja: 'BPS Kota Pangkal Pinang'
      }];
    }

    const savedData = JSON.parse(localStorage.getItem(LS_KEYS.DATA) || 'null');
    if (Array.isArray(savedData)) {
      state.records = savedData.map(attachCachedPhotos);
    }
  } catch (e) {
    console.warn('Gagal memuat LocalStorage:', e);
  }
}

function saveLocalState() {
  const recordsWithoutPhotos = state.records.map(stripPhotos);
  localStorage.setItem(LS_KEYS.DATA, JSON.stringify(recordsWithoutPhotos));
  localStorage.setItem(LS_KEYS.PEGAWAI, JSON.stringify(state.pegawai));
  localStorage.setItem(LS_KEYS.SETTINGS, JSON.stringify(state.settings));
  try {
    localStorage.setItem(LS_KEYS.PHOTOS, JSON.stringify(state.photoCache));
  } catch (e) {
    showToast('Cache foto browser hampir penuh. Hapus foto lama jika gagal menyimpan.');
  }
}

function stripPhotos(rec) {
  const copy = { ...rec };
  delete copy.foto_1;
  delete copy.foto_2;
  delete copy.foto_3;
  return copy;
}

function attachCachedPhotos(rec) {
  const cached = state.photoCache[rec.id] || {};
  return {
    ...rec,
    foto_1: cached.foto_1 || '',
    foto_2: cached.foto_2 || '',
    foto_3: cached.foto_3 || ''
  };
}

function updateConnBadge(online) {
  const badge = document.getElementById('connBadge');
  if (online) {
    badge.textContent = 'Terhubung Google Sheet';
    badge.className = 'badge badge-online';
  } else {
    badge.textContent = state.settings.gas_url ? 'Offline / Gagal Sinkron' : 'Mode Lokal';
    badge.className = 'badge badge-offline';
  }
}

async function apiGet(action) {
  const url = (state.settings.gas_url || '').trim();
  if (!url) return null;
  const sep = url.includes('?') ? '&' : '?';
  const res = await fetch(`${url}${sep}action=${encodeURIComponent(action)}`);
  return await res.json();
}

async function apiPost(payload) {
  const url = (state.settings.gas_url || '').trim();
  if (!url) return null;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  return await res.json();
}

async function syncFromSheet(quiet = false) {
  if (!state.settings.gas_url) {
    updateConnBadge(false);
    renderAllUI();
    return;
  }
  try {
    const res = await apiGet('list');
    if (res && res.ok) {
      const sheetRows = Array.isArray(res.data) ? res.data : [];
      state.records = sheetRows.map(attachCachedPhotos);
      if (Array.isArray(res.pegawai) && res.pegawai.length) state.pegawai = res.pegawai;
      if (res.pengaturan) state.settings = { ...state.settings, ...res.pengaturan };
      saveLocalState();
      updateConnBadge(true);
      renderAllUI();
      if (!quiet) showToast('Data berhasil disinkronkan dari Google Sheet');
    } else {
      updateConnBadge(false);
      if (!quiet) showToast('Respon Apps Script tidak valid');
    }
  } catch (err) {
    updateConnBadge(false);
    if (!quiet) showToast('Gagal terhubung ke Google Sheet: ' + err.message);
  }
}

function enrichRecord(raw) {
  const biayaNum = Number(raw.biaya) || 0;
  return {
    ...raw,
    tgl_st: formatTanggalIndo(raw.tanggal_st),
    tgl_perjadin: formatTanggalIndo(raw.tanggal_perjadin),
    hari: namaHariIndo(raw.tanggal_perjadin),
    tgl_dok: formatTanggalIndo(raw.tanggal_dok),
    biaya: biayaNum,
    biaya_fmt: formatRupiah(biayaNum),
    terbilang: terbilangRupiah(biayaNum),
    ppk_nama: raw.ppk_nama || state.settings.ppk_nama,
    ppk_nip: raw.ppk_nip || state.settings.ppk_nip,
    bendahara_nama: raw.bendahara_nama || state.settings.bendahara_nama,
    bendahara_nip: raw.bendahara_nip || state.settings.bendahara_nip
  };
}

function renderAllUI() {
  renderKpis();
  renderPerjadinTable();
  renderPegawaiOptions();
  renderPegawaiTable();
  renderSettingsForm();
  renderPreviewSelect();
  renderPreviewDocuments();
}

function renderKpis() {
  document.getElementById('kpiTotal').textContent = state.records.length;
  const totalBiaya = state.records.reduce((s, r) => s + (Number(r.biaya) || 0), 0);
  document.getElementById('kpiBiaya').textContent = 'Rp ' + formatRupiah(totalBiaya);
  document.getElementById('kpiPegawai').textContent = state.pegawai.length;
}

function renderPerjadinTable() {
  const tbody = document.getElementById('perjadinTableBody');
  const q = (document.getElementById('searchInput').value || '').toLowerCase();
  const filtered = state.records.filter(r => {
    const hay = `${r.nama} ${r.kegiatan} ${r.no_st} ${r.kecamatan} ${r.lokasi}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state">Belum ada data perjadin yang sesuai.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((r, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td>${escHtml(r.tgl_perjadin || formatTanggalIndo(r.tanggal_perjadin))}</td>
      <td><strong>${escHtml(r.nama_singkat || r.nama)}</strong><br><small>${escHtml(r.nip)}</small></td>
      <td>${escHtml(r.no_st)}<br><small>${escHtml(r.tgl_st || formatTanggalIndo(r.tanggal_st))}</small></td>
      <td>${escHtml(r.kegiatan)}<br><small>Kec. ${escHtml(r.kecamatan)} — ${escHtml(r.lokasi)}</small></td>
      <td>Rp ${escHtml(formatRupiah(r.biaya))}</td>
      <td class="text-center">
        <div class="action-btns">
          <button type="button" class="btn btn-xs btn-primary" onclick="openPreview('${escHtml(r.id)}')">🖨️ Dokumen</button>
          <button type="button" class="btn btn-xs btn-secondary" onclick="editRecord('${escHtml(r.id)}')">✏️ Edit</button>
          <button type="button" class="btn btn-xs btn-secondary" onclick="duplicateRecord('${escHtml(r.id)}')">📋 Duplikat</button>
          <button type="button" class="btn btn-xs btn-danger-outline" onclick="deleteRecord('${escHtml(r.id)}')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderPegawaiOptions() {
  const sel = document.getElementById('f_pegawai_select');
  sel.innerHTML = '<option value="">-- Pilih Pegawai untuk Isi Otomatis --</option>' +
    state.pegawai.map(p => `<option value="${escHtml(p.id)}">${escHtml(p.nama)} (${escHtml(p.nip)})</option>`).join('');
}

function renderPegawaiTable() {
  const tbody = document.getElementById('pegawaiTableBody');
  if (!state.pegawai.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-state">Belum ada data pegawai.</td></tr>';
    return;
  }
  tbody.innerHTML = state.pegawai.map(p => `
    <tr>
      <td><strong>${escHtml(p.nama)}</strong><br><small>${escHtml(p.jabatan)}</small></td>
      <td>${escHtml(p.nip)}</td>
      <td>${escHtml(p.pangkat)} (${escHtml(p.golongan)})</td>
      <td>
        <div class="action-btns">
          <button type="button" class="btn btn-xs btn-secondary" onclick="editPegawai('${escHtml(p.id)}')">Edit</button>
          <button type="button" class="btn btn-xs btn-danger-outline" onclick="deletePegawai('${escHtml(p.id)}')">Hapus</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderSettingsForm() {
  document.getElementById('s_gas_url').value = state.settings.gas_url || '';
  document.getElementById('s_ppk_nama').value = state.settings.ppk_nama || '';
  document.getElementById('s_ppk_nip').value = state.settings.ppk_nip || '';
  document.getElementById('s_bendahara_nama').value = state.settings.bendahara_nama || '';
  document.getElementById('s_bendahara_nip').value = state.settings.bendahara_nip || '';
}

function renderPreviewSelect() {
  const sel = document.getElementById('previewRecordSelect');
  if (!state.records.length) {
    sel.innerHTML = '<option value="">-- Belum ada data --</option>';
    state.selectedPreviewId = '';
    return;
  }
  if (!state.selectedPreviewId || !state.records.some(r => r.id === state.selectedPreviewId)) {
    state.selectedPreviewId = state.records[0].id;
  }
  sel.innerHTML = state.records.map(r =>
    `<option value="${escHtml(r.id)}" ${r.id === state.selectedPreviewId ? 'selected' : ''}>${escHtml(r.nama_singkat || r.nama)} — ${escHtml(r.kegiatan)} (${escHtml(r.tgl_perjadin || r.tanggal_perjadin)})</option>`
  ).join('');
}

function renderPreviewDocuments() {
  const area = document.getElementById('printArea');
  const rec = state.records.find(r => r.id === state.selectedPreviewId);
  if (!rec) {
    area.innerHTML = '<div class="empty-state no-print">Pilih atau simpan data perjadin terlebih dahulu untuk melihat pratinjau dokumen.</div>';
    return;
  }
  const enriched = enrichRecord(attachCachedPhotos(rec));
  area.innerHTML = renderAllDocuments(enriched);
  applyDocFilter();
}

function applyDocFilter() {
  const f = state.activeDocFilter;
  document.querySelectorAll('#printArea .a4-page').forEach(page => {
    const show = f === 'all' || page.dataset.docType === f;
    page.style.display = show ? 'block' : 'none';
  });
  fitSignatureNames();
}

function fitSignatureNames() {
  document.querySelectorAll('#printArea .ttd-nama, #printArea .ttd-tgl').forEach(el => {
    const parent = el.parentElement;
    if (!parent || parent.clientWidth <= 0) return;
    const pStyle = window.getComputedStyle(parent);
    const eStyle = window.getComputedStyle(el);
    const availWidth = parent.clientWidth
      - (parseFloat(pStyle.paddingLeft) || 0)
      - (parseFloat(pStyle.paddingRight) || 0)
      - (parseFloat(eStyle.paddingLeft) || 0)
      - (parseFloat(eStyle.paddingRight) || 0)
      - 4;
    if (availWidth < 60) return;

    el.style.whiteSpace = 'nowrap';
    let sizePt = 11.5;
    el.style.fontSize = sizePt + 'pt';

    const range = document.createRange();
    range.selectNodeContents(el);
    while (range.getBoundingClientRect().width > availWidth && sizePt > 7.5) {
      sizePt -= 0.5;
      el.style.fontSize = sizePt + 'pt';
    }
  });
}

function updateBiayaPreview() {
  const val = Number(document.getElementById('f_biaya').value) || 0;
  document.getElementById('biayaPreview').textContent = `Rp ${formatRupiah(val)},- (${terbilangRupiah(val)})`;
}

function setPhotoThumb(idx, src) {
  state.photos[idx] = src || '';
  const el = document.getElementById(`thumb_${idx}`);
  el.innerHTML = src ? `<img src="${escHtml(src)}" alt="Foto ${idx}" />` : 'Belum ada foto';
}

function resetPerjadinForm() {
  document.getElementById('perjadinForm').reset();
  document.getElementById('f_id').value = '';
  document.getElementById('f_unit_kerja').value = 'BPS Kota Pangkal Pinang';
  document.getElementById('formTitle').textContent = 'Tambah Data Perjalanan Dinas';
  setPhotoThumb(1, '');
  setPhotoThumb(2, '');
  setPhotoThumb(3, '');
  updateBiayaPreview();
}

window.openPreview = function (id) {
  state.selectedPreviewId = id;
  renderPreviewSelect();
  renderPreviewDocuments();
  switchTab('tab-preview');
};

window.editRecord = function (id) {
  const r = state.records.find(x => x.id === id);
  if (!r) return;
  const cached = state.photoCache[id] || {};
  document.getElementById('f_id').value = r.id;
  document.getElementById('f_nama').value = r.nama || '';
  document.getElementById('f_nama_singkat').value = r.nama_singkat || '';
  document.getElementById('f_nip').value = r.nip || '';
  document.getElementById('f_pangkat').value = r.pangkat || '';
  document.getElementById('f_golongan').value = r.golongan || '';
  document.getElementById('f_jabatan').value = r.jabatan || '';
  document.getElementById('f_unit_kerja').value = r.unit_kerja || 'BPS Kota Pangkal Pinang';
  document.getElementById('f_no_st').value = r.no_st || '';
  document.getElementById('f_tanggal_st').value = (r.tanggal_st || '').split('T')[0];
  document.getElementById('f_kegiatan').value = r.kegiatan || '';
  document.getElementById('f_kecamatan').value = r.kecamatan || '';
  document.getElementById('f_wilayah').value = r.wilayah || '';
  document.getElementById('f_lokasi').value = r.lokasi || '';
  document.getElementById('f_tanggal_perjadin').value = (r.tanggal_perjadin || '').split('T')[0];
  document.getElementById('f_tanggal_dok').value = (r.tanggal_dok || '').split('T')[0];
  document.getElementById('f_uraian_biaya').value = r.uraian_biaya || '';
  document.getElementById('f_biaya').value = r.biaya || 0;
  document.getElementById('f_narasi_1').value = r.narasi_1 || '';
  document.getElementById('f_narasi_2').value = r.narasi_2 || '';
  document.getElementById('f_narasi_3').value = r.narasi_3 || '';
  setPhotoThumb(1, cached.foto_1 || '');
  setPhotoThumb(2, cached.foto_2 || '');
  setPhotoThumb(3, cached.foto_3 || '');
  updateBiayaPreview();
  document.getElementById('formTitle').textContent = 'Edit Data Perjalanan Dinas';
  switchTab('tab-form');
};

window.duplicateRecord = function (id) {
  window.editRecord(id);
  document.getElementById('f_id').value = '';
  document.getElementById('formTitle').textContent = 'Duplikat Data Perjalanan Dinas';
  showToast('Data disalin ke form. Silakan ubah tanggal/pegawai lalu simpan.');
};

window.deleteRecord = async function (id) {
  if (!confirm('Hapus data perjadin ini?')) return;
  state.records = state.records.filter(r => r.id !== id);
  delete state.photoCache[id];
  saveLocalState();
  if (state.settings.gas_url) {
    try { await apiPost({ action: 'delete', id }); } catch (e) { console.warn(e); }
  }
  renderAllUI();
  showToast('Data perjadin dihapus');
};

window.editPegawai = function (id) {
  const p = state.pegawai.find(x => x.id === id);
  if (!p) return;
  document.getElementById('p_id').value = p.id;
  document.getElementById('p_nama').value = p.nama || '';
  document.getElementById('p_nama_singkat').value = p.nama_singkat || '';
  document.getElementById('p_nip').value = p.nip || '';
  document.getElementById('p_pangkat').value = p.pangkat || '';
  document.getElementById('p_golongan').value = p.golongan || '';
  document.getElementById('p_jabatan').value = p.jabatan || '';
  document.getElementById('p_unit_kerja').value = p.unit_kerja || 'BPS Kota Pangkal Pinang';
};

window.deletePegawai = async function (id) {
  if (!confirm('Hapus pegawai ini dari master?')) return;
  state.pegawai = state.pegawai.filter(p => p.id !== id);
  saveLocalState();
  if (state.settings.gas_url) {
    try { await apiPost({ action: 'deletePegawai', id }); } catch (e) { console.warn(e); }
  }
  renderAllUI();
  showToast('Pegawai dihapus');
};

function svgElementToPngDataUrl(svgEl, widthPx, heightPx) {
  return new Promise((resolve) => {
    try {
      const clone = svgEl.cloneNode(true);
      clone.setAttribute('width', widthPx);
      clone.setAttribute('height', heightPx);
      const svgStr = new XMLSerializer().serializeToString(clone);
      const svgBase64 = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgStr)));
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = widthPx * 2;
        canvas.height = heightPx * 2;
        const ctx = canvas.getContext('2d');
        ctx.scale(2, 2);
        ctx.drawImage(img, 0, 0, widthPx, heightPx);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => resolve('');
      img.src = svgBase64;
    } catch (e) {
      resolve('');
    }
  });
}

async function downloadAsWord() {
  const rec = state.records.find(r => r.id === state.selectedPreviewId);
  if (!rec) return showToast('Pilih data terlebih dahulu');
  fitSignatureNames();

  const visiblePages = Array.from(document.querySelectorAll('#printArea .a4-page'))
    .filter(el => el.style.display !== 'none');

  const firstSvg = document.querySelector('#printArea svg');
  const logoPng = firstSvg ? await svgElementToPngDataUrl(firstSvg, 62, 49) : '';

  const pagesHtml = visiblePages.map(el => {
    const clone = el.cloneNode(true);
    clone.removeAttribute('style');
    if (logoPng) {
      clone.querySelectorAll('svg').forEach(svg => {
        const img = document.createElement('img');
        img.src = logoPng;
        img.width = 60;
        img.height = 48;
        img.style.display = 'block';
        svg.parentNode.replaceChild(img, svg);
      });
    }
    clone.querySelectorAll('.doc-photo-item').forEach(img => {
      img.setAttribute('width', '430');
      img.style.width = '430px';
      img.style.maxHeight = '230px';
      img.style.display = 'block';
      img.style.margin = '8px auto';
    });
    return clone.outerHTML;
  }).join('<br clear="all" style="page-break-before:always;" />');

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="utf-8">
    <!--[if gte mso 9]><xml>
      <w:WordDocument>
        <w:View>Print</w:View>
        <w:Zoom>100</w:Zoom>
        <w:DoNotOptimizeForBrowser/>
      </w:WordDocument>
    </xml><![endif]-->
    <style>
      @page Section1 {
        size: 595.3pt 841.9pt;
        margin: 1.6cm 2cm 1.6cm 2cm;
        mso-header-margin: 1cm;
        mso-footer-margin: 1cm;
      }
      div.Section1 { page: Section1; width: 100%; }
      body { font-family: "Times New Roman", Times, serif; font-size: 11.5pt; color: #000; line-height: 1.4; margin: 0; padding: 0; }
      p { margin: 6pt 0; }
      table { border-collapse: collapse; max-width: 100%; }
      .kop-table { width: 100%; border-collapse: collapse; border-bottom: 2pt solid #000; margin-bottom: 12pt; }
      .kop-table td { border: none; padding-bottom: 6pt; vertical-align: middle; }
      .kop-table-plain { width: 100%; border-collapse: collapse; margin-bottom: 8pt; }
      .kop-table-plain td { border: none; padding-bottom: 4pt; vertical-align: middle; }
      .kop-text { font-family: Arial, Helvetica, sans-serif; }
      .kop-title { font-size: 13.5pt; font-weight: bold; font-style: italic; line-height: 1.15; }
      .kop-sub { font-size: 12pt; font-weight: bold; font-style: italic; line-height: 1.15; }
      .kop-addr { font-size: 8pt; line-height: 1.25; margin-top: 2pt; }
      .kop-kuitansi-title { font-family: Arial, Helvetica, sans-serif; font-weight: bold; font-size: 14pt; font-style: italic; }
      .doc-heading { text-align: center; font-weight: bold; font-size: 13pt; margin: 10pt 0 14pt; }
      .underline { text-decoration: underline; }
      .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 10pt; }
      .meta-table td { border: none; padding: 2pt 4pt; vertical-align: top; }
      .kuitansi-meta td { padding: 4.5pt 4pt; }
      .meta-label { width: 110pt; }
      .meta-colon { width: 12pt; text-align: center; }
      .dpr-table { width: 100%; border-collapse: collapse; margin: 10pt 0; }
      .dpr-table th, .dpr-table td { border: 1pt solid #000; padding: 5pt 7pt; vertical-align: top; }
      .dpr-table th { text-align: center; font-weight: bold; }
      .no-border-table { width: 100%; border-collapse: collapse; border: none; }
      .no-border-table td { border: none !important; padding: 0 2pt !important; }
      .ttd-table { width: 100%; border-collapse: collapse; }
      .ttd-table td { border: none; vertical-align: top; }
      .ttd-space { line-height: 52pt; mso-line-height-rule: exactly; margin: 0; }
      .ttd-nama { white-space: nowrap; }
      .lap-section { margin-top: 8pt; }
      .lap-section-title { font-weight: bold; margin-bottom: 3pt; }
      .lap-indent { padding-left: 14pt; }
      .lap-narasi p { margin: 3pt 0; text-align: justify; }
      .doc-photos-wrap { text-align: center; margin-top: 10pt; }
      .doc-photo-item { max-width: 430px; max-height: 230px; margin: 8pt auto; display: block; border: 1pt solid #cbd5e1; }
    </style></head>
    <body><div class="Section1">${pagesHtml}</div></body></html>
  `;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const safeName = (rec.nama_singkat || 'Perjadin').replace(/\s+/g, '_');
  a.download = `Dokumen_Perjadin_${safeName}_${rec.tanggal_perjadin || 'export'}.doc`;
  a.click();
  URL.revokeObjectURL(a.href);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('navLogo').innerHTML = getBpsLogoSvg();
  loadLocalState();
  renderAllUI();
  if (state.settings.gas_url) syncFromSheet(true);

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btnNewPerjadin').addEventListener('click', () => {
    resetPerjadinForm();
    switchTab('tab-form');
  });

  document.getElementById('btnResetForm').addEventListener('click', resetPerjadinForm);
  document.getElementById('searchInput').addEventListener('input', renderPerjadinTable);
  document.getElementById('f_biaya').addEventListener('input', updateBiayaPreview);

  document.getElementById('f_pegawai_select').addEventListener('change', (e) => {
    const p = state.pegawai.find(x => x.id === e.target.value);
    if (!p) return;
    document.getElementById('f_nama').value = p.nama || '';
    document.getElementById('f_nama_singkat').value = p.nama_singkat || '';
    document.getElementById('f_nip').value = p.nip || '';
    document.getElementById('f_pangkat').value = p.pangkat || '';
    document.getElementById('f_golongan').value = p.golongan || '';
    document.getElementById('f_jabatan').value = p.jabatan || '';
    document.getElementById('f_unit_kerja').value = p.unit_kerja || 'BPS Kota Pangkal Pinang';
  });

  document.querySelectorAll('.photo-input').forEach(inp => {
    inp.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const idx = inp.dataset.idx;
      const compressed = await compressImageFile(file);
      setPhotoThumb(idx, compressed);
    });
  });

  document.querySelectorAll('.clear-photo').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.idx;
      setPhotoThumb(idx, '');
      document.querySelector(`.photo-input[data-idx="${idx}"]`).value = '';
    });
  });

  document.getElementById('perjadinForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const existingId = document.getElementById('f_id').value;
    const isEdit = Boolean(existingId);
    const id = existingId || ('PJD-' + Date.now().toString(36).toUpperCase());

    const raw = {
      id,
      nama: document.getElementById('f_nama').value.trim(),
      nama_singkat: document.getElementById('f_nama_singkat').value.trim(),
      nip: document.getElementById('f_nip').value.trim(),
      pangkat: document.getElementById('f_pangkat').value.trim(),
      golongan: document.getElementById('f_golongan').value.trim(),
      jabatan: document.getElementById('f_jabatan').value.trim(),
      unit_kerja: document.getElementById('f_unit_kerja').value.trim(),
      no_st: document.getElementById('f_no_st').value.trim(),
      tanggal_st: document.getElementById('f_tanggal_st').value,
      kegiatan: document.getElementById('f_kegiatan').value.trim(),
      kecamatan: document.getElementById('f_kecamatan').value.trim(),
      wilayah: document.getElementById('f_wilayah').value.trim(),
      lokasi: document.getElementById('f_lokasi').value.trim(),
      tanggal_perjadin: document.getElementById('f_tanggal_perjadin').value,
      tanggal_dok: document.getElementById('f_tanggal_dok').value,
      uraian_biaya: document.getElementById('f_uraian_biaya').value.trim(),
      biaya: Number(document.getElementById('f_biaya').value) || 0,
      narasi_1: document.getElementById('f_narasi_1').value.trim(),
      narasi_2: document.getElementById('f_narasi_2').value.trim(),
      narasi_3: document.getElementById('f_narasi_3').value.trim()
    };

    // Simpan foto HANYA di cache browser (tidak dikirim ke Google Sheet)
    if (state.photos[1] || state.photos[2] || state.photos[3]) {
      state.photoCache[id] = {
        foto_1: state.photos[1] || '',
        foto_2: state.photos[2] || '',
        foto_3: state.photos[3] || ''
      };
    } else {
      delete state.photoCache[id];
    }

    const enrichedForSheet = enrichRecord(raw);
    const enrichedLocal = attachCachedPhotos(enrichedForSheet);

    if (isEdit) {
      state.records = state.records.map(r => r.id === id ? enrichedLocal : r);
    } else {
      state.records.unshift(enrichedLocal);
    }
    saveLocalState();

    if (state.settings.gas_url) {
      try {
        const res = await apiPost({ action: isEdit ? 'update' : 'create', data: enrichedForSheet });
        if (res && res.ok && res.data) {
          state.records = state.records.map(r => r.id === id ? attachCachedPhotos(enrichRecord(res.data)) : r);
          saveLocalState();
        }
        showToast('Data tersimpan ke Google Sheet (foto di cache browser) & siap disimpan ke laptop!');
      } catch (err) {
        showToast('Tersimpan lokal (gagal kirim ke Sheet: ' + err.message + ')');
      }
    } else {
      showToast('Tersimpan di browser & siap disimpan ke laptop!');
    }

    state.selectedPreviewId = id;
    renderAllUI();
    switchTab('tab-preview');
  });

  document.getElementById('pegawaiForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const existingId = document.getElementById('p_id').value;
    const peg = {
      id: existingId || ('PEG-' + Date.now().toString(36).toUpperCase()),
      nama: document.getElementById('p_nama').value.trim(),
      nama_singkat: document.getElementById('p_nama_singkat').value.trim(),
      nip: document.getElementById('p_nip').value.trim(),
      pangkat: document.getElementById('p_pangkat').value.trim(),
      golongan: document.getElementById('p_golongan').value.trim(),
      jabatan: document.getElementById('p_jabatan').value.trim(),
      unit_kerja: document.getElementById('p_unit_kerja').value.trim()
    };
    if (existingId) {
      state.pegawai = state.pegawai.map(p => p.id === existingId ? peg : p);
    } else {
      state.pegawai.push(peg);
    }
    saveLocalState();
    if (state.settings.gas_url) {
      try { await apiPost({ action: 'savePegawai', data: peg }); } catch (err) { console.warn(err); }
    }
    document.getElementById('pegawaiForm').reset();
    document.getElementById('p_id').value = '';
    document.getElementById('p_unit_kerja').value = 'BPS Kota Pangkal Pinang';
    renderAllUI();
    showToast('Data pegawai disimpan');
  });

  document.getElementById('btnResetPegawai').addEventListener('click', () => {
    document.getElementById('pegawaiForm').reset();
    document.getElementById('p_id').value = '';
  });

  document.getElementById('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    state.settings = {
      gas_url: document.getElementById('s_gas_url').value.trim(),
      ppk_nama: document.getElementById('s_ppk_nama').value.trim(),
      ppk_nip: document.getElementById('s_ppk_nip').value.trim(),
      bendahara_nama: document.getElementById('s_bendahara_nama').value.trim(),
      bendahara_nip: document.getElementById('s_bendahara_nip').value.trim()
    };
    saveLocalState();
    if (state.settings.gas_url) {
      try {
        await apiPost({ action: 'saveSettings', data: state.settings });
        await syncFromSheet(true);
        showToast('Pengaturan disimpan & terhubung ke Google Sheet');
      } catch (err) {
        showToast('Pengaturan disimpan lokal, gagal sinkron ke Sheet');
      }
    } else {
      updateConnBadge(false);
      showToast('Pengaturan disimpan (Mode Lokal)');
    }
    renderPreviewDocuments();
  });

  document.getElementById('btnTestConn').addEventListener('click', async () => {
    const url = document.getElementById('s_gas_url').value.trim();
    if (!url) return showToast('Masukkan URL Web App Apps Script terlebih dahulu');
    state.settings.gas_url = url;
    try {
      const res = await apiGet('ping');
      if (res && res.ok) {
        updateConnBadge(true);
        showToast('Koneksi berhasil: ' + res.message);
      } else {
        showToast('URL merespon tetapi format tidak sesuai');
      }
    } catch (err) {
      showToast('Gagal terhubung: ' + err.message);
    }
  });

  document.getElementById('btnSyncNow').addEventListener('click', () => syncFromSheet(false));
  document.getElementById('previewRecordSelect').addEventListener('change', (e) => {
    state.selectedPreviewId = e.target.value;
    renderPreviewDocuments();
  });

  document.querySelectorAll('.doc-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.doc-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeDocFilter = btn.dataset.doc;
      applyDocFilter();
    });
  });

  document.getElementById('btnPrintPdf').addEventListener('click', () => window.print());
  document.getElementById('btnDownloadDoc').addEventListener('click', downloadAsWord);
});
