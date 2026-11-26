# Sistem Otomatisasi Dokumen Perjadin (Stand-Alone) — BPS Kota Pangkal Pinang

Aplikasi berbasis web statis (HTML/CSS/JS) dengan database **Google Sheets (Google Apps Script)** untuk otomatisasi pembuatan 3 dokumen perjalanan dinas:
1. **Daftar Pengeluaran Riil (DPR) & Kuitansi** (2 halaman A4)
2. **Laporan Hasil Perjalanan Dinas & Dokumentasi Foto** (2 halaman A4)
3. **Surat Pernyataan Tidak Menggunakan Kendaraan Dinas** (1 halaman A4)

## Fitur Utama
- **Stand-Alone & Siap GitHub Pages**: Tidak memerlukan server khusus, cukup di-host di GitHub Pages atau dibuka langsung di browser.
- **Database Google Sheet + Apps Script**: Menyimpan data perjadin, master pegawai, dan pengaturan pejabat (PPK & Bendahara).
- **Foto di Cache Browser**: Foto dokumentasi disimpan khusus di cache browser (`LocalStorage`) untuk ditempel di Halaman 2 Laporan Perjadin tanpa membebani Google Sheet/Drive.
- **Mode Lokal Otomatis**: Tetap bisa digunakan dan dicoba sebelum URL Apps Script dihubungkan (tersimpan di `LocalStorage` browser).
- **Otomatisasi Format**: Konversi tanggal ke format Indonesia, nama hari otomatis, format Rupiah, dan terbilang otomatis.
- **Simpan ke Laptop**: Simpan sebagai PDF ukuran A4 (`Simpan PDF / Cetak`) atau unduh langsung sebagai file Word (`.doc`).

## Cara Setup Google Sheets & Apps Script
1. Buat **Google Spreadsheet** baru.
2. Buka **Extensions → Apps Script**.
3. Salin seluruh isi file `apps-script/Code.gs` ke editor Apps Script, lalu simpan.
4. Pilih fungsi `setupDatabase` di toolbar dan klik **Run** (sekali saja) untuk membuat sheet `Data`, `Master_Pegawai`, dan `Pengaturan` secara otomatis.
5. Klik **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
6. Salin URL Web App yang dihasilkan, buka tab **Pengaturan & Google Sheet** di aplikasi web, tempel URL tersebut, lalu klik **Simpan Pengaturan**.
