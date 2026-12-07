# Sistem Pengundian Mosi — Kamus Pena 2026

Aplikasi layar penuh untuk mengundi enam mosi debat Calon Ketua Hermestha secara acak otomatis dengan Crypto RNG. Dibuat untuk kebutuhan presentasi di proyektor (16:9) maupun laptop, tanpa scrollbar utama.

**Stack:** Vite + React + TypeScript + Tailwind CSS + lucide-react. Seluruh efek suara disintesis langsung dengan Web Audio API (tanpa file audio atau CDN).

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (default `http://localhost:5173`).

## Build & Deploy

```bash
npm run build     # tsc -b && vite build
npm run preview   # cek hasil build secara lokal
```

Repositori sudah dilengkapi `vercel.json`, sehingga dapat langsung diimpor ke Vercel. Pengaturan yang dipakai: framework Vite, build command `npm run build`, output `dist`.

## Alur Pengundian

1. Tekan **MULAI UNDIAN MOSI** atau tombol `Space`.
2. Sistem memilih pemenang lebih dulu memakai `window.crypto.getRandomValues()`, lalu menjalankan animasi spotlight selama ±3,56 detik dengan perlambatan bertahap.
3. Pemenang ditandai dengan pulse emas, diikuti overlay nomor kotak skala penuh, lalu kartu berputar 3D (`rotateY(180deg)`) menampilkan teks mosi.
4. Tekan **SELESAI DEBAT & LANJUT** atau `Enter` untuk mencatat hasil dan menghapus kotak tersebut dari papan.
5. Ronde berjalan otomatis 01–06. Saat hanya tersisa satu kotak, animasi panjang dilewati.
6. Setelah enam ronde, muncul panel rekap urutan pengundian dan tombol **MULAI ULANG DARI 6 KOTAK**.

## Kontrol

| Kontrol | Fungsi |
| --- | --- |
| `Space` | Mulai undian |
| `Enter` | Selesai debat & lanjut (saat teks mosi terbuka) |
| `Esc` | Tutup dialog |
| Ikon suara | Aktifkan / matikan efek suara |
| Edit Mosi | Ubah teks mosi; otomatis terkunci saat undian berjalan |
| Reset | Kembalikan papan ke enam kotak dengan konfirmasi |
| Fullscreen | Masuk / keluar layar penuh |

## Penyimpanan

Teks mosi, kotak tersisa, riwayat, dan preferensi suara disimpan di `localStorage` dengan kunci:

```
kamus-pena-2026:picker:v1
```

Muat ulang halaman saat undian berjalan akan kembali ke kondisi idle; riwayat ronde yang sudah selesai tetap dipertahankan.

## Aset

Logo resmi berada di `public/assets/`:

- `logo-undiksha.png`
- `logo-hermestha.png`
- `logo-diktisaintek.png`
- `logo-kamus-pena-umum.png`
- `logo-kamus-pena-2026.png`

> Catatan: berkas `logo-kamus-pena-2026.png` di repositori ini adalah **badge sintetis** yang dibuat dari logo Kamus Pena resmi + tipografi Bebas Neue, karena berkas resmi versi 2026 belum tersedia saat implementasi. Ganti dengan berkas resmi apabila panitia sudah memilikinya — rasio lebar bebas, tinggi tampilan header ±40 px. Komponen `EventBadge` juga memiliki fallback otomatis bila berkas tidak ditemukan.

## Struktur

```
src/
  components/   header, panggung, kartu mosi, overlay pemenang, modal, footer
  data/         enam teks mosi default
  hooks/        mesin undian, fullscreen, shortcut keyboard
  utils/        audio Web Audio API, Crypto RNG, format, cn
  App.tsx       komposisi layar dan modal
  index.css     tekstur parchment, ornamen, animasi
```
