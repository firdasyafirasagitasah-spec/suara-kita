# SuaraKita — Website Layanan Kritik dan Saran

**Project UAS Pemrograman Web 1**  
**Tema nomor 15: Website Layanan Kritik dan Saran**


## Identitas Mahasiswa
- Nama: Firda Syafira Sagitasah
- NIM: 241091700299
- Nomor absensi: 15
- Mata kuliah: Pemrograman Web 1
- Tema: Website Layanan Kritik dan Saran

## Deskripsi
SuaraKita adalah website simulasi yang memungkinkan pengunjung mengirimkan kritik, saran, dan penilaian layanan. Data masukan ditampilkan pada halaman dan dapat dihapus. Data pengguna disimpan pada `localStorage` browser.

## Fitur
- Halaman utama, informasi, navigasi, dan footer.
- Formulir nama, email, kategori, rating, dan pesan.
- Validasi kolom wajib, format email, panjang nama, dan pesan.
- Notifikasi keberhasilan dan kesalahan.
- Menampilkan serta menghapus data masukan.
- Penyimpanan simulasi menggunakan array dan `localStorage`.
- Pengambilan data contoh dari file JSON menggunakan AJAX jQuery.
- Efek jQuery dan navigasi responsif.
- Tampilan responsif untuk komputer dan smartphone.

## Teknologi
HTML5, CSS3, JavaScript, DOM, Event Handling, jQuery 3.7.1, AJAX, JSON, dan localStorage.

## Struktur Folder
```text
suara-kita/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   └── contoh-masukan.json
└── images/
```

## Cara Menjalankan
1. Unduh atau clone repository.
2. Buka folder project di Visual Studio Code.
3. Pasang ekstensi **Live Server** jika belum tersedia.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Gunakan formulir untuk menambahkan masukan.
6. Klik **Muat contoh data JSON** untuk menguji fitur AJAX.

**Catatan:** AJAX membaca file JSON lokal. Karena itu jalankan melalui Live Server atau web server lokal, bukan dengan membuka `index.html` langsung menggunakan `file://`.

## Publikasi Website
Tautan website: [Tambahkan URL GitHub Pages setelah dipublikasikan]


## Screenshot

### Halaman Beranda
![Halaman Beranda](images/screenshot-beranda.jpg)

### Halaman Tentang
![Halaman Tentang](images/screenshot-tentang.jpg)

### Formulir Kritik dan Saran
![Formulir](images/screenshot-formulir.jpg)

### Daftar Masukan
![Daftar Masukan](images/screenshot-daftar-masukan.jpg)


## Video Tutorial
Tautan video: [https://drive.google.com/file/d/1cldBRD-VKKRWMW0Pow_1tVoU9huUCqzE/view?usp=sharing]

## Catatan Pengembangan
Project ini merupakan simulasi front-end. Data yang dikirim tidak masuk ke server atau database; data tersimpan pada browser yang digunakan. Fitur penghapusan menghapus data dari tampilan dan localStorage browser tersebut.
