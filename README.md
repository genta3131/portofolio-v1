# BLUEPRINT · Portofolio Genta Abdi Fathir

Halaman profil Backend Developer berbahasa Indonesia dengan Next.js App Router, React dan Tailwind CSS.

Jalankan `npm ci` lalu `npm run dev`. Periksa dengan `npm run lint` dan `npm run build`.

Konten ada di `components/`. Bagian halaman bisa dituju lewat `#beranda`, `#tentang`, `#keahlian`, `#karya`, `#pengalaman`, `#pendidikan` dan `#kontak`.

## Interaksi

- `blueprint.tsx` dan `server-model.ts` memproyeksikan model server menggunakan kamera ortografis Three.js dan Canvas 2D. Seret atau gunakan tombol panah untuk memutar model. Pilih label lapisan untuk membaca fungsinya. Tekan Home untuk kembali ke posisi awal.
- Model dan animasi alur penyimpanan data dengan GSAP ScrollTrigger menjelaskan contoh kerja backend secara umum. Diagram khusus SimRisk di `risk-flow.tsx` menautkan bukti kontribusi pada repositori tim.
- Ilustrasi aplikasi relawan ada di `volunteer-art.tsx`. Akses prototipe Figma dapat diminta lewat email.

Simulasi risiko mengalikan kemungkinan dan dampak (1–5) dengan ambang 3, 9, dan 17 sesuai model IdentifyRisk di SimRisk. Studi kasus menautkan commit terkait. Foto, ilustrasi dengan data contoh, dan CV ada di `public/`.

Space Grotesk, Geist Sans dan Geist Mono dimuat dari paket lokal. Animasi mengikuti preferensi pengurangan gerakan perangkat.

## Aktivitas GitHub

Kartu menampilkan kontribusi dan commit yang dihitung GitHub untuk `genta3131` selama 30 hari hingga kontribusi terakhir (default) atau sejak akun dibuat hingga hari ini. Tanggal mengikuti UTC. Streak terpanjang menghitung hari berturut-turut dengan kontribusi dalam periode pilihan. Jumlah repo publik milik akun selalu mengikuti data terbaru yang tersedia.

Atur `GITHUB_TOKEN` atau `GH_TOKEN` di server dengan akses baca data publik saja. Hindari awalan `NEXT_PUBLIC_`. Di Vercel, tambahkan variabel untuk Preview dan deploy ulang cabang tersebut. Endpoint `/api/activity` mengambil data dari GitHub GraphQL saat diakses dan menyimpan hasil hingga satu jam. Halaman yang tetap terbuka memeriksa data setiap jam.

Jika token belum tersedia atau permintaan gagal, kartu menandai data terakhir sebagai Arsip. Salinan bawaan tersimpan di `app/api/activity/snapshot.json`.
