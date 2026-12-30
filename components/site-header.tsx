"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemePicker } from "./theme-picker";
import { useActiveSection } from "./use-active-section";

const links = [
  ["beranda", "Beranda"],
  ["tentang", "Tentang"],
  ["karya", "Proyek"],
  ["pengalaman", "Pengalaman"],
  ["kontak", "Kontak"],
];
const ids = links.map(([id]) => id);

export function SiteHeader() {
  const [active] = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const planet = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const bar = header.current;
    const icon = planet.current;
    const scroll = () => {
      const y = Math.max(0, window.scrollY);
      bar?.classList.toggle("scrolled", y > 24);
      icon?.style.setProperty("--planet-angle", `${y / 4}deg`);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header ref={header} data-open={open}>
      <div className="wrap bar">
        <a className="brand" href="#beranda" onClick={() => setOpen(false)} aria-label="Genta, beranda">
          <svg ref={planet} viewBox="0 0 50 44" aria-hidden="true">
            <g transform="rotate(-34 25 22)">
              <circle cx="25" cy="22" r="14" fill="none" stroke="currentColor" strokeWidth="5.5" />
              <path fill="var(--accent)" d="M10 17C-6 18-11 31 24 31C59 31 55 18 40 17L41 19C54 24 36 26 24 26C12 26-4 24 9 19Z" />
              <circle cx="44" cy="10" r="2.5" fill="var(--accent)" />
            </g>
          </svg>
          <span>Genta<span>.</span></span>
        </a>
        <button className="menu" type="button" ref={menu} aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav aria-label="Navigasi utama" id="navigation">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="utilities">
          <ThemePicker />
          <a className="contact-link" href="#kontak" onClick={() => setOpen(false)}>
            Hubungi saya <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
