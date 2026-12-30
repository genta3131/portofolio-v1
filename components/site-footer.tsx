import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { CopyEmail } from "./copy-email";

export const email = "gentaabdi31@gmail.com";

export function SiteFooter() {
  return (
    <footer id="kontak">
      <div className="wrap">
        <div className="invitation reveal">
          <p className="eyebrow">04 / Kontak</p>
          <h2>Mari terhubung<span>.</span></h2>
          <p className="prose">Saya terbuka untuk posisi backend developer dan kolaborasi proyek.</p>
          <div className="address">
            <a href={`mailto:${email}`}>{email}</a>
            <CopyEmail email={email} />
          </div>
        </div>
        <div className="baseline">
          <span>© Genta Abdi Fathir</span>
          <a href="https://github.com/genta3131">GitHub <ArrowUpRight size={16}/></a>
          <a href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Download size={15}/></a>
          <a href="#beranda" aria-label="Kembali ke atas"><ArrowUp size={19}/></a>
        </div>
      </div>
    </footer>
  );
}
