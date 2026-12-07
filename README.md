# Jelajah Organ Tubuh — Project VS Code

Game edukasi IPA kelas V SD dengan 5 level dan interaksi yang bervariasi.

## Isi folder
- `index.html` — struktur halaman game
- `style.css` — desain, warna, animasi, dan tampilan responsif
- `script.js` — data organ, gameplay, skor, level, dan interaksi

## Cara menjalankan di VS Code
1. Ekstrak folder ZIP.
2. Buka folder `Jelajah_Organ_Tubuh_Project` melalui VS Code.
3. Jalankan `index.html` dengan ekstensi **Live Server**, atau klik dua kali file `index.html` untuk membukanya di browser.
4. Internet tidak dibutuhkan untuk fungsi inti game. Font Nunito dari Google Fonts akan memakai font cadangan jika offline.

## Lima level
1. **Kebun Organ** — ketuk organ sesuai nama.
2. **Misi Penemuan** — temukan organ yang diminta.
3. **Pasang Organ** — drag-and-drop organ ke area tubuh (tersedia klik sebagai alternatif untuk layar sentuh).
4. **Dokter Cilik** — cocokkan organ dengan fungsinya.
5. **Latihan Napas** — interaksi berulang dengan visual paru-paru dan indikator kemajuan.

## Upload ke GitHub Pages
1. Buat repository GitHub baru.
2. Unggah `index.html`, `style.css`, dan `script.js` ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses deploy dan buka URL GitHub Pages yang diberikan GitHub.

Catatan: gambar organ berupa ilustrasi SVG yang tertanam langsung dalam JavaScript sehingga tidak perlu mengunggah folder gambar tambahan.
