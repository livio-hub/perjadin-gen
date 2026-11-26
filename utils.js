// Utilitas format tanggal Indonesia, terbilang, rupiah, dan kompresi foto

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_ID = [
  'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'
];

function formatTanggalIndo(isoStr) {
  if (!isoStr) return '';
  const parts = String(isoStr).split('T')[0].split('-');
  if (parts.length !== 3) return isoStr;
  const y = parts[0];
  const m = parseInt(parts[1], 10) - 1;
  const d = parts[2].padStart(2, '0');
  if (m < 0 || m > 11) return isoStr;
  return `${d} ${BULAN_ID[m]} ${y}`;
}

function namaHariIndo(isoStr) {
  if (!isoStr) return '';
  const parts = String(isoStr).split('T')[0].split('-');
  if (parts.length !== 3) return '';
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(dt.getTime())) return '';
  return HARI_ID[dt.getDay()];
}

function formatRupiah(angka) {
  const num = Number(angka) || 0;
  return num.toLocaleString('id-ID');
}

function terbilangDasar(n) {
  const satuan = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  n = Math.floor(n);
  if (n < 12) return satuan[n];
  if (n < 20) return terbilangDasar(n - 10) + ' belas';
  if (n < 100) return terbilangDasar(Math.floor(n / 10)) + ' puluh' + (n % 10 ? ' ' + terbilangDasar(n % 10) : '');
  if (n < 200) return 'seratus' + (n % 100 ? ' ' + terbilangDasar(n % 100) : '');
  if (n < 1000) return terbilangDasar(Math.floor(n / 100)) + ' ratus' + (n % 100 ? ' ' + terbilangDasar(n % 100) : '');
  if (n < 2000) return 'seribu' + (n % 1000 ? ' ' + terbilangDasar(n % 1000) : '');
  if (n < 1000000) return terbilangDasar(Math.floor(n / 1000)) + ' ribu' + (n % 1000 ? ' ' + terbilangDasar(n % 1000) : '');
  if (n < 1000000000) return terbilangDasar(Math.floor(n / 1000000)) + ' juta' + (n % 1000000 ? ' ' + terbilangDasar(n % 1000000) : '');
  if (n < 1000000000000) return terbilangDasar(Math.floor(n / 1000000000)) + ' miliar' + (n % 1000000000 ? ' ' + terbilangDasar(n % 1000000000) : '');
  return String(n);
}

function terbilangRupiah(angka) {
  const n = Math.floor(Number(angka) || 0);
  if (n === 0) return 'Nol rupiah';
  const teks = terbilangDasar(n).replace(/\s+/g, ' ').trim();
  return teks.charAt(0).toUpperCase() + teks.slice(1) + ' rupiah';
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function compressImageFile(file, maxWidth = 850, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getBpsLogoSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 175" aria-label="Logo BPS">
    <path d="M 52 72 C 18 96, 8 128, 30 145 C 52 162, 118 158, 174 128 C 120 150, 58 150, 38 134 C 22 120, 30 94, 58 74 Z" fill="#0093dd"/>
    <path d="M 64 56 C 118 26, 178 24, 198 44 C 216 62, 204 96, 166 122 C 194 96, 202 66, 186 50 C 168 34, 114 36, 64 56 Z" fill="#eb891b"/>
    <path d="M 60 22 L 84 22 C 88 22, 90 25, 89 29 L 81 62 L 106 62 C 110 62, 112 65, 111 69 L 101 108 C 100 112, 96 114, 92 114 L 58 114 C 66 110, 71 104, 73 96 L 78 72 L 53 72 C 49 72, 47 69, 48 65 L 57 27 C 58 24, 59 22, 60 22 Z" fill="#0093dd"/>
    <path d="M 122 22 L 154 22 C 146 26, 142 32, 140 40 L 135 62 L 164 62 C 168 62, 170 65, 169 69 L 159 108 C 158 112, 155 114, 151 114 L 136 114 C 132 114, 130 111, 131 107 L 139 72 L 114 72 C 110 72, 108 69, 109 65 L 118 27 C 119 24, 120 22, 122 22 Z" fill="#eb891b"/>
    <path d="M 111 76 L 134 76 C 138 76, 140 79, 139 83 L 131 114 C 130 118, 127 120, 123 120 L 98 120 L 90 156 C 89 160, 86 162, 82 162 L 64 162 C 60 162, 58 159, 59 155 L 68 116 C 69 112, 72 110, 76 110 L 101 110 L 108 81 C 109 78, 110 76, 111 76 Z" fill="#67b32e"/>
  </svg>`;
}
