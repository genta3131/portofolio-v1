const history = [
  ["2025", "Backend Developer", "PUSTIKOM UNJ · Magang", "Selain membangun backend SimRisk, saya memperbarui formulir identifikasi risiko dan halaman pengelolaan pengguna dengan React dan Inertia.js."],
  ["2025", "Guru Informatika", "SMA Negeri 53 Jakarta · Magang", "Saya menyiapkan materi dan membimbing siswa SMA mempelajari logika pemrograman lewat latihan di kelas."],
  ["2023", "UI/UX Designer", "Proyek independen", "Saya memetakan perjalanan calon relawan dari mencari kegiatan hingga mendaftar, lalu membuat prototipenya di Figma."],
];

export function Experience() {
  return (
    <section aria-labelledby="jobs">
      <h2 id="jobs">Pengalaman<span>.</span></h2>
      <ol className="timeline">
        {history.map(([period, title, org, note]) => (
          <li key={title}>
            <div className="entry-title"><h3>{title}</h3><span>{period}</span></div>
            <p>{org}</p>
            <p className="prose">{note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
