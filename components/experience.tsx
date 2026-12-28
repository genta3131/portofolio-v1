const history = [
  ["2025", "Backend Developer Intern", "PUSTIKOM UNJ", "Membuat migrasi Laravel dan mengatur hak akses pengguna SimRisk. Saya juga mengembangkan fitur pemantauan progres mitigasi dan unggah bukti pelaksanaan."],
  ["2025", "Guru Informatika paruh waktu", "SMA Negeri 53 Jakarta", "Menyusun materi Informatika dan membimbing siswa memahami logika pemrograman lewat latihan."],
  ["2023", "UI/UX Designer", "Proyek independen", "Merancang prototipe interaktif di Figma untuk membantu calon relawan menemukan kegiatan dan mendaftar."],
  ["2022–2026", "S1 Pendidikan Teknik Informatika & Komputer", "Universitas Negeri Jakarta"],
];

export function Experience() {
  return (
    <section id="pengalaman" className="wrap block-space">
      <p className="label">02 / Riwayat</p>
      <h2>Pengalaman dan pendidikan</h2>
      <ul>
        {history.map(([period, title, org, note]) => (
          <li key={title}>
            <span>{period}</span>
            <div>
              <h3>{title}</h3>
              {note && <p>{note}</p>}
            </div>
            <span>{org}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
