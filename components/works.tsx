import { Plus } from "lucide-react";
import { Pixel } from "./pixels";
import { ProjectMonitor } from "./project-monitor";
import { email } from "./site-footer";
import { VolunteerArt } from "./volunteer-art";
import "./works.css";

const repository = "https://github.com/axelsavero/simrisk";
const contributions = [
  {
    name: "Migrasi dan relasi data",
    description: "Saya membuat migrasi tabel risiko, penyebab, dampak, dan penanganan. Relasi hasMany di Eloquent menghubungkan satu risiko ke beberapa tindakan.",
    commits: [
      ["Migrasi", "873400c63639194ca7d26d4c61af62b93b8664e0"],
      ["Model", "e32847fdcc148ff4d229100a062559e10f59a8e1"],
    ],
  },
  {
    name: "Hak akses pengguna",
    description: "Saya menghubungkan pengguna dan peran melalui tabel hak_akses. Di model User, saya memisahkan pemeriksaan izin mengelola risiko dari izin memvalidasinya.",
    commits: [["Hak akses", "849c3202122faf0851b35028f8387b681e909388"]],
  },
  {
    name: "Persetujuan mitigasi",
    description: "Saya mengatur pengajuan, persetujuan, dan penolakan mitigasi sesuai peran dan unit kerja. Saya juga membuat fitur pembaruan progres dan unggah bukti.",
    commits: [["Mitigasi", "ce7309367616865ffaa141fee32a9ef71e34fea3"]],
  },
  {
    name: "Dasbor dan laporan",
    description: "Saya menghitung tingkat risiko untuk matriks di dasbor. Untuk laporan PDF dan Excel, saya menyiapkan kueri yang menyaring data berdasarkan unit kerja, kategori, dan tahun.",
    commits: [["Laporan", "e0586edad81dd8efb22eade195ac7a452f47fad3"]],
  },
];

export function Works() {
  return (
    <section id="karya" className="projects section">
      <div className="wrap">
        <h2>Proyek pilihan<span>.</span></h2>
        <article className="project featured">
          <div className="brief">
            <p className="credit">Laravel · MySQL · React</p>
            <h3>SimRisk</h3>
            <p className="prose">Bersama tim PUSTIKOM UNJ, saya mengembangkan sistem yang membantu unit kerja mencatat risiko dan memantau penanganannya.</p>
          </div>
          <ProjectMonitor />
          <div className="study">
            {contributions.map(({name, description, commits},i) => (
              <details key={name} name="contributions" open={i === 0}>
                <summary>{name}<Plus size={19}/></summary>
                <p>{description}</p>
                <div className="commits">
                  {commits.map(([label, sha]) =>
                    <a key={sha} href={`${repository}/commit/${sha}`} target="_blank" rel="noreferrer">
                      {label} · {sha.slice(0,7)} <Pixel name="arrow" size={14}/>
                    </a>)}
                </div>
              </details>
            ))}
            <a className="outlink" href={repository}>Kode di GitHub <Pixel name="arrow" size={16}/></a>
          </div>
        </article>
        <article className="project volunteer">
          <div>
            <p className="credit">UI/UX · Figma</p>
            <h3>Platform relawan</h3>
            <p className="prose">Saya merancang alur pencarian kegiatan hingga pendaftaran di Figma. Dalam prototipe ini, panitia juga bisa membagi tugas dan mencatat kehadiran relawan.</p>
            <a className="outlink" href={`mailto:${email}?subject=Permintaan%20akses%20prototipe%20relawan`}>Minta akses prototipe <Pixel name="arrow" size={16}/></a>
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
