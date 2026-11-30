# Minecraft Dance Studio

Animasi dance karakter Minecraft 3D yang berjalan **murni di browser** (canvas 2D, tanpa library, tanpa build). Skin bisa diganti kapan saja, latar berupa dunia bergaya Minecraft dari seed, kamera bisa diatur (preset, manual, keyframe), dan hasilnya bisa direkam jadi video langsung dari browser HP.

Dibuat supaya gampang dijalankan di **Termux (Android)**, tapi jalan juga di PC.

## Fitur

- **3 pilihan dance**: Dance 1, Dance 2, dan Gabungan 1+2 (nyambung dengan transisi halus).
- **Skin bebas diganti**: PNG 64x64, skin lama 64x32, skin HD, model Steve (lengan 4px) atau Alex (lengan 3px).
- **Latar dunia dari seed**: terrain blok, pohon, laut, gurun, salju, langit, awan. Atau panggung neon.
- **Kamera**: preset (default, rotasi 360°, zoom in/out, eagle dari atas, ikuti kepala / tangan / kaki, sinematik), mode manual, dan editor keyframe.
- **Follow sendi**: kamera bisa mengikuti kepala, badan, tangan kanan, tangan kiri, kedua tangan, atau kaki.
- **Rekam video** (MP4 atau WebM) dari halaman, tanpa aplikasi tambahan.

## Isi repo

```
.
├── index.html          # halaman web (UI + perekam)
├── minecraft_dance.js  # mesin render + koreografi (dipakai index.html)
├── skins/              # (opsional) taruh skin PNG kamu di sini
└── README.md
```

> `index.html` memuat `minecraft_dance.js` lewat `fetch`, jadi **harus dibuka lewat server lokal** (lihat setup di bawah). Membuka file langsung (`file://`) tidak akan jalan.

## Setup cepat di Termux

### 1. Pasang kebutuhan (sekali saja)

```bash
pkg update -y
pkg install -y python git
termux-setup-storage        # izinkan akses penyimpanan (agar bisa ambil skin dari Download)
```

### 2. Ambil proyek

```bash
git clone https://github.com/USERNAME/NAMA-REPO.git
cd NAMA-REPO
```

Ganti `USERNAME/NAMA-REPO` dengan alamat repo kamu. Tanpa git, cukup download ZIP dari GitHub, ekstrak, lalu `cd` ke foldernya.

### 3. Jalankan server

```bash
python -m http.server 8080
```

### 4. Buka di browser HP

Buka Chrome, lalu masuk ke:

```
http://localhost:8080
```

Biarkan Termux tetap berjalan di latar. Untuk berhenti, tekan `Ctrl + C` di Termux.

## Setup di PC (opsional)

```bash
git clone https://github.com/USERNAME/NAMA-REPO.git
cd NAMA-REPO
python3 -m http.server 8080      # atau: npx serve
```

Buka `http://localhost:8080`.

## Cara pakai halaman

| Bagian | Fungsi |
| --- | --- |
| **▶ / ⏸ dan slider waktu** | Putar, jeda, dan geser waktu animasi. |
| **Dance** | Pilih Dance 1, Dance 2, atau Gabungan 1+2 (blend). |
| **Kamera** | Pilih mode Preset, Manual, atau Keyframe (lihat bagian kamera). |
| **Latar belakang** | Pilih Dunia seed atau Panggung neon, isi seed, tombol 🎲 untuk acak. |
| **Skin & pemain** | Ganti skin, centang model Alex, putar pemain. |
| **Rekam video** | Pilih resolusi lalu tekan **Rekam 1 loop**. Video bisa diunduh setelah selesai. |

Pengaturan terakhir tersimpan otomatis di browser (localStorage).

## Ganti skin

Ada empat cara. Mulai dari yang paling simpel.

### Cara 1 (paling simpel): pilih file dari HP

1. Buka panel **Skin & pemain**.
2. Tekan **Choose file / Pilih file**, pilih PNG skin dari galeri atau folder Download.
3. Selesai. Skin langsung dipakai.

Tidak perlu menyalin apa pun ke Termux.

### Cara 2: lewat URL (`?skin=`)

Salin skin ke folder proyek di Termux:

```bash
cd NAMA-REPO
cp ~/storage/downloads/skinku.png .
```

Lalu buka:

```
http://localhost:8080/?skin=skinku.png
```

Kalau skin ada di subfolder:

```
http://localhost:8080/?skin=skins/skinku.png
```

Bisa digabung dengan seed:

```
http://localhost:8080/?skin=skinku.png&seed=12345
```

Atau tempel nama file / URL di kolom **atau URL** pada panel Skin lalu tekan **Pakai**.

> Skin dari internet (`https://...`) hanya bisa dipakai kalau server gambarnya mengizinkan CORS. Kalau skin tidak muncul (karakter jadi skin cadangan polos), unduh dulu filenya lalu pakai Cara 1 atau 2.

