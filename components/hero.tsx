import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import computer from "../public/computer.webp";
import { Terminal } from "./terminal";

export function Hero() {
  return (
    <section id="beranda" className="cover wrap">
      <div className="cover-copy">
        <p className="hello">
          Halo, saya <strong>Genta Abdi Fathir</strong>
          <svg viewBox="0 0 43 42" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
            <path d="m5 21 1-15m8 18L28 7m-8 24 18-5"/>
          </svg>
        </p>
        <h1>Backend <br/>Developer<span>.</span></h1>
        <p className="lead">Saya membangun aplikasi web dengan Laravel dan MySQL, dari skema data hingga alur persetujuan.</p>
        <div className="actions">
          <a className="pill primary" href="#karya">Lihat proyek <ArrowDownRight /></a>
          <a className="download" href="/CV_GentaAbdiFathir.pdf" download>Unduh CV <Download /></a>
        </div>
      </div>
      <div className="art">
        <Terminal>
          <Image src={computer} alt="" preload unoptimized draggable={false} />
          <span className="psst" aria-hidden="true">
            <svg viewBox="0 0 90 58" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M85 53C60 51 57 6 80 16C96 23 52 65 5 8M5 8l21 5M5 8l1 20" />
            </svg>
            Klik aku!
          </span>
        </Terminal>
      </div>
    </section>
  );
}
