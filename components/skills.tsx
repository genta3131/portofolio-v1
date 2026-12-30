import { siFigma, siGit, siInertia, siLaravel, siMysql, siPhp, siReact, siTailwindcss, siTypescript, siVite } from "simple-icons";

const icons = [siLaravel, siPhp, siMysql, siReact, siTypescript, siTailwindcss, siGit, siFigma, siInertia, siVite];

export function Skills() {
  return (
    <section className="ticker" id="keahlian" aria-label="Teknologi dan alat kerja">
      {[false, true].map(copy => (
        <ul key={String(copy)} aria-hidden={copy}>
          {icons.map(icon => (
            <li key={icon.slug}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={icon.path} /></svg>
              {icon.title}
              <span aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.3"><path d="M12 0v24M0 12h24M3.5 3.5l17 17M3.5 20.5l17-17"/></svg></span>
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
