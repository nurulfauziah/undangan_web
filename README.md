# 🎉 Website Undangan Pernikahan

Website undangan pernikahan sederhana, modern, dan elegan dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework). Project ini siap untuk di-upload ke GitHub dan di-deploy via GitHub Pages.

![Undangan Pernikahan](https://img.shields.io/badge/Status-Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Fitur

- ✨ **Hero Section** - Tampilan awal yang menarik dengan tombol "Buka Undangan"
- ⏱️ **Countdown Timer** - Hitung mundur real-time menuju hari pernikahan
- 👫 **Section Mempelai** - Profil mempelai dengan foto dan informasi orang tua
- 📅 **Detail Acara** - Informasi Akad Nikah dan Resepsi dengan tanggal & waktu
- 📍 **Google Maps** - Embed peta lokasi acara
- 📸 **Galeri Foto** - Grid 6 foto dengan efek hover
- 💬 **Ucapan & Doa** - Form untuk tamu mengirim ucapan (disimpan di LocalStorage)
- 📱 **Share WhatsApp** - Tombol untuk membagikan undangan via WhatsApp
- 🎵 **Background Music** - Musik latar dengan tombol kontrol on/off
- 📱 **Responsive Design** - Tampilan optimal di mobile, tablet, dan desktop
- 🎨 **Desain Modern** - Warna pastel/netral, tipografi elegan
- ⚡ **Loading Cepat** - Tanpa framework/library eksternal yang berat

## 🎨 Kriteria Desain

- **Gaya**: Simple, clean, dan elegan
- **Warna**: Amber dan Rose (pastel/earth tones)
- **Tipografi**: Playfair Display (judul) dan Lato (body)
- **Animasi**: Fade-in dan smooth scroll
- **Approach**: Mobile-first responsive design

## 📂 Struktur Folder

```
Proyek/
├── index.html          # File HTML utama
├── style.css           # File CSS terpisah
├── script.js           # File JavaScript terpisah
├── README.md           # Dokumentasi project
└── assets/             # Folder aset
    ├── images/         # Gambar-gambar (opsional, menggunakan placeholder)
    ├── audio/          # File audio background music
    └── icons/          # Ikon (opsional, menggunakan SVG inline)
```

## 🚀 Cara Menjalankan Project

### 1. Clone atau Download Project

```bash
# Jika menggunakan Git
git clone <repository-url>
cd Proyek
```

### 2. Jalankan dengan Local Server

Karena browser membatasi beberapa fitur (seperti LocalStorage dan audio) saat membuka file langsung, disarankan menggunakan local server:

#### Menggunakan Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Menggunakan Node.js:
```bash
# Jika sudah install http-server
npx http-server -p 8000
```

#### Menggunakan PHP:
```bash
php -S localhost:8000
```

### 3. Buka di Browser

Buka browser dan akses:
```
http://localhost:8000
```

## 📦 Cara Deploy ke GitHub Pages

### 1. Push ke GitHub Repository

```bash
# Initialize git (jika belum)
git init

# Add semua file
git add .

# Commit
git commit -m "Initial commit: Wedding invitation website"

# Add remote
git remote add origin <repository-url>

# Push ke main branch
git push -u origin main
```

### 2. Aktifkan GitHub Pages

1. Buka repository di GitHub
2. Masuk ke **Settings** > **Pages**
3. Pada **Source**, pilih **Deploy from a branch**
4. Pilih branch: **main** (atau **master**)
5. Pilih folder: **/(root)**
6. Klik **Save**

### 3. Tunggu Deploy

GitHub akan otomatis mendeploy website. Tunggu beberapa menit, lalu akses:
```
https://<username>.github.io/<repository-name>
```

Contoh:
```
https://john-doe.github.io/wedding-invitation
```

## ⚙️ Konfigurasi

### Ubah Tanggal Acara

Buka file `script.js` dan ubah nilai `CONFIG.eventDate`:

```javascript
const CONFIG = {
    eventDate: new Date('2025-01-25T08:00:00'), // Format: YYYY-MM-DDTHH:MM:SS
    // ...
};
```

### Ubah Nama Mempelai

Buka file `script.js` dan ubah:

```javascript
const CONFIG = {
    // ...
    groomName: 'Putra',        // Ganti dengan nama mempelai pria
    brideName: 'Putri',        // Ganti dengan nama mempelai wanita
    // ...
};
```

### Ubah Informasi Orang Tua

Edit di `index.html` pada section `couple`:

```html
<div class="couple-card">
    <!-- ... -->
    <p class="couple-info">Putra dari Bapak [Ayah] & Ibu [Ibu]</p>
</div>
```

### Ubah Lokasi Google Maps

1. Buka Google Maps
2. Cari lokasi acara
3. Klik menu **Share** > **Embed a map**
4. Copy HTML embed dan paste di `index.html` pada section `location`

### Ubah Background Music

1. Siapkan file audio (MP3 format)
2. Letakkan di folder `assets/audio/`
3. Ubah nama file atau pastikan bernama `background-music.mp3`
4. Jika nama file berbeda, update di `index.html`:

```html
<audio id="bgMusic" loop>
    <source src="assets/audio/nama-file-anda.mp3" type="audio/mpeg">
</audio>
```

### Ganti Foto

Untuk menggunakan foto sendiri:

1. Siapkan foto-foto:
   - `hero-bg.jpg` (1920x1080px) - Background hero (opsional)
   - `couple-1.jpg` (400x500px) - Foto mempelai pria
   - `couple-2.jpg` (400x500px) - Foto mempelai wanita
   - `gallery-1.jpg` sampai `gallery-6.jpg` (600x400px) - Foto galeri

2. Letakkan di folder `assets/images/`

3. Update path di `index.html`:

```html
<!-- Example untuk couple -->
<img src="assets/images/couple-1.jpg" alt="Nama Mempelai">

<!-- Example untuk gallery -->
<img src="assets/images/gallery-1.jpg" alt="Gallery 1">
```

## 💾 Tentang Ucapan & Doa

Fitur ucapan & doa menggunakan **LocalStorage** browser. Ini berarti:

✅ **Kelebihan:**
- Tidak memerlukan backend/database
- Cepat dan mudah
- Data tersimpan di browser pengunjung

⚠️ **Keterbatasan:**
- Ucapan hanya terlihat di browser tempat dikirim
- Tidak sinkron antar perangkat
- Jika cache browser dihapus, ucapan hilang

**Untuk menyimpan ucapan secara permanen:**
Perlu integrasi dengan backend API atau database (Firebase, Supabase, dll)

## 📱 Responsive Design

Website ini dirancang dengan pendekatan **Mobile-first**:

| Breakpoint | Ukuran | Layout |
|------------|--------|--------|
| Mobile | < 480px | Single column |
| Mobile Large | 480px - 767px | Single column |
| Tablet | 768px - 1023px | Optimized grid |
| Desktop | ≥ 1024px | Full layout |

## 🔧 Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling dengan Flexbox & Grid
- **JavaScript (ES6+)** - Interaktivitas
- **LocalStorage API** - Penyimpanan ucapan
- **Intersection Observer API** - Animasi scroll
- **Google Fonts** - Typography
- **Google Maps** - Peta lokasi

Tidak menggunakan framework atau library eksternal (React, Vue, Bootstrap, dll) agar tetap ringan dan cepat.

## 🌐 Browser Support

Website ini mendukung browser modern:

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🐛 Troubleshooting

### Audio tidak berputar otomatis
Browser modern memblokir autoplay audio. Pengguna harus berinteraksi dulu (klik tombol "Buka Undangan").

### LocalStorage tidak berfungsi
Pastikan tidak dalam mode private/incognito dan mengizinkan cookies.

### Google Maps tidak muncul
Cek koneksi internet dan pastikan embed URL valid.

### Tampilan tidak responsive
Pastikan viewport meta tag ada di HTML dan tidak ada CSS yang override.

## 📝 Lisensi

MIT License - Anda bebas menggunakan, memodifikasi, dan mendistribusikan project ini.

## 👥 Kredit

Created with ❤️ untuk pernikahan yang bahagia.

---

**Tanggal Pembuatan:** Januari 2025
**Versi:** 1.0.0

---

## 📞 Bantuan

Jika mengalami masalah atau memiliki pertanyaan:

1. Cek bagian **Troubleshooting** di atas
2. Pastikan semua file berada di folder yang benar
3. Pastikan path ke assets sesuai
4. Buka browser developer tools (F12) untuk cek error

Selamat merayakan momen bahagia! 🎊💒
