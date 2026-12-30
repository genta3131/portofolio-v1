import { ArrowDown, ArrowDownRight, Download, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { Orbit } from "./orbit";
import { email } from "./site-footer";

export function Hero() {
  return (
    <section className="hero" id="beranda">
      <Orbit />
      <div className="wrap hero-wrap">
        <div className="intro">
          <p className="status"><i />Terbuka untuk kerja</p>
          <h1>Genta Abdi<br/>Fathir<span>.</span></h1>
          <p className="role">Backend Developer</p>
          <p className="lead">Saya membangun sistem backend dengan Laravel dan MySQL, dari rancangan basis data hingga logika bisnis.</p>
          <div className="actions">
            <a className="button primary" href="#karya">Lihat proyek <ArrowDownRight size={19}/></a>
            <a className="button secondary" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Download size={17}/></a>
          </div>
        </div>
        <div className="hero-base">
          <a href="#tentang" className="scroll-link"><ArrowDown size={17}/>Gulir ke bawah</a>
          <div className="socials">
            <a href="https://github.com/genta3131" aria-label="GitHub Genta">
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} fill="currentColor"/></svg>
            </a>
            <a href={`mailto:${email}`} aria-label="Kirim email"><Mail size={22} strokeWidth={1.7}/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
