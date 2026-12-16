"use client";
import { useRef } from "react";
import { useActiveSection } from "./use-active-section";

import { ThemePicker } from "./theme-picker";

const links = [
  ["beranda", "Profil"],
  ["karya", "Proyek"],
  ["pengalaman", "Pengalaman"],
  ["keahlian", "Keahlian"],
  ["kontak", "Kontak"],
];
const ids = links.map(([id]) => id);

export function SiteHeader() {
  const [active] = useActiveSection(ids);
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  const navigation = (
    <nav aria-label="Navigasi utama">
      {links.map(([id, label]) => (
        <a key={id} href={`#${id}`} onClick={closeMenu}
          aria-current={active === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );

  return (
    <header onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        closeMenu();
        menu.current.querySelector("summary")?.focus();
      }
    }}>
      <div className="wrap bar">
        <a className="logo" href="#beranda" onClick={closeMenu}>genta<span>.</span></a>
        <div className="hidden md:block">{navigation}</div>
        <ThemePicker />
        <details ref={menu} className="md:hidden" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}>
          <summary>Menu <span aria-hidden="true">☰</span></summary>
          {navigation}
        </details>
      </div>
    </header>
  );
}
