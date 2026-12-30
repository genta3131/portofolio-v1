import { SquareCode } from "lucide-react";
import {
  siFigma, siGit, siInertia, siLaravel, siMysql,
  siPhp, siReact, siTailwindcss, siTypescript, siVite,
} from "simple-icons";
import "./skills.css";

const groups = [
  { title: "Backend", icons: [siLaravel, siPhp, siMysql] },
  { title: "Antarmuka", icons: [siReact, siTypescript, siInertia, siTailwindcss] },
  { title: "Alat kerja", icons: [siGit, siVite, siFigma] },
];

export function Skills() {
  return (
    <div className="tech-map" id="keahlian">
      <dl className="tech-circuit" aria-label="Keahlian teknologi">
        {groups.map(({ title, icons }) => (
          <div key={title} className="tech-lane">
            <dt>{title}</dt>
            <dd>
              {title === "Antarmuka" && (
                <span className="tech-hub" aria-hidden="true">
                  <SquareCode strokeWidth={1.5} />
                </span>
              )}
              <ul>
                {icons.map(icon => (
                  <li key={icon.slug}>
                    <span className="tech-chip">
                      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                        <path fill={`#${icon.hex}`} d={icon.path} />
                      </svg>
                    </span>
                    <span className="tech-name">{icon.title}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
