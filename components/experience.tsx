const history = [
  ["2025", "Backend Developer Intern", "PUSTIKOM UNJ"],
  ["2025", "Guru Informatika paruh waktu", "SMA Negeri 53 Jakarta"],
  ["2023", "UI/UX Designer", "Proyek independen"],
  ["2022–2026", "S1 Pendidikan Teknik Informatika & Komputer", "Universitas Negeri Jakarta"],
];

export function Experience() {
  return (
    <section id="pengalaman" className="wrap block-space">
      <p className="label">02 / Riwayat</p>
      <h2>Pengalaman dan pendidikan</h2>
      <ul>
        {history.map(([period, title, org]) => (
          <li key={title}>
            <span>{period}</span>
            <h3>{title}</h3>
            <span>{org}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
