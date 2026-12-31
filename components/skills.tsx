"use client";

import { useState } from "react";
import {
  siFigma, siGit, siInertia, siLaravel, siMysql,
  siPhp, siReact, siTailwindcss, siTypescript, siVite,
} from "simple-icons";
import { Pixel } from "./pixels";

const items = [
  [siLaravel, "Backend", "Migrasi, relasi Eloquent, dan pemeriksaan hak akses untuk SimRisk."],
  [siPhp, "Backend", "Logika pengajuan, persetujuan, dan penolakan mitigasi risiko."],
  [siMysql, "Backend", "Skema basis data dan kueri laporan per unit kerja, kategori, dan tahun."],
  [siReact, "Antarmuka", "Komponen formulir identifikasi risiko dan halaman pengelolaan pengguna."],
  [siTypescript, "Antarmuka", "Tipe untuk data, properti komponen, dan interaksi pengguna."],
  [siInertia, "Antarmuka", "Penghubung antara controller Laravel dan halaman React."],
  [siTailwindcss, "Antarmuka", "Tata letak responsif untuk layar desktop dan ponsel."],
  [siGit, "Alat kerja", "Riwayat perubahan kode dan kolaborasi melalui branch dan pull request."],
  [siVite, "Alat kerja", "Server pengembangan dan bundling aset frontend untuk Laravel."],
  [siFigma, "Desain", "Prototipe interaktif untuk menemukan kegiatan dan mendaftar sebagai relawan."],
] as const;

export function Skills() {
  const [index, setIndex] = useState(0);
  const [chosen, group, description] = items[index];
  return (
    <div id="keahlian" className="inventory">
      <div className="window-bar">
        <h3><Pixel name="folder" size={21}/> Inventaris keahlian</h3>
        <span aria-hidden="true">{String(index+1).padStart(2,"0")} / {items.length}</span>
      </div>
      <div className="slots" role="group" aria-label="Pilih teknologi">
        {items.map(([icon], i) => (
          <button type="button" key={icon.slug} title={icon.title} aria-label={icon.title}
            aria-pressed={index === i} onClick={() => setIndex(i)}>
            <svg viewBox="0 0 24 24" width="33" height="33" aria-hidden="true">
              <path fill={`#${icon.hex}`} d={icon.path} />
            </svg>
          </button>
        ))}
      </div>
      <div className="item-detail" aria-live="polite">
        <strong>{chosen.title}</strong><span>{group}</span>
        <p>{description}</p>
      </div>
    </div>
  );
}
