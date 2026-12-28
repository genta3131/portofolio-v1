import Image from "next/image";
import portrait from "../public/genta.webp";

export function Hero() {
  return (
    <section id="beranda" className="wrap hero">
      <div className="status">Terbuka untuk kerja <span>Jakarta, Indonesia</span></div>
      <div className="portrait">
        <Image src={portrait} alt="Genta Abdi Fathir" preload
          sizes="(max-width: 767px) 23vw, (max-width: 1200px) 31vw, 400px" />
      </div>
      <div id="tentang">
        <h1>Genta Abdi Fathir</h1>
        <p className="role">Backend Developer</p>
        <p className="intro">
          Di PUSTIKOM Universitas Negeri Jakarta, saya ikut mengembangkan backend SimRisk
          dengan Laravel dan MySQL. Saya merancang skema data dan alur persetujuan mitigasi risiko.
        </p>
        <div className="actions">
          <a className="button" href="#karya">Lihat proyek ↓</a>
          <a className="button secondary" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV ↓</a>
        </div>
      </div>
    </section>
  );
}
