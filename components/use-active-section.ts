"use client";

import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const compute = () => {
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const mid = Math.min(window.innerHeight * 0.45, inset + 120);
      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }

      // Short sections can share the same scroll position at the end of the page.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const target = window.location.hash.slice(1);
        const top = document.getElementById(target)?.getBoundingClientRect().top;
        current = ids.includes(target) && top !== undefined && top >= inset - 2
          ? target
          : ids[ids.length - 1] ?? current;
      }
      setActive(current);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    window.addEventListener("hashchange", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
      window.removeEventListener("hashchange", compute);
    };
  }, [ids]);

  return [active, setActive] as const;
}
