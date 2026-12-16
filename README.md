# LIB 360

Website React + Vite. Halaman virtual tour sudah disiapkan sebagai iframe; kamu tinggal memasukkan hasil Publish HTML5 dari 3DVista.

## Menjalankan website
1. Install Node.js versi LTS.
2. Buka terminal di folder project ini.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka alamat lokal yang muncul di terminal.

## Memasang hasil 3DVista
1. Di 3DVista, pilih Publish dan keluarkan hasil dalam format Web/HTML5.
2. Salin **seluruh isi folder hasil publish** (termasuk file awal seperti `index.htm`, folder data, js, css, dan assets) ke `public/virtual-tour/`.
3. Buka `public/site-config.js`.
4. Ubah `tourPath` menjadi `/virtual-tour/index.htm` atau sesuaikan dengan nama file HTML utama yang dibuat 3DVista.
5. Jalankan ulang `npm run dev` atau build ulang dengan `npm run build`.

## Mengganti foto
Simpan foto utama di `public/images/hero.jpg`, lalu isi `heroImage` di `public/site-config.js` dengan `/images/hero.jpg`. Untuk saat ini area hero menampilkan petunjuk penggantian gambar.

## Mengubah tulisan / warna
Edit `public/site-config.js`. Warna utama, teks, judul, fitur, dan lokasi sudah dipisahkan agar mudah disesuaikan.
