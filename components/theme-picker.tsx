"use client";

import { Pixel } from "./pixels";
import { useEffect } from "react";

function syncThemeColor() {
  const light = document.documentElement.dataset.theme === "light";
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", light ? "#faf5ec" : "#0b0a1d");
}

function applyTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  syncThemeColor();
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Tema tetap berlaku di halaman ini jika penyimpanan diblokir.
  }
}

export function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
  if (!document.startViewTransition || document.documentElement.dataset.still || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme();
    return;
  }
  const rect = event.currentTarget.getBoundingClientRect();
  const origin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
  const transition = document.startViewTransition(applyTheme);
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${origin})`, `circle(150% at ${origin})`] },
      { duration: 530, easing: "ease-out", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => { /* Peralihan sebelumnya terhenti jika tema diganti lagi. */ });
}

export function ThemePicker() {
  useEffect(syncThemeColor, []);

  return (
    <button type="button" className="theme-picker" onClick={toggleTheme}>
      <span className="sun">
        <span className="sr-only">Aktifkan mode terang</span>
        <Pixel name="sun" size={23}/>
      </span>
      <span className="moon">
        <span className="sr-only">Aktifkan mode gelap</span>
        <Pixel name="moon" size={23}/>
      </span>
    </button>
  );
}
