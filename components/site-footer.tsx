import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { CopyEmail } from "./copy-email";

export const email = "gentaabdi31@gmail.com";

export function SiteFooter() {
  return (
    <footer id="kontak">
      <div className="wrap">
        <p className="label">04 / Kontak</p>
        <h2>Mari terhubung<span>.</span></h2>
        <div className="address">
          <a href={`mailto:${email}`}>{email}</a>
          <CopyEmail email={email} />
        </div>
        <div className="colophon">
          <span>© Genta Abdi Fathir</span>
          <a href="https://github.com/genta3131">GitHub <ArrowUpRight size={17}/></a>
          <a href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Download size={16}/></a>
          <a href="#beranda" aria-label="Kembali ke atas"><ArrowUp size={22}/></a>
        </div>
      </div>
    </footer>
  );
}
