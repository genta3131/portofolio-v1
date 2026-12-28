"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const snippet = document.querySelector(".snippet pre");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("typing");
        observer.disconnect();
      }
    });
    if (snippet) observer.observe(snippet);

    const query = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const targets = document.querySelectorAll<HTMLElement>(".portrait, .panel, .button, .featured");
    function reset() {
      for (const el of targets) {
        el.style.removeProperty("--dx");
        el.style.removeProperty("--dy");
      }
      document.body.style.removeProperty("--spot");
    }
    function move(e: PointerEvent) {
      if (!query.matches || e.pointerType === "touch") return;
      const bounds = Array.from(targets, el => el.getBoundingClientRect());
      document.body.style.setProperty("--spot", `${e.clientX}px ${e.clientY}px`);
      targets.forEach((el, i) => {
        const rect = bounds[i];
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;
        const inside = Math.abs(x) < .5 && Math.abs(y) < .5;
        el.style.setProperty("--dx", String(inside ? x : 0));
        el.style.setProperty("--dy", String(inside ? y : 0));
      });
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    query.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      query.removeEventListener("change", reset);
      reset();
    };
  }, []);
  return null;
}
