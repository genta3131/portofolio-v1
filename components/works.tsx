import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import horn from "../public/volunteer.webp";
import { RiskDemo } from "./risk-demo";
import { RiskMap } from "./risk-map";
import { email } from "./site-footer";

export function Works() {
  return (
    <section id="karya" className="projects chapter">
      <div className="wrap">
        <p className="label">02 / Portofolio</p>
        <h2>Proyek pilihan<span>.</span></h2>
        <article className="featured reveal">
          <div>
            <p className="label">Backend · 2025</p>
            <h3>SimRisk</h3>
            <p>Bersama tim PUSTIKOM UNJ, saya mengembangkan sistem manajemen risiko. Saya merancang relasi data dan mengatur hak akses pengguna berdasarkan peran dan unit kerja.</p>
            <strong>Laravel 12 · MySQL · React · Inertia.js</strong>
          </div>
          <RiskDemo />
          <div className="actions">
            <a href="https://github.com/axelsavero/simrisk">Kode di GitHub <ArrowUpRight/></a>
            <a href={`mailto:${email}?subject=Diskusi%20SimRisk`}>Tanya tentang SimRisk <ArrowUpRight/></a>
          </div>
          <details className="study">
            <summary>Studi kasus teknis SimRisk <Plus/></summary>
            <div className="steps">
              <div>
                <h4>01 / Skema data</h4>
                <p>Saya membuat migrasi Laravel untuk menyimpan data risiko di MySQL. Dengan relasi <code>hasMany</code> di Eloquent, satu risiko bisa memiliki beberapa penyebab, dampak, dan tindakan penanganan.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/e32847fdcc148ff4d229100a062559e10f59a8e1">Lihat migrasi dan model ↗</a>
              </div>
              <div>
                <h4>02 / Persetujuan mitigasi</h4>
                <p>Saya memeriksa peran dan unit kerja pengguna untuk menentukan siapa yang boleh mengajukan, menyetujui, atau menolak mitigasi. Pengguna juga bisa memperbarui progres dan mengunggah bukti.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/ce7309367616865ffaa141fee32a9ef71e34fea3">Lihat alur mitigasi ↗</a>
              </div>
              <div>
                <h4>03 / Dashboard dan laporan</h4>
                <p>Saya menghitung tingkat risiko untuk peta di dashboard. Untuk laporan PDF dan Excel, saya menyiapkan kueri yang menyaring data berdasarkan unit kerja, kategori, dan tahun.</p>
                <a href="https://github.com/axelsavero/simrisk/commit/e0586edad81dd8efb22eade195ac7a452f47fad3">Lihat kode laporan ↗</a>
              </div>
            </div>
            <RiskMap />
          </details>
        </article>
        <article className="other reveal">
          <Image className="horn" src={horn} alt="" loading="eager" unoptimized/>
          <div>
            <p className="label">UI/UX · 2023</p>
            <h3>Platform relawan</h3>
            <p>Saya merancang prototipe interaktif di Figma agar calon relawan bisa menemukan acara dan mendaftar. Alurnya berlanjut ke pembagian tugas dan presensi.</p>
            <a href={`mailto:${email}?subject=Permintaan%20akses%20prototipe%20relawan`}>Minta akses prototipe <ArrowUpRight/></a>
          </div>
        </article>
      </div>
    </section>
  );
}