### Cara 3: ganti skin bawaan lewat kode (satu perintah)

Skin bawaan ada di baris `const SKIN = '...'` pada `minecraft_dance.js`. Ganti dengan nama file skin:

```bash
cd NAMA-REPO
cp ~/storage/downloads/skinku.png .
sed -i "s|^const SKIN = .*|const SKIN = 'skinku.png';|" minecraft_dance.js
```

Refresh halaman (kalau masih tampil skin lama, muat ulang tanpa cache). Skin bawaan hanya dipakai kalau kamu belum memilih skin lewat halaman (Cara 1 atau 2).

Isi `SKIN` bisa berupa nama file, URL, atau data-URI base64:

```js
const SKIN = 'skinku.png';
// const SKIN = 'skins/skinku.png';
// const SKIN = 'data:image/png;base64,iVBORw0KGgo...';
```

### Cara 4: lewat `props` (kalau kamu pakai kodenya di renderer sendiri)

```js
fn(ctx, W, H, t, { skin: 'skinku.png', slim: false });
```

### Skin model Alex (lengan 3px)

Kalau lengan karakter terlihat aneh (ada garis tipis atau bergeser), kemungkinan skin-nya model **Alex**.

- Di halaman: centang **Alex (lengan 3px)** pada panel Skin & pemain.
- Lewat kode (untuk pemakaian tanpa halaman): `sed -i "s/^const SLIM_DEFAULT = .*/const SLIM_DEFAULT = true;/" minecraft_dance.js`

Catatan: di `index.html`, pilihan kotak **Alex** selalu dikirim ke kode, jadi pengaturan `SLIM_DEFAULT` hanya berlaku saat kode dipakai tanpa halaman ini.

### Tips format skin

- Pakai **PNG 64x64 asli** dengan latar transparan (misalnya dari NameMC atau Skindex).
- Skin JPG tetap bisa, tapi transparansinya hilang. Kode menganggap warna hampir hitam di lapisan luar (topi, jaket) sebagai transparan, jadi hasilnya kurang rapi.
- Gambar yang sudah di-upscale atau buram sebaiknya dipulihkan dulu ke 64x64 asli.

## Kamera

Tiga mode di panel **Kamera**.

**Preset**: default (goyang pelan), rotasi 360° mengelilingi pemain, zoom in/out, eagle (dari atas), ikuti kepala, ikuti kedua tangan, ikuti kaki, dan sinematik (gabungan beberapa keyframe).

**Manual**: atur langsung dengan slider.

| Slider | Arti |
| --- | --- |
| Rotasi (yaw) | Putar kamera mengelilingi pemain, dalam derajat. |
| Tinggi (pitch) | Sudut pandang. 10 = hampir sejajar, 60+ = dari atas (eagle). |
| Zoom | Perbesar atau perkecil. |
| Ikuti | Kamera mengikuti: kepala, badan, tangan kanan, tangan kiri, kedua tangan, kaki, atau tidak. |
| Kekuatan ikut | 0 = diam di pusat pemain, 1 = penuh mengikuti sendi. |
| Geser tinggi | Menggeser titik bidik naik atau turun. |

**Keyframe**: buat gerakan kamera sendiri.

1. Pilih mode **Manual**, atur slider sesuai bidikan yang diinginkan.
2. Geser slider waktu ke detik yang diinginkan.
3. Tekan **Simpan keyframe di waktu sekarang**.
4. Ulangi di detik lain dengan pengaturan lain.
5. Pindah ke mode **Keyframe** lalu putar. Kamera bergerak mulus di antara keyframe, dan di akhir loop kembali ke keyframe pertama.

Tombol di tiap baris keyframe: `⏵` lompat ke waktunya, `✎` muat nilainya ke slider untuk diedit, `✕` hapus. Tombol **Muat dari preset** mengubah preset terpilih menjadi keyframe yang bisa diedit.

Keyframe bisa disalin lewat kotak JSON (**Tampilkan JSON** dan **Terapkan JSON**). Contoh format:

```json
[
  { "t": 0,  "yaw": 0,   "pitch": 10, "zoom": 1,   "follow": "none", "fs": 1, "ox": 0, "oy": 0 },
  { "t": 3,  "yaw": 90,  "pitch": 10, "zoom": 2.4, "follow": "head", "fs": 1, "ox": 0, "oy": 0 },
  { "t": 8,  "yaw": 360, "pitch": 60, "zoom": 0.9, "follow": "none", "fs": 1, "ox": 0, "oy": 0 }
]
```

`follow` bisa: `none`, `head`, `torso`, `hands`, `hand_r`, `hand_l`, `feet`. `t` dalam detik, mengikuti durasi dance yang dipilih.

