"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const orbit = document.querySelector<HTMLElement>(".orbit");
    if (!hero || !orbit) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    function parallax(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      orbit?.style.setProperty("--x", (event.clientX / innerWidth - .5) * 22 + "px");
      orbit?.style.setProperty("--y", (event.clientY / innerHeight - .5) * 16 + "px");
    }
    function reset() {
      orbit?.style.removeProperty("--x");
      orbit?.style.removeProperty("--y");
    }
    hero.addEventListener("pointermove", parallax);
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      hero.removeEventListener("pointermove", parallax);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return null;
}
