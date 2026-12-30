import { ArrowUpRight, ChevronDown } from "lucide-react";
import { RiskDemo } from "./risk-demo";
import { RiskMap } from "./risk-map";
import { VolunteerArt } from "./volunteer-art";
import { email } from "./site-footer";

const evidence = [
  {
    title: "Skema data",
    body: "Satu risiko bisa punya beberapa penyebab, dampak, dan tindakan penanganan. Saya membuat migrasi Laravel dan memodelkan hubungan satu ke banyak ini di Eloquent.",
    hash: "e32847fdcc148ff4d229100a062559e10f59a8e1",
  },
  {
    title: "Persetujuan mitigasi",
    body: "Saya memeriksa peran dan unit kerja pengguna sebelum mengizinkan pengajuan, persetujuan, atau penolakan. Setelah disetujui, unit bisa memperbarui progres dan mengunggah bukti.",
    hash: "ce7309367616865ffaa141fee32a9ef71e34fea3",
  },
  {
    title: "Peta & laporan",
    body: "Saya menghitung tingkat risiko untuk matriks di dashboard dan menyiapkan kueri laporan PDF dan Excel dengan filter unit kerja, kategori, dan tahun.",
    hash: "e0586edad81dd8efb22eade195ac7a452f47fad3",
  },
];

export function Works() {
  return (
    <section id="karya" className="wrap section">
      <div className="heading reveal">
        <p className="eyebrow">02 / Portofolio</p>
        <h2>Proyek pilihan<span>.</span></h2>
      </div>
      <article className="project reveal">
        <RiskDemo />
        <div className="project-copy">
          <p className="meta">Backend Developer <span>/</span> 2025</p>
          <h3>SimRisk</h3>
          <p className="prose">Di PUSTIKOM Universitas Negeri Jakarta, saya ikut membangun sistem manajemen risiko. Saya merancang relasi data dan mengatur siapa yang bisa mengajukan dan menyetujui mitigasi di tiap unit kerja.</p>
          <ul className="tags"><li>Laravel 12</li><li>PHP</li><li>MySQL</li><li>Inertia.js</li></ul>
        </div>
        <details className="study">
          <summary>Studi kasus teknis <ChevronDown size={19}/></summary>
          <div className="case">
            <div className="steps">
              {evidence.map(({title, body, hash}) => (
                <div key={hash}>
                  <h4>{title}</h4>
                  <p className="prose">{body}</p>
                  <a className="outbound" href={`https://github.com/axelsavero/simrisk/commit/${hash}`}>Commit {hash.slice(0, 7)} <ArrowUpRight size={16}/></a>
                </div>
              ))}
            </div>
            <RiskMap />
          </div>
        </details>
        <a className="code-link outbound" href="https://github.com/axelsavero/simrisk">GitHub <ArrowUpRight size={17}/></a>
      </article>
      <article className="project volunteer reveal">
        <figure>
          <VolunteerArt />
          <figcaption>Ilustrasi konsep dengan contoh kegiatan.</figcaption>
        </figure>
        <div className="project-copy">
          <p className="meta">UI/UX Designer <span>/</span> 2023</p>
          <h3>Platform relawan</h3>
          <p className="prose">Bagaimana calon relawan bisa menemukan kegiatan yang cocok? Saya merancang alur dari pencarian acara dan pendaftaran hingga pembagian tugas dan presensi dalam prototipe interaktif.</p>
          <ul className="tags"><li>Figma</li><li>UI/UX</li><li>Prototipe</li></ul>
          <a className="outbound" href={`mailto:${email}?subject=Permintaan%20akses%20prototipe%20relawan`}>Minta akses prototipe <ArrowUpRight size={18}/></a>
        </div>
      </article>
    </section>
  );
}
