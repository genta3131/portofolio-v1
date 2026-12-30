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
  const mark = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const bar = header.current;
    const icon = mark.current;
    const scroll = () => {
      const y = Math.max(0, window.scrollY);
      bar?.classList.toggle("scrolled", y > 24);
      icon?.style.setProperty("--mark-angle", `${y / 4}deg`);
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
          <svg ref={mark} viewBox="0 0 40 40" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) =>
              <path key={i} d="M17 0h6v40h-6z" transform={`rotate(${i * 30} 20 20)`} />
            )}
          </svg>
          <span>genta.</span>
        </a>
        <button className="menu" type="button" ref={menu} aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav aria-label="Navigasi utama" id="navigation">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
              <svg viewBox="0 0 100 9" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 7Q46 -1 98 5" fill="none" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </a>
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
