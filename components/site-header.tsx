"use client";

import { ThemePicker } from "./theme-picker";
import { useActiveSection } from "./use-active-section";

const links = [
  { id: "beranda", label: "Profil", icon: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0" },
  { id: "keahlian", label: "Keahlian", icon: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" },
  { id: "karya", label: "Proyek", icon: "M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18" },
  { id: "pengalaman", label: "Pengalaman", short: "Riwayat", icon: "M9 7V4h6v3M3 7h18v13H3zM3 12q9 4 18 0M12 13v3" },
  { id: "pendidikan", label: "Pendidikan", short: "Kuliah", icon: "M2 9l10-5 10 5-10 5L2 9Zm4 2v6q6 4 12 0v-6m4-2v7" },
  { id: "kontak", label: "Kontak", icon: "M3 5h18v14H3zM3 6l9 7 9-7" },
];
const ids = links.map(({ id }) => id);

export function SiteHeader() {
  const [active] = useActiveSection(ids);

  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#beranda">genta<span>.</span></a>
        <nav aria-label="Navigasi utama">
          {links.map(({ id, label, short, icon }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <svg className="md:hidden" width="21" height="21" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
              </svg>
              {short ? (
                <>
                  <span className="md:hidden">{short}</span>
                  <span className="hidden md:inline">{label}</span>
                </>
              ) : label}
            </a>
          ))}
        </nav>
        <ThemePicker />
      </div>
    </header>
  );
}
