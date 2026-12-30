import { ArrowUp, ArrowUpRight, Download, Terminal } from "lucide-react";
import { CopyEmail } from "./copy-email";

export const email = "gentaabdi31@gmail.com";

export function SiteFooter() {
  return (
    <footer id="kontak">
      <div className="wrap">
        <div className="terminal">
          <div className="prompt"><Terminal size={20}/> genta@jakarta:~ <span className="status"><i/>Ready to connect</span></div>
          <div className="contact-body">
            <h2>Mari berdiskusi<span>.</span></h2>
            <div className="email">
              <a href={`mailto:${email}`}>{email}</a>
              <CopyEmail email={email}/>
            </div>
            <div className="actions">
              <a className="outbound" href="https://github.com/genta3131">GitHub <ArrowUpRight size={17}/></a>
              <a className="outbound" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Download size={17}/></a>
            </div>
          </div>
        </div>
        <div className="signature">
          <span>Genta Abdi Fathir</span>
          <a href="#beranda">Kembali ke atas <ArrowUp size={16}/></a>
        </div>
      </div>
    </footer>
  );
}
