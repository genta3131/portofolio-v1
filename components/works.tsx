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
      <div><span>Kemungkinan ↑</span><span>Dampak →</span></div>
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
            <p>Setiap unit kerja perlu mencatat, menilai, dan memantau risiko.
              Saya merancang skema MySQL dan mengatur akses berdasarkan peran
              dengan Spatie di Laravel 12.</p>
            <strong>4 peran pengguna · 22 migrasi basis data</strong>
          </div>
          <RiskMatrix />
          <a href={`mailto:${email}?subject=Diskusi%20SimRisk`}>Tanya tentang SimRisk ↗</a>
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