## Dunia seed

- Isi seed dengan angka atau teks. Seed yang sama selalu menghasilkan dunia yang sama.
- Dunia berupa terrain blok bergaya Minecraft (dataran, hutan, gurun, pegunungan, salju, laut) dengan pemain berdiri di titik spawn.
- **Penting:** ini bukan generator Minecraft asli. Dunia **tidak identik** dengan dunia di game untuk seed yang sama.

## Rekam video

1. Pilih resolusi. Untuk HP, mulai dari **360x640** (cepat), naikkan kalau lancar.
2. Tekan **Rekam 1 loop**. Biarkan tab terbuka dan layar menyala sampai selesai.
3. Tekan **Unduh** pada hasil video.

Perekaman berjalan real-time. Kalau HP tidak sanggup merender cukup cepat, video bisa patah-patah. Turunkan resolusi atau pakai latar Panggung neon (lebih ringan dari Dunia seed).

Kalau hasilnya `.webm` dan kamu butuh MP4:

```bash
pkg install -y ffmpeg
ffmpeg -i ~/storage/downloads/dance.webm dance.mp4
```

## Pakai kodenya di renderer sendiri

`minecraft_dance.js` bisa dipakai sebagai fungsi `(ctx, W, H, t, props)`. `t` dalam detik. Semua properti `props` opsional.

```js
const fn = new Function('ctx', 'W', 'H', 't', 'props', kodeJs);
fn(ctx, canvas.width, canvas.height, detik, {
  skin: 'skinku.png',      // URL / data-URI
  slim: false,             // true = skin Alex
  dance: 'combo',          // 'dance1' | 'dance2' | 'combo'
  bg: 'world',             // 'world' | 'stage'
  seed: 'minecraft',       // angka atau teks
  spin: 0,                 // putar pemain (derajat)
  autospin: false,         // putar otomatis 1x per loop
  cam: {
    mode: 'preset',        // 'preset' | 'manual' | 'keys'
    preset: 'orbit',       // default, orbit, zoom, eagle, head, hands, feet, cinema
    manual: { yaw: 0, pitch: 10, zoom: 1, follow: 'none', fs: 1, ox: 0, oy: 0, oz: 0 },
    keys: []               // daftar keyframe (format di atas)
  }
});
```

Durasi loop: Dance 1 = 11,25 s, Dance 2 = 8,0 s, Gabungan = 19,25 s. Setelah satu panggilan, informasi durasi dan spawn tersedia di `window.__mcDance.info`.

Kode dibuat tanpa dependensi dan menyimpan cache (skin, dunia) di `window.__mcDance`.

## Pemecahan masalah

| Masalah | Penyebab dan solusi |
| --- | --- |
| Muncul "Gagal memuat minecraft_dance.js" | Halaman dibuka langsung (`file://`) atau server belum jalan. Jalankan `python -m http.server 8080` di folder proyek lalu buka `http://localhost:8080`. |
| `localhost:8080` tidak bisa dibuka | Pastikan Termux masih berjalan dan perintah server masih aktif. Port terpakai? Ganti `8080` jadi `8081`. |
| Karakter berskin polos (bukan skin kamu) | Skin gagal dimuat (nama file salah, atau URL tanpa CORS). Cek nama file, atau pakai pilih file dari HP. |
| Tulisan "memuat skin..." terus | Sama seperti di atas. Periksa path skin dan buka halaman lewat server. |
| Lengan terlihat tipis, bergeser, atau ada garis | Skin model Alex. Centang **Alex (lengan 3px)**. |
| Bagian topi atau jaket tampil hitam | Skin berformat JPG. Pakai PNG transparan. |
| Animasi patah-patah | Turunkan resolusi, atau pilih latar Panggung neon. Tutup aplikasi lain. |
| Perubahan kode tidak muncul | Muat ulang tanpa cache (tahan tombol refresh). |
| Perekaman tidak jalan | Pakai Chrome terbaru di Android. Beberapa browser tidak mendukung `MediaRecorder`. |

## Batasan

- Dunia seed adalah pendekatan bergaya Minecraft, bukan generator asli game.
- Gerakan dance ditiru dari video referensi dengan ketelitian sekitar 6 pose per detik. Detail jari dan ekspresi wajah tidak ikut. Dance 2 menggabungkan gerakan beberapa karakter dalam video menjadi satu penari, dan pose headstand hanya pendekatan.
- Perekaman real-time, jadi hasil bergantung pada kecepatan perangkat.

## Lisensi dan hak cipta

Tambahkan file `LICENSE` sesuai pilihan kamu (misalnya MIT). Skin adalah milik pembuat masing-masing, dan koreografi mengacu pada video yang kamu pilih. Pastikan kamu punya hak untuk membagikan skin dan konten yang kamu sertakan di repo.
