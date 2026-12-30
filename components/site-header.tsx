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
  const emblem = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const bar = header.current;
    const icon = emblem.current;
    const scroll = () => {
      const y = Math.max(0, window.scrollY);
      bar?.classList.toggle("scrolled", y > 24);
      icon?.style.setProperty("--emblem-angle", `${y / 4}deg`);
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
          <svg ref={emblem} viewBox="0 0 40 42" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 2 38 12 20 22 2 12Z M2 20l18 10 18-10M2 28l18 10 18-10"/>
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
          <a className="contact-link" href="#kontak" aria-current={active === "kontak" ? "location" : undefined} onClick={() => setOpen(false)}>
            Hubungi saya <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
