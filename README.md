# 🍜 Bakso Jogja: Gerobak Mas
https://labs.google.com/pillowfort/g/214f7048-4dd5-4a73-89d1-51aa13e6cebb
Game memasak dan manajemen waktu 2D bergaya *pixel-art* yang berlatar di jalanan Malioboro, Yogyakarta. Layani berbagai pelanggan khas Jogja dari sore hingga tengah malam, racik semangkuk bakso sesuai pesanan, dan kembangkan gerobakmu!

## ✨ Fitur Utama
- **Nuansa Khas Yogyakarta:** Latar jalanan Malioboro (`malioboro_street.png`), gerobak bakso klasik, becak, dan lentera Jogja.
- **Pelanggan Beragam:** Layani mahasiswa, warga lokal berbatik, turis, hingga pengamen jalanan.
- **Audio & Atmosfer Retro:** Dilengkapi musik latar nuansa Jogja (`bgm_jogja.mp3`) dan efek suara lengkap (kuah mendidih, sendok sayur, mangkuk berdenting, hingga koin masuk).
- **Tipografi Pixel:** Menggunakan font **Silkscreen** (*Regular* & *Bold*).
- **Berbasis Web (TypeScript):** Sudah termasuk *bundled build* (`dist/bundle.js`) sehingga mudah dijalankan atau di-*deploy* langsung ke GitHub Pages.

## 🗂️ Struktur Proyek
```text
├── assets/
│   ├── audio/        # Musik latar & efek suara (SFX)
│   ├── backgrounds/  # Latar jalanan Malioboro
│   ├── fonts/        # Font Silkscreen (OFL License)
│   └── sprites/      # Aset gerobak, mangkuk bakso, becak, lentera, & karakter
├── dist/
│   └── bundle.js     # Hasil kompilasi JavaScript siap pakai
├── src/
│   ├── scenes/       # Logika scene utama (StreetScene.ts)
│   ├── audio.ts      # Pengaturan audio
│   ├── config.ts     # Konfigurasi game
│   ├── main.ts       # Entry point
│   ├── state.ts      # Manajemen state game
│   ├── storage.ts    # Penyimpanan data lokal
│   ├── types.ts      # Definisi tipe TypeScript
│   └── ui.ts         # Antarmuka pengguna (UI)
├── index.html
└── LICENSES.txt
