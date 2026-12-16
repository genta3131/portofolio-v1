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
          Saya membangun SimRisk untuk Universitas Negeri Jakarta dengan Laravel dan PHP.
          Saya merancang basis data dan mengatur hak akses untuk empat peran pengguna.
        </p>
        <div className="actions">
          <a className="button" href="#karya">Lihat proyek ↓</a>
          <a className="button secondary" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV ↓</a>
        </div>
      </div>
    </section>
  );
}
