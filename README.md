# Portofolio Genta Abdi Fathir

Landing page berbahasa Indonesia untuk Genta Abdi Fathir. Dibangun dengan Next.js App Router, React dan Tailwind CSS. Latar Bumi di bagian pembuka mengikuti tema gelap atau terang. Penanda Jakarta dan jam WIB ditampilkan di atas ilustrasi orbit.

Jalankan `npm ci` lalu `npm run dev`. Periksa dengan `npm run lint` dan `npm run build`.

Konten ada di `components/`. Navigasi utama menuju #beranda, #karya, #tentang, #pengalaman dan #kontak. Keahlian dan pendidikan juga bisa diakses di #keahlian dan #pendidikan.

Simulasi risiko mengalikan kemungkinan dan dampak (1–5) dengan ambang 3, 9, dan 17 sesuai model IdentifyRisk di SimRisk. Pilih sel matriks dengan klik atau tombol panah, atau geser kontrol di bawahnya. Studi kasus menautkan commit terkait. Foto, ilustrasi dengan data contoh, dan CV ada di `public/`.

Ilustrasi konsep aplikasi relawan menggunakan SVG dan CSS Modules. File `globals.css` diproses oleh Tailwind. Ikon berasal dari Lucide dan Simple Icons. Font Geist Sans dan Geist Mono disediakan paket `geist`. Animasi CSS dan efek paralaks mengikuti preferensi pengurangan gerakan perangkat.

## Aktivitas GitHub

Kartu menampilkan kontribusi dan commit yang dihitung GitHub untuk `genta3131` selama 30 hari hingga kontribusi terakhir (default) atau sejak akun dibuat hingga hari ini. Tanggal mengikuti UTC. Streak terpanjang menghitung hari berturut-turut dengan kontribusi dalam periode pilihan. Jumlah repo publik milik akun selalu mengikuti data terbaru yang tersedia.

Atur `GITHUB_TOKEN` atau `GH_TOKEN` di server dengan akses baca data publik saja. Hindari awalan `NEXT_PUBLIC_`. Di Vercel, tambahkan variabel pada lingkungan Preview atau Production yang dituju dan deploy ulang. Endpoint `/api/activity` mengambil data dari GitHub GraphQL saat diakses dan menyimpan hasil hingga satu jam. Halaman yang tetap terbuka memeriksa data setiap jam.

Jika token belum tersedia atau permintaan gagal, kartu menandai data terakhir sebagai Arsip. Salinan bawaan tersimpan di `app/api/activity/snapshot.json`.
