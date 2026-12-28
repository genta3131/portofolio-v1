import Image from "next/image";
import portrait from "../public/genta.webp";

export function Hero() {
  return (
    <section id="beranda" className="wrap hero">
      <div className="status">Terbuka untuk kerja </div>
      <div className="portrait">
        <Image src={portrait} alt="Genta Abdi Fathir" preload
          sizes="(max-width: 767px) 35vw, (max-width: 1200px) 31vw, 400px" />
        <span className="location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" />
          </svg>
          Jakarta, ID
        </span>
        <span className="brace" aria-hidden="true">&lt;/&gt;</span>
      </div>
      <div id="tentang">
        <h1>Genta Abdi Fathir<span>.</span></h1>
        <p className="role">Backend Developer</p>
        <p className="intro">
          Di PUSTIKOM Universitas Negeri Jakarta, saya ikut mengembangkan backend SimRisk
          dengan Laravel dan MySQL. Saya merancang skema data dan alur persetujuan mitigasi risiko.
        </p>
        <div className="actions">
          <a className="button" href="#karya">Lihat proyek ↘</a>
          <a className="button secondary" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
            </svg></a>
        </div>
      </div>
    </section>
  );
}
