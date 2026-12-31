import { Clock } from "./clock";
import { Pixel } from "./pixels";
import { Room } from "./room";

export function Hero() {
  return (
    <section className="hero" id="beranda" aria-labelledby="nama">
      <div className="intro wrap">
        <p className="available"><i />Terbuka untuk kerja</p>
        <h1 id="nama">Genta Abdi<br/>Fathir<span>.</span></h1>
        <p className="role"><span aria-hidden="true">&gt; </span>Backend Developer<span className="caret" aria-hidden="true">_</span></p>
        <p className="lead">Saya membangun aplikasi web dengan Laravel dan MySQL, dari rancangan basis data hingga aturan akses pengguna.</p>
        <div className="actions">
          <a href="#karya" className="button primary"><Pixel name="folder"/> Lihat proyek</a>
          <a href="/CV_GentaAbdiFathir.pdf" className="button secondary" download><Pixel name="download" size={20}/> Unduh CV</a>
        </div>
      </div>
      <Room />
      <div className="readout wrap">
        <a href="#tentang"><Pixel name="down" size={18}/> Gulir ke bawah</a>
        <div><Pixel name="pin" size={18}/> Jakarta, ID <span>·</span> <Clock /></div>
      </div>
    </section>
  );
}
