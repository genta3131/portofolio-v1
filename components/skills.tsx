import { Snippet } from "./snippet";
import {
  siFigma, siGit, siInertia, siLaravel, siMysql,
  siPhp, siReact, siTailwindcss, siTypescript, siVite,
} from "simple-icons";

const groups = [
  { title: "Backend", icons: [siLaravel, siPhp, siMysql], note: "Laravel 12, PHP 8.2, Eloquent ORM dan hak akses dengan Spatie." },
  { title: "Antarmuka", icons: [siReact, siTypescript, siInertia, siTailwindcss], note: "Komponen React yang terhubung ke Laravel melalui Inertia.js." },
  { title: "Alat kerja", icons: [siGit, siVite, siFigma], note: "Kontrol versi, build aplikasi dan prototipe interaktif." },
];

export function Skills() {
  return (
    <section id="keahlian" className="wrap stack">
      <div className="panel toolkit">
        <h2 className="label">01 / Keahlian</h2>
        <dl>
          {groups.map(({ title, icons, note }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd className="tools">
                {icons.map(icon => (
                  <span key={icon.slug}>
                    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                      <path fill="currentColor" d={icon.path} />
                    </svg>
                    {icon.title}
                  </span>
                ))}
              </dd>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Snippet />
    </section>
  );
}
