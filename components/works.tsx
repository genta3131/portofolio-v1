import { ArrowUpRight, Plus } from "lucide-react";
import { RiskDemo } from "./risk-demo";
import { RiskFlow } from "./risk-flow";
import { RiskMap } from "./risk-map";
import { email } from "./site-footer";
import { VolunteerArt } from "./volunteer-art";

export function Works() {
  return (
    <section id="karya" className="projects section">
      <div className="wrap">
        <h2>Proyek pilihan<span>.</span></h2>
        <article className="featured">
          <div className="project-head">
            <div>
              <p className="label">Backend / PUSTIKOM UNJ / 2025</p>
              <h3>SimRisk</h3>
            </div>
            <a className="outbound" href="https://github.com/axelsavero/simrisk">Kode di GitHub <ArrowUpRight size={18}/></a>
          </div>
          <p className="prose">
            Bersama tim PUSTIKOM, saya mengembangkan sistem untuk mencatat dan memantau risiko di UNJ.
            Pilih bagian diagram untuk melihat kontribusi saya beserta commit di GitHub.
          </p>
          <RiskFlow />
          <details className="study">
            <summary>Simulasi dan peta risiko <Plus size={22}/></summary>
            <div className="examples">
              <div>
                <RiskDemo />
                <p>Geser kemungkinan atau dampak untuk melihat perubahan skor dan tingkat risiko.</p>
              </div>
              <RiskMap />
            </div>
          </details>
        </article>
        <article className="volunteer">
          <div>
            <p className="label">UI/UX / Proyek independen / 2023</p>
            <h3>Platform relawan</h3>
            <p className="prose">Bagaimana calon relawan menemukan kegiatan yang sesuai dengan minat dan jadwal mereka? Saya merancang alur pencarian hingga pendaftaran di Figma, lengkap dengan pembagian tugas dan presensi untuk panitia.</p>
            <a className="outbound" href={`mailto:${email}?subject=Permintaan%20akses%20prototipe%20relawan`}>Minta akses prototipe <ArrowUpRight size={18}/></a>
          </div>
          <figure>
            <VolunteerArt />
            <figcaption>Ilustrasi konsep</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
