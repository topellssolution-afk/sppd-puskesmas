# Sistem Informasi Surat Perintah Perjalanan Dinas (SPPD) Kabupaten Minahasa Tenggara

Proyek ini adalah sistem informasi berbasis web sederhana menggunakan **Google Apps Script** (GAS) untuk membuat dan mencetak SPPD. Sistem menggunakan antarmuka web modern dengan Bootstrap dan SweetAlert2, sementara datanya disimpan di Google Sheets.

## Fitur Utama
- **Penginputan SPPD**: Antarmuka mudah digunakan untuk membuat SPPD (data pegawai, tujuan, tanggal, hingga pengikut).
- **Persetujuan (Approval) SPPD**: Setiap SPPD yang baru diinput berstatus 'Menunggu Persetujuan' dan dapat disetujui (atau ditolak) sebelum dapat dicetak.
- **Penyimpanan**: Disimpan otomatis di Google Sheets bernama `Data_SPPD`.
- **Pencetakan**: Fitur cetak SPPD yang disetujui dengan layout menyerupai dokumen fisik resmi (dengan kop surat Kabupaten Minahasa Tenggara) yang siap di-print (Print to PDF).

## Cara Instalasi dan Deploy (Penggunaan)

1. **Buat Google Sheets Baru**:
   - Buka [Google Sheets](https://sheets.google.com).
   - Buat Spreadsheet baru, dan beri nama sesuai keinginan Anda (misalnya: "Database SPPD Minahasa Tenggara").

2. **Buka Editor Google Apps Script**:
   - Di menu Google Sheets, klik **Extensions > Apps Script** (Ekstensi > Apps Script).

3. **Salin Kode File**:
   - Hapus kode default yang ada di file `Code.gs`.
   - Salin isi dari file `sppd-minahasa-tenggara/Code.gs` dari proyek ini ke dalam `Code.gs` di editor.
   - Buat file HTML baru:
     - Klik tombol `+` (Tambah File) > **HTML**.
     - Beri nama `Index` (akan menjadi `Index.html`), lalu salin isi file `Index.html`.
     - Buat file `Form` (akan menjadi `Form.html`), lalu salin isi file `Form.html`.
     - Buat file `Print` (akan menjadi `Print.html`), lalu salin isi file `Print.html`.

4. **Deploy Menjadi Web App**:
   - Klik tombol **Deploy** di sudut kanan atas > **New deployment** (Deployment Baru).
   - Klik ikon roda gigi di sebelah "Select type" > centang **Web app**.
   - Isi "Description" (misal: "Sistem SPPD v1").
   - Pada "Execute as", pilih **Me** (Anda).
   - Pada "Who has access", pilih **Anyone** (Siapa saja) jika ingin semua orang (termasuk tanpa login Google) dapat menggunakan, atau **Anyone with Google Account** untuk lebih aman.
   - Klik **Deploy**.
   - *Catatan: Pertama kali, Anda akan diminta untuk mengizinkan otorisasi (Review permissions). Lanjutkan dengan memilih akun Google Anda, klik 'Advanced' (Lanjutan), lalu pilih 'Go to [Nama Script] (unsafe)'. Izinkan akses ke Spreadsheet.*

5. **Akses Sistem**:
   - Setelah deploy selesai, Anda akan mendapatkan sebuah URL Web App.
   - Salin URL tersebut dan buka di browser Anda. Sistem Informasi SPPD sudah siap digunakan!

## Struktur File
- `Code.gs` : Backend logika aplikasi (CRUD Google Sheets & penanganan URL endpoint).
- `Index.html` : Antarmuka halaman utama (Daftar SPPD).
- `Form.html` : Modal formulir pendaftaran SPPD baru.
- `Print.html` : Template halaman khusus cetak (Printer-friendly layout).

## Modifikasi
- **Kop Surat**: Anda dapat menyesuaikan teks "SATUAN KERJA PERANGKAT DAERAH (SKPD) ..." di file `Print.html`.
- **Kolom Tambahan**: Jika ingin menambah isian (seperti Mata Anggaran spesifik), Anda dapat menambahkannya di form (`Form.html`) dan menyimpannya di backend (`Code.gs`).
