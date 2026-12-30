import Image from "next/image";
import { ArrowUpRight, Braces, Database, Server } from "lucide-react";
import portrait from "@/public/genta.webp";
import { Skills } from "./skills";

const request = [
  { icon: Braces, layer: "API", action: "Validasi data" },
  { icon: Server, layer: "Server", action: "Periksa izin" },
  { icon: Database, layer: "Database", action: "Simpan data" },
];

export function About() {
  return (
    <>
      <figure className="data-flow wrap">
        <figcaption className="label">Contoh alur penyimpanan data</figcaption>
        <div className="rail" aria-hidden="true"><i className="packet" /></div>
        <ol>
          {request.map(({ icon: Icon, layer, action }) => (
            <li key={layer} className="flow-node">
              <span><Icon size={24} /></span>
              <strong>{layer}</strong>
              {action}
            </li>
          ))}
        </ol>
      </figure>
      <section className="about wrap section" id="tentang">
        <div>
          <div className="portrait">
            <Image src={portrait} alt="Genta Abdi Fathir" unoptimized />
          </div>
          <h2>Tentang saya<span>.</span></h2>
          <p className="prose">Saya Genta, lulusan Pendidikan Teknik Informatika dan Komputer di Universitas Negeri Jakarta. Saya suka mengurai aturan kerja yang rumit menjadi kode yang mudah dipahami.</p>
          <p className="prose">Saat magang di PUSTIKOM UNJ, saya menerapkan aturan itu di SimRisk. Salah satu tantangannya adalah memastikan tiap unit hanya bisa mengelola risiko sesuai kewenangannya.</p>
          <a className="outbound" href="https://github.com/genta3131">Profil GitHub <ArrowUpRight size={18}/></a>
        </div>
        <Skills />
      </section>
    </>
  );
}
