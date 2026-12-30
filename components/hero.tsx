import { ArrowDownRight, Download, Globe2, Mouse } from "lucide-react";
import { Blueprint } from "./blueprint";
import { Clock } from "./clock";

export function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="status"><i/>Terbuka untuk kerja</p>
          <h1>Genta Abdi<br/>Fathir<span>.</span></h1>
          <p className="role"><span aria-hidden="true">&gt;</span> Backend Developer<span aria-hidden="true" className="cursor">_</span></p>
          <p className="lead">Saya membangun aplikasi web dengan Laravel dan MySQL, dari rancangan basis data hingga aturan akses pengguna.</p>
          <div className="actions">
            <a href="#karya" className="button primary">Lihat proyek <ArrowDownRight size={19}/></a>
            <a href="/CV_GentaAbdiFathir.pdf" className="button secondary" download><Download size={17}/> Unduh CV</a>
          </div>
        </div>
        <Blueprint />
        <div className="readout">
          <a href="#tentang"><Mouse size={18}/>Gulir ke bawah</a>
          <div><Globe2 size={16}/>Jakarta, ID <span>/</span> <Clock/></div>
        </div>
      </div>
    </section>
  );
}
