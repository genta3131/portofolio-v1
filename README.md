# AFTER HOURS · Portofolio Genta Abdi Fathir

Halaman profil Backend Developer berbahasa Indonesia dengan Next.js App Router, React, dan Tailwind CSS. Ilustrasi kamar menghadap Jakarta saat siang dan malam. Font Pixelify Sans, Space Grotesk dan Geist dimuat dari paket lokal.

Jalankan `npm ci` lalu `npm run dev`. Periksa dengan `npm run lint` dan `npm run build`.

## Interaksi

- `#beranda` menampilkan kamar. Klik lampu atau tombol tema untuk mengganti suasana. Monitor menuju proyek dan kucing merespons sentuhan. Tombol jeda menghentikan animasi. Halaman mengikuti preferensi pengurangan gerakan perangkat.
- `components/room.tsx` mengatur paralaks dan gerak kamera saat menggulir. `components/weather.ts` menggambar cuaca dan kereta di kanvas berukuran 768 × 512. Kedua ilustrasi di `public/` berukuran 1536 × 1024 dengan posisi objek yang sama agar area klik tetap tepat.
- `#tentang` berisi profil dan inventaris `#keahlian`. Pilih ikon teknologi untuk membaca penerapannya.
- `#karya` memuat studi kasus SimRisk dan bukti commit. Simulasi mengalikan kemungkinan dan dampak (1–5) dengan ambang 3, 9, dan 17 sesuai model IdentifyRisk. Tab peta menampilkan data contoh. Ilustrasi platform relawan terpisah dari prototipe Figma yang dapat diminta lewat email.
- `#pengalaman` dan `#pendidikan` menampilkan perjalanan dengan ilustrasi SVG. Telepon di `#kontak` membuka aplikasi email.

## Aktivitas GitHub

Di `#aktivitas`, satu gedung mewakili satu hari. Jendela menyala sesuai kontribusi GitHub. Pilih gedung atau geser dengan tombol panah untuk melihat jumlah tepatnya. Mode Semua menampilkan peta kontribusi harian.

Kartu menampilkan kontribusi dan commit yang dihitung GitHub untuk `genta3131` selama 30 hari hingga kontribusi terakhir (default) atau sejak akun dibuat hingga hari ini. Tanggal mengikuti UTC. Streak terpanjang menghitung hari berturut-turut dengan kontribusi dalam periode pilihan. Jumlah repo publik milik akun selalu mengikuti data terbaru yang tersedia.

Atur `GITHUB_TOKEN` atau `GH_TOKEN` di server dengan akses baca data publik saja. Hindari awalan `NEXT_PUBLIC_`. Di Vercel, tambahkan variabel untuk Preview dan deploy ulang cabang tersebut. Endpoint `/api/activity` mengambil data dari GitHub GraphQL saat diakses dan menyimpan hasil hingga satu jam. Halaman yang tetap terbuka memeriksa data setiap jam.

Jika token belum tersedia atau permintaan gagal, kartu menandai data terakhir sebagai Arsip. Salinan bawaan tersimpan di `app/api/activity/snapshot.json`.
