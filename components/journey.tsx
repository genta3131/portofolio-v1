import s from "./journey.module.css";

const outline = "#231c4a";
const glass = "#4f5795";
const lights = "#ffd991";

function Tower() {
  return (
    <>
      <path fill={outline} d="M13 45V17h11V9h5V6h5V1h2v5h5v3h4v15h7v21Z" />
      <path fill="#9d91f8" d="M26 11h17v32H26zM31 8h8v1h-8z" />
      <path fill="#6857bf" d="M37 11h6v32h-6zM15 19h9v24h-9z" />
      <path fill="#b9baff" d="M26 11h17v1H26zM15 19h8v2h-8z" />
      <path fill={outline} d="M21 33h16v11H21zM36 24h14v20H36zM28 14h7v17h-7z" />
      <path fill={glass} d="M23 35h12v8H23zM38 26h12v17H38z" />
      <path fill="#74f4ff" d="M28 15h7v2h-7zm0 4h7v2h-7zm0 8h7v2h-7zM17 23h3v3h-3zm0 5h3v3h-3zM23 35h12v1H23zM38 26h12v1H38z" />
      <path fill={lights} d="M28 23h7v2h-7zm11-8h2v3h-2zm0 5h2v2h-2zM26 38h2v5h-2zm4 0h2v5h-2z" />
      <path fill="#aaf5ff" d="M42 30h2v2h-2v2h2v2h-2v-2h-2v-2h2zm3 5h4v1h-4z" />
      <path className={s.blink} fill="#ff8096" d="M33 1h4v3h-4z" />
    </>
  );
}

function School() {
  return (
    <>
      <path fill={outline} d="M9 45V27H7v-4h3v-5h11v-4h3v-3h3V8h3V5h4v3h3v3h3v3h3v4h11v5h3v4h-2v18Z" />
      <path fill="#ba6477" d="M12 20h40v3h3v2H9v-2h3z" />
      <path fill="#ffb47a" d="M11 27h42v16H11z" />
      <path fill={glass} d="M13 29h37v5H13zm0 7h37v5H13z" />
      <path fill="#fcdb92" d="M13 29h3v4h-3zm6 7h4v4h-4zm22 0h9v4h-9zm6-7h3v4h-3z" />
      <path fill="#b36372" d="M17 27h2v16h-2zm27 0h2v16h-2z" />
      <path fill={outline} d="M22 18h20v25H22z" />
      <path fill="#dc636e" d="M22 20v-3h3v-3h3v-3h3V8h2v3h3v3h3v3h3v3Z" />
      <path fill="#f39270" d="M24 20h16v23H24z" />
      <path fill={outline} d="M29 22h6v1h1v1h1v6h-1v1h-1v1h-6v-1h-1v-1h-1v-6h1v-1h1zM27 35h10v8H27z" />
      <path fill="#fff0b6" d="M29 24h6v6h-6zM25 35h2v8h-2zm12 0h2v8h-2z" />
      <path fill={glass} d="M31 24h1v3h2v1h-3zM29 37h2v6h-2zm4 0h2v6h-2z" />
    </>
  );
}

function Studio() {
  return (
    <>
      <path fill={outline} d="M11 45V29H7v-5h2v-4h2v-4h5v-4h32v4h5v4h2v4h2v5h-4v16Z" />
      <path fill="#aa69cd" d="M13 29h38v14H13zM13 20v-2h38v2Z" />
      <path fill="#fb82af" d="M13 20h38v2h2v3h2v2H9v-2h2v-3h2z" />
      <path fill="#ffdebd" d="M15 20h5v4h-1v3h-6v-3h2zm10 0h5v7h-6v-3h1zm10 0h5v4h1v3h-6zm10 0h4v4h2v3h-5v-3h-1z" />
      <path fill={outline} d="M16 31h19v10H16zm22-1h10v13H38zM23 3h7v2h4V3h7v2h2v9h-2v2h-3v2h-3v2h-6v-2h-3v-2h-3v-2h-2V5h2Z" />
      <path fill="#ff6098" d="M24 6h5v2h6V6h5v7h-3v2h-3v2h-4v-2h-3v-2h-3Z" />
      <path fill="#ffdbaf" d="M25 7h3v2h-2v2h-1zM18 33h7v6h-7zm9 0h6v6h-6zm13-1h6v7h-6z" />
      <path fill="#ed9399" d="M18 37h2v-2h1v2h2v2h-5zm9 1h3v-3h2v4h-5zm13-2h6v1h-6z" />
    </>
  );
}

