"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion() {
  const boot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(boot.current, { scaleX: 1, duration: .8, ease: "power2.out", onComplete() {
        gsap.set(boot.current, { opacity: 0 });
      }});
      const flow = document.querySelector(".data-flow");
      if (!flow) return;
      const nodes = gsap.utils.toArray<HTMLElement>(".flow-node",flow);
      const packet = gsap.timeline({
        scrollTrigger: {
          trigger: flow, start: "top 85%", end: "bottom 35%", scrub: .25,
        },
      });
      packet.fromTo(".packet", { left: "0%" }, { left: "100%", duration: 1, ease: "none" });
      nodes.forEach((node, i) => {
        packet.to(node, { "--light": 1, duration: .1 }, i * .45);
      });
    });
    return () => media.revert();
  }, []);
  return <div className="boot" ref={boot} aria-hidden="true"/>;
}
