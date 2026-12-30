import { siFigma, siGit, siInertia, siLaravel, siMysql, siPhp, siReact, siTailwindcss, siTypescript, siVite } from "simple-icons";

const icons = [siLaravel, siPhp, siMysql, siReact, siTypescript, siInertia, siTailwindcss, siGit, siVite, siFigma];

export function Skills() {
  return (
    <div id="keahlian">
      <h3>Teknologi &amp; alat kerja</h3>
      <ul className="tools">
        {icons.map(icon => (
          <li key={icon.slug}>
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
              <path fill="currentColor" d={icon.path} />
            </svg>
            {icon.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
