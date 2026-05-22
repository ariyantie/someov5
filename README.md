# SomeoBG (Base WA + Telegram)

Repository ini berisi source hasil ekstrak dari `someoneV5.0.0.zip`.

## Struktur Proyek

```text
.
├── .env
├── .env.example
├── .gitignore
├── BACA_INI_LEE.txt
├── config.js
├── index.js
├── message.js
├── package.json
├── platforms.telegram.js
└── system
    ├── access.js
    ├── function.js
    ├── menu.jpg
    └── serialize.js
```

## Alur Sistem

1. `index.js` menjadi entry point utama untuk menjalankan bot.
2. `config.js` memuat konfigurasi global (owner, prefix, nama bot, nomor pairing, token telegram).
3. `system/serialize.js` menormalisasi dan memproses message/event masuk.
4. `message.js` menangani command/fitur berdasarkan pesan yang diterima.
5. `platforms.telegram.js` menangani integrasi Telegram (jika token diisi).
6. `system/function.js` menyediakan helper utility umum.
7. `system/access.js` menangani logika akses (owner/premium/dll).

## Cara Kerja Singkat

- Bot membaca konfigurasi dari `config.js`.
- Saat dijalankan, bot menerima event pesan.
- Event diproses dan diserialisasi.
- Handler command dipanggil dari modul pesan/platform.
- Bot mengirim respons balik ke platform terkait.

## Fitur Utama

- Bot WhatsApp berbasis Baileys.
- Integrasi Telegram (opsional) lewat `platforms.telegram.js`.
- Sistem akses user (owner/premium/admin) di `system/access.js`.
- Konfigurasi global terpusat di `config.js`.
- Handler command terpusat di `message.js`.

## Instalasi

### Prasyarat

- Node.js (disarankan versi LTS terbaru)
- npm

### Langkah

1. Masuk ke folder project:
   ```bash
   cd /home/runner/work/SomeoBG/SomeoBG
   ```
2. Install dependency:
   ```bash
   npm install
   ```
3. Salin dan edit `.env` dari `.env.example`:
   - `GITHUB_TOKEN`
   - `TELEGRAM_BOT_TOKEN` (opsional, jika ingin Telegram aktif)
   - `BOT_OWNER` / `BOT_PAIRING_NUMBER`

## Penggunaan

### Menjalankan bot

```bash
npm start
```

### Cek syntax file utama

```bash
npm run check
```

## CMD / Perintah

### CMD terminal (jalankan dari folder project)

- Install dependency: `npm install`
- Jalankan bot: `npm start`
- Cek syntax: `npm run check`

### Prefix perintah bot

- Prefix utama: `.`
- WhatsApp: pakai format `.namacmd`
- Telegram: command menggunakan handler yang sama (aktif jika `global.telegramBotToken` diisi di `config.js`)

### Daftar perintah bot (update terbaru)

- `.menu` (menampilkan menu command)
- `.blankxch`
- `.cekidch` (cek id saluran/channel)
- `.blankxgc`
- `.uisysxgc`
- `.invisxgc` (recommended)
- `.listgc` (cek link/id grup)
- `.invisxpv` (recommended)
- `.blankxpv`
- `.uisysxpv`
- `.iosxcom`
- `.iosxhard`
- `.status`

### Pembagian perintah berdasarkan peran

| Perintah | Owner | Admin Grup | User |
| --- | --- | --- | --- |
| `.menu` | ✅ | ✅ | ✅ |
| `.blankxch` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.cekidch` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.blankxgc` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.uisysxgc` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.invisxgc` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.listgc` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.invisxpv` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.blankxpv` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.uisysxpv` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.iosxcom` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.iosxhard` | ✅ (premium) | ✅ (premium) | ✅ (premium) |
| `.status` | ✅ (premium) | ✅ (premium) | ✅ (premium) |

Catatan akses:
- Tabel di atas menunjukkan akses command per peran, tetapi tampilan menu bot tidak dipisah per peran.
- Berdasarkan teks menu bot, seluruh perintah fitur (selain `.menu`) ditujukan untuk user premium.
- Label `(recommended)` mengikuti label asli yang ditampilkan oleh menu bot.
- Lokasi handler command: `message.js`
- Lokasi validasi akses (owner/premium/admin): `system/access.js`

## Konfigurasi Penting

Semua **token dan rahasia** disimpan di file `.env` (tidak di-commit ke GitHub).

1. Salin `.env.example` menjadi `.env`
2. Isi variabel berikut di `.env`:
   - `GITHUB_TOKEN` — token GitHub (PAT) untuk database bot
   - `TELEGRAM_BOT_TOKEN` — token dari @BotFather (opsional)
   - `BOT_OWNER` — ID Telegram / nomor WA owner
   - `BOT_PAIRING_NUMBER` — nomor pairing WhatsApp (bisa sama dengan owner)

`config.js` hanya membaca nilai dari `.env`. Jangan menulis token langsung di `config.js`, `access.js`, atau file lain yang di-push ke GitHub.

Variabel lain:
- Prefix command: `global.prefix` (default: `.`)
- Nama bot: `BOT_NAME` / `global.botName`
- Nama owner: `OWNER_NAME` / `global.namaOwner`

## Cara Agar Jadi Owner Bot

1. Buka file `.env`
2. Isi `BOT_OWNER` (contoh ID Telegram: `7239983872` atau nomor WA: `628XXXXXXXXXX`)
3. Isi `OWNER_NAME` jika perlu
4. Simpan file, lalu restart bot (`npm start`)

Catatan:
- Gunakan nomor aktif WhatsApp.
- Format nomor owner wajib tanpa tanda `+`.
- Contoh salah: `+628XXXXXXXXXX`
- Contoh benar: `628XXXXXXXXXX`

## Troubleshooting

- Jika muncul `connection closed`, hapus folder session lalu jalankan ulang bot.
- Jika Telegram tidak dipakai, token Telegram bisa dibiarkan kosong.
