import Image from "next/image";
import riskMap from "../public/simrisk.png";
import { email } from "./site-footer";

function RiskMatrix() {
  const colors = ["#acddc6", "#acddc6", "#79c8a6", "#79c8a6", "#ead784",
    "#ead784", "#efac75", "#e78764", "#d7644f"];

  return (
    <div className="matrix" aria-hidden="true">
      <div><strong>Matriks risiko</strong><span>Ilustrasi</span></div>
      <div className="cells">
        {Array.from({ length: 25 }, (_, i) => (
          <span key={i} style={{ backgroundColor: colors[4 + i % 5 - Math.floor(i / 5)] }}>
            {i === 8 && "●"}
          </span>
        ))}
      </div>
      <div><span>Dampak ↑</span><span>Kemungkinan →</span></div>
    </div>
  );
}

export function Works() {
  return (
    <section id="karya" className="projects block-space">
      <div className="wrap">
        <p className="label">01 / Proyek</p>
        <h2>Proyek pilihan</h2>
        <article className="featured">
          <div>
            <p className="label">Backend / PUSTIKOM UNJ</p>
            <h3>SimRisk</h3>
            <p>Unit kerja di UNJ perlu melacak risiko dari pencatatan hingga mitigasi.
              Saya mengembangkan relasi data risiko dan aturan yang menentukan siapa yang
              bisa mengajukan, menyetujui, atau menolak mitigasi.</p>
            <strong>Laravel 12 · MySQL · Eloquent ORM</strong>
          </div>
          <RiskMatrix />
          <div className="actions">
            <a href="https://github.com/axelsavero/simrisk">Kode di GitHub ↗</a>
            <a href={`mailto:${email}?subject=Diskusi%20SimRisk`}>Tanya tentang SimRisk ↗</a>
          </div>
          <details className="study">
            <summary>Studi kasus teknis SimRisk</summary>
            <div className="steps">
              <div>
                <h4>01 / Skema data</h4>
                <p>Saya membuat migrasi Laravel untuk menyimpan data risiko di MySQL. Dengan relasi <code>hasMany</code> di Eloquent, satu risiko bisa memiliki beberapa penyebab, dampak, dan tindakan penanganan.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/e32847fdcc148ff4d229100a062559e10f59a8e1">Lihat migrasi dan model ↗</a>
              </div>
              <div>
                <h4>02 / Persetujuan mitigasi</h4>
                <p>Saya memeriksa peran dan unit kerja pengguna untuk menentukan siapa yang boleh mengajukan, menyetujui, atau menolak mitigasi. Pengguna juga bisa memperbarui progres dan mengunggah bukti.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/ce7309367616865ffaa141fee32a9ef71e34fea3">Lihat alur mitigasi ↗</a>
              </div>
              <div>
                <h4>03 / Dashboard dan laporan</h4>
                <p>Saya menghitung tingkat risiko untuk peta di dashboard. Untuk laporan PDF dan Excel, saya menyiapkan kueri yang menyaring data berdasarkan unit kerja, kategori, dan tahun.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/e0586edad81dd8efb22eade195ac7a452f47fad3">Lihat kode laporan ↗</a>
              </div>
            </div>
            <figure>
              <a href="/simrisk.png" aria-label="Perbesar peta risiko SimRisk">
                <Image src={riskMap} alt="Dua risiko dengan skor 12 dan satu risiko dengan skor 4 dalam matriks dampak dan kemungkinan" unoptimized />
              </a>
              <figcaption>Peta risiko SimRisk dengan data contoh. Pilih gambar untuk memperbesar.</figcaption>
            </figure>
          </details>
        </article>
        <article className="other">
          <div>
            <h3>Platform relawan dan acara</h3>
            <p>Prototipe Figma untuk pendaftaran, pembagian tugas, dan presensi relawan.</p>
          </div>
          <a href={`mailto:${email}?subject=Permintaan%20akses%20prototipe%20relawan`}>Minta akses prototipe ↗</a>
        </article>
      </div>
    </section>
  );
}
