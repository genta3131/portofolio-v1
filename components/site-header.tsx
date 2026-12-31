"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Pixel } from "./pixels";
import { ThemePicker } from "./theme-picker";
import { useActiveSection } from "./use-active-section";

const links = [
  ["beranda", "Beranda"],
  ["tentang", "Tentang"],
  ["karya", "Proyek"],
  ["pengalaman", "Pengalaman"],
  ["aktivitas", "GitHub"],
  ["kontak", "Kontak"],
];
const ids = links.map(([id]) => id);

export function SiteHeader() {
  const [active] = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const emblem = useRef<HTMLSpanElement>(null);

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
          <span ref={emblem}>
            <Image className="computer" src="/computer.svg" alt="" width={42} height={42} unoptimized />
          </span>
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
            Kontak <Pixel name="arrow" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
