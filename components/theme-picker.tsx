"use client";

import { useEffect, useRef } from "react";

export function ThemePicker() {
  const picker = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    const updateColor = () => {
      const meta = document.querySelector('meta[name="theme-color"]');
      meta?.setAttribute("content", getComputedStyle(root).colorScheme === "light" ? "#fafcf9" : "#091412");
    };

    if (picker.current) picker.current.value = root.dataset.theme ?? "dark";
    updateColor();
    scheme.addEventListener("change", updateColor);
    const observer = new MutationObserver(updateColor);
    observer.observe(root, { attributeFilter: ["data-theme"] });
    return () => {
      scheme.removeEventListener("change", updateColor);
      observer.disconnect();
    };
  }, []);

  return (
    <label className="theme-picker">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
      </svg>
      <select aria-label="Tema tampilan" ref={picker} defaultValue="dark"
        onChange={(event) => {
          const theme = event.currentTarget.value;
          document.documentElement.dataset.theme = theme;
          try {
            localStorage.setItem("portfolio-theme", theme);
          } catch {
            // Tetap terapkan tema jika penyimpanan browser diblokir.
          }
        }}>
        <option value="dark">Gelap</option>
        <option value="light">Terang</option>
        <option value="system">Sistem</option>
      </select>
    </label>
  );
}
