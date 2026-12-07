# Jelajah Organ Tubuh — Project VS Code

Game edukasi IPA kelas V SD dengan 5 level dan interaksi yang bervariasi.

## Isi folder
- `index.html` — struktur halaman game
- `style.css` — desain, warna, animasi, dan tampilan responsif
- `script.js` — data organ, gameplay, skor, level, progres, dan interaksi

## Cara menjalankan di VS Code
1. Ekstrak folder ZIP.
2. Buka folder `Jelajah_Organ_Tubuh_Project` melalui VS Code.
3. Jalankan `index.html` dengan ekstensi **Live Server**, atau klik dua kali file `index.html` untuk membukanya di browser.
4. Internet tidak dibutuhkan untuk fungsi inti game. Font Nunito dari Google Fonts akan memakai font cadangan jika offline.

## Lima level
1. **Kebun Organ**: ketuk organ sesuai nama (ada tombol 🔈 untuk mendengar nama organ).
2. **Misi Penemuan**: temukan organ yang sama dengan gambar contoh. Nama organ di papan disembunyikan, dan petunjuk letak organ muncul setelah salah menebak.
3. **Pasang Organ**: seret organ ke gambar tubuh. Organ yang terpasang tetap ada sampai tubuh lengkap. Drag bisa dilakukan dengan mouse maupun jari di HP/tablet, dan organ juga bisa diketuk sebagai alternatif.
4. **Dokter Cilik**: cocokkan organ dengan fungsinya.
5. **Latihan Napas**: tekan tombol napas berulang kali dengan visual paru-paru dan indikator kemajuan. Setiap tantangan menjelaskan satu tahap perjalanan udara (hidung → tenggorokan → bronkus → alveolus → hembuskan).

## Fitur tambahan
- **Progres tersimpan otomatis** di browser (`localStorage`): level terbuka, skor terbaik, bintang, lencana, dan pengaturan suara.
- **Bintang 1–3** per level berdasarkan jumlah jawaban yang belum tepat.
- **Koleksi lencana** di peta misi, dan tombol "Ulang dari awal" untuk menghapus progres.
- **Kartu Organ**: berisi tugas, letak, sistem organ, dan fakta menarik dari 8 organ, lengkap dengan suara baca (bahasa Indonesia, jika didukung browser).
- Setiap jawaban benar menampilkan fakta singkat tentang organ tersebut.
- Bisa dimainkan dengan keyboard, dan animasi dikurangi otomatis jika perangkat meminta *reduced motion*.

Skor total adalah jumlah skor terbaik tiap level (maksimal 250 poin), jadi mengulang level tidak menggandakan poin.

## Upload ke GitHub Pages
1. Buat repository GitHub baru.
2. Unggah `index.html`, `style.css`, dan `script.js` ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses deploy dan buka URL GitHub Pages yang diberikan GitHub.

Catatan: gambar organ dan tubuh berupa ilustrasi SVG yang tertanam langsung dalam JavaScript sehingga tidak perlu mengunggah folder gambar tambahan.