function Campus() {
  return (
    <>
      <path fill={outline} d="M8 45V24H6v-4h6v-3h7v-5h3V9h5V7h10v2h5v3h3v5h7v3h6v4h-2v21Z" />
      <path fill="#46beb4" d="M21 18v-5h3v-2h5V9h6v2h5v2h3v5z" />
      <path fill="#a5fae1" d="M24 18v-4h3v-2h3v6z" />
      <path fill={glass} d="M10 24h44v19H10z" />
      <path fill={outline} d="M22 42V26h20v16zM7 22v-2h8v-3h7v-2h6v-2h8v2h6v2h7v3h8v2Z" />
      <path fill="#75d1c8" d="M13 23v-1h6v-2h6v-2h5v-2h4v2h5v2h6v2h6v1ZM10 40h44v3H10z" />
      <path fill="#ffe5ab" d="M9 23h46v2H9zm3 4h3v13h-3zm7 0h3v13h-3zm7 0h3v13h-3zm9 0h3v13h-3zm7 0h3v13h-3zm7 0h3v13h-3zM31 1h1v7h-1z" />
      <path fill="#ff6e7f" d="M32 1h7v2h-7z" />
      <path fill="#fff7ee" d="M32 3h7v2h-7z" />
    </>
  );
}

function HighSchool() {
  return (
    <>
      <path fill={outline} d="M7 45V22H5v-4h4v-4h27v-4h17v8h5v6h-3v21Z" />
      <path fill="#de805f" d="M11 16h25v2h-2v2H7v-1h4z" />
      <path fill="#f4b07a" d="M9 22h25v21H9z" />
      <path fill={glass} d="M11 24h21v7H11zm0 10h21v7H11z" />
      <path fill={lights} d="M11 24h5v6h-5zm8 10h5v6h-5zm8-10h5v6h-5z" />
      <path fill="#bc6878" d="M16 24h2v18h-2zm9 0h2v18h-2zm11-12h15v31H36z" />
      <path fill="#ffe2ae" d="M38 15h2v12h-2zm5 0h2v12h-2zm5 0h2v12h-2z" />
      <path fill={outline} d="M35 29h18v4H35zm2 4h13v10H37z" />
      <path fill={glass} d="M39 34h4v9h-4zm6 0h3v9h-3z" />
    </>
  );
}

type Stop = {
  year: string;
  title: string;
  internship?: boolean;
  place?: string;
  note: string;
  Building: () => React.ReactNode;
};

const experience: Stop[] = [
  {
    year: "2025", internship: true, title: "Backend Developer", place: "PUSTIKOM UNJ",
    note: "Saya membuat migrasi dan mengatur hak akses di SimRisk. Saya juga membangun fitur pelacakan mitigasi dan unggah bukti.",
    Building: Tower,
  },
  {
    year: "2025", internship: true, title: "Guru Informatika", place: "SMA Negeri 53 Jakarta",
    note: "Saya menyusun materi Informatika dan membimbing siswa memahami logika pemrograman lewat latihan.",
    Building: School,
  },
  {
    year: "2023", title: "UI/UX Designer", place: "Proyek independen",
    note: "Saya merancang prototipe interaktif di Figma agar calon relawan bisa menemukan kegiatan dan mendaftar.",
    Building: Studio,
  },
];

const education: Stop[] = [
  {
    year: "2022–2026", title: "Universitas Negeri Jakarta",
    note: "S1 Pendidikan Teknik Informatika dan Komputer",
    Building: Campus,
  },
  {
    year: "2019–2022", title: "SMA Negeri 85 Jakarta",
    note: "Jurusan IPA / MIPA",
    Building: HighSchool,
  },
];

function Landmark({ Building }: Pick<Stop, "Building">) {
  return (
    <svg viewBox="0 0 64 52" aria-hidden="true" shapeRendering="crispEdges" className={s.landmark}>
      <path fill="#57487d" d="M8 43h48v2h4v3h-5v2H9v-2H4v-3h4z" />
      <Building />
      <path fill="#226066" d="M3 46V35h2v-3h6v3h2v11zm48 0v-7h3v-4h5v3h2v8Z" />
      <path fill="#4cb7a1" d="M3 41v-6h2v-3h6v3H8v5H5v1zm48 3v-5h3v-4h5v3h-3v4h-3v2z" />
      <path fill="#ac8ed6" d="M6 46h52v2H6z" />
      <path className={s.stars} fill="var(--gold)" d="M8 5h1v2h2v1H9v2H8V8H6V7h2zm45 3h1v1h1v1h-1v1h-1v-1h-1V9h1z" />
    </svg>
  );
}

function Route({ stops }: { stops: Stop[] }) {
  return (
    <ol className={s.route}>
      {stops.map(({ year, title, place, note, Building, internship }) => (
        <li key={title}>
          <div className={s.stop}><Landmark Building={Building} /></div>
          <div className={s.copy}>
            <span className={s.year}>{year}{internship && " · Magang"}</span>
            <h3>{title}</h3>
            {place && <strong>{place}</strong>}
            <p>{note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Journey() {
  return (
    <div className={`wrap ${s.journey}`}>
      <section id="pengalaman">
        <h2>Pengalaman</h2>
        <Route stops={experience} />
      </section>
      <section id="pendidikan">
        <h2>Pendidikan</h2>
        <Route stops={education} />
      </section>
    </div>
  );
}
