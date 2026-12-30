"use client";

import { Fragment, useId, useState } from "react";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import "./risk-flow.css";

const stages = [
  {
    name: "Skema data",
    tech: "Migrasi Laravel · MySQL",
    text: "Saya membuat migrasi tabel risiko, penyebab, dampak, dan penanganan. Relasi hasMany di Eloquent menghubungkan satu risiko ke beberapa tindakan.",
    commits: [
      { label: "Migrasi", sha: "873400c63639194ca7d26d4c61af62b93b8664e0" },
      { label: "Model", sha: "e32847fdcc148ff4d229100a062559e10f59a8e1" },
    ],
    art: (
      <>
        {[48, 34, 20].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M17 0v10a23 9 0 1 0 46 0V0Z" />
            <ellipse cx="40" cy="0" rx="23" ry="9" />
            <path d="M24 9v2m4 0v2" strokeWidth="2.5" />
          </g>
        ))}
        <ellipse cx="40" cy="20" rx="16" ry="5" opacity=".6" />
      </>
    ),
  },
  {
    name: "Hak akses",
    tech: "Eloquent · belongsToMany",
    text: "Saya menghubungkan pengguna dan peran melalui tabel hak_akses. Di model User, saya memisahkan pemeriksaan izin mengelola risiko dari izin memvalidasinya.",
    commits: [{ label: "Commit", sha: "849c3202122faf0851b35028f8387b681e909388" }],
    art: (
      <>
        <path d="M15 21 37 9l7 3 16 19c0 16-6 27-25 36l-7-3C17 53 15 38 15 21Z" />
        <path d="M22 24 44 12l22 5c0 24-7 38-31 50C24 56 22 41 22 24Z" />
        <path d="M28 27 44 18l16 4c-1 19-7 28-24 38-7-7-8-20-8-33Z" />
        <path d="M39 43a5 5 0 1 1 6-1v6l-6 2Z" fill="currentColor" />
      </>
    ),
  },
  {
    name: "Mitigasi",
    tech: "Laravel · MitigasiController",
    text: "Saya mengatur pengajuan, persetujuan, dan penolakan mitigasi sesuai peran dan unit kerja. Saya juga membuat fitur pembaruan progres dan unggah bukti.",
    commits: [{ label: "Commit", sha: "ce7309367616865ffaa141fee32a9ef71e34fea3" }],
    art: (
      <>
        {[37, 23, 9].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M10 14v6l30 14 30-14v-6Z" />
            <path d="M10 14 40 0l30 14-30 14Z" />
            <path d="M40 28v6" />
          </g>
        ))}
        <path d="m29 24 8 4 14-10" fill="none" strokeWidth="3" />
      </>
    ),
  },
  {
    name: "Laporan",
    tech: "Laravel · LaporanController",
    text: "Saya menghitung tingkat risiko untuk matriks di dasbor. Untuk laporan PDF dan Excel, saya menyiapkan kueri yang menyaring data berdasarkan unit kerja, kategori, dan tahun.",
    commits: [{ label: "Commit", sha: "e0586edad81dd8efb22eade195ac7a452f47fad3" }],
    art: (
      <>
        <path d="m8 55 20-10 44 14-20 11Z" strokeDasharray="2 4" />
        {[16, 29, 45].map((h, i) => (
          <g key={h} transform={`translate(${10 + 17 * i} ${54 - h + 4 * i})`}>
            <path d={`M0 0v${h}l11 4 12-6V-2Z`} />
            <path d="M0 0 12-6l11 4-12 6Z" />
            <path d={`M11 4v${h}`} />
          </g>
        ))}
      </>
    ),
  },
];

function Connector({ bend = false }: { bend?: boolean }) {
  const line = bend ? "M99 0V14Q99 20 97 20H3Q1 20 1 26V40" : "M0 20H100";
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="risk-flow-wire" data-bend={bend} aria-hidden="true">
      <path d={line} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" opacity=".55" />
      <path d={line} pathLength="100" strokeWidth="3" className="risk-flow-signal" />
    </svg>
  );
}

export function RiskFlow() {
  const prefix = useId();
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];
  return (
    <div className="risk-flow">
      <div className="risk-flow-tabs" role="tablist" aria-label="Kontribusi teknis SimRisk">
        {stages.map(({ name, art }, i) => (
          <Fragment key={name}>
            {i > 0 && <Connector />}
            {i === 2 && <Connector bend />}
            <button className="risk-flow-node" type="button" role="tab"
              aria-selected={i === selected} tabIndex={i === selected ? 0 : -1}
              aria-controls={prefix} id={`${prefix}-${i}`}
              onClick={() => setSelected(i)}
              onKeyDown={event => {
                const next = new Map([
                  ["Home", 0], ["End", stages.length - 1],
                  ["ArrowLeft", i - 1], ["ArrowRight", i + 1],
                  ["ArrowUp", i - 2], ["ArrowDown", i + 2],
                ]).get(event.key);
                if (next === undefined) return;
                event.preventDefault();
                const index = (next + stages.length) % stages.length;
                setSelected(index);
                document.getElementById(`${prefix}-${index}`)?.focus();
              }}>
              <span aria-hidden="true">0{i + 1}</span>
              <svg viewBox="0 0 80 80" fill="var(--card)" stroke="currentColor" strokeWidth="1.65"
                strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M40 2v76M3 40h74M6 22l68 36M6 58l68-36" strokeDasharray="1 4" opacity=".45" />
                {art}
              </svg>
              {name}
            </button>
          </Fragment>
        ))}
      </div>
      <div className="risk-flow-detail" id={prefix} role="tabpanel" aria-labelledby={`${prefix}-${selected}`} tabIndex={0}>
        <strong>{stage.tech}</strong>
        <p>{stage.text}</p>
        <div className="commit-links">
          {stage.commits.map(({ label, sha }) => (
            <a key={sha} href={`https://github.com/axelsavero/simrisk/commit/${sha}`} target="_blank" rel="noopener noreferrer">
              <GitCommitHorizontal size={18} aria-hidden="true" />
              {label} {sha.slice(0, 7)}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
