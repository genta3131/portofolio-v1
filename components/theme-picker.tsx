"use client";

import { useEffect } from "react";

function syncThemeColor() {
  const light = document.documentElement.dataset.theme === "light";
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", light ? "#fafcf9" : "#091412");
}

function toggleTheme() {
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

export function ThemePicker() {
  useEffect(syncThemeColor, []);

  return (
    <button type="button" className="theme-picker" onClick={toggleTheme}>
      <span className="sun">
        <span className="sr-only">Aktifkan mode terang</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </svg>
      </span>
      <span className="moon">
        <span className="sr-only">Aktifkan mode gelap</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
        </svg>
      </span>
    </button>
  );
}
