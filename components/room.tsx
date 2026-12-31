"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pixel } from "./pixels";
import { toggleTheme } from "./theme-picker";
import { weather } from "./weather";

export function Room() {
  const room = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [hearts, setHearts] = useState(0);

  useEffect(() => {
    if (!hearts) return;
    const timer = window.setTimeout(() => setHearts(0),1500);
    return () => window.clearTimeout(timer);
  }, [hearts]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const el = room.current!;
    const hero = document.getElementById("beranda")!;
    const canvas = sky.current!;
    const skyline = city.current!;
    const render = weather(canvas);
    if (paused) root.dataset.still = "true";
    let frame = 0, last = 0, x = 0, y = 0;
    let active = false;

    function draw(now: number) {
      if (now-last > 1000/30) {
        last = now;
        render(now/1000,root.dataset.theme === "light");
      }
      frame = requestAnimationFrame(draw);
    }
    function update() {
      if (!active || paused) return;
      const progress = Math.min(1,Math.max(0,window.scrollY/hero.offsetHeight));
      // Keep the distant skyline steadier than the desk as the camera moves.
      skyline.style.transform = `translate3d(${-x*1.3}px,${-y}px,0) scale(1.064)`;
      el.style.transform = `translate3d(${x}px,${y}px,0) scale(${1.018+progress*.19})`;
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x = (event.clientX/window.innerWidth - .5)*-16;
      y = (event.clientY/window.innerHeight - .5)*-10;
      update();
    }
    function reset() { x = y = 0; update(); }
    const visible = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (active && !paused) {
        frame = requestAnimationFrame(draw);
        update();
      }
    });
    visible.observe(hero);
    if (!paused) {
      hero.addEventListener("pointermove",move);
      hero.addEventListener("pointerleave",reset);
      window.addEventListener("scroll",update,{ passive: true });
    }

    return () => {
      delete root.dataset.still;
      window.removeEventListener("scroll",update);
      hero.removeEventListener("pointermove",move);
      hero.removeEventListener("pointerleave",reset);
      visible.disconnect();
      cancelAnimationFrame(frame);
      canvas.getContext("2d")?.clearRect(0,0,768,512);
      el.style.removeProperty("transform");
      skyline.style.removeProperty("transform");
    };
  }, [paused]);

  return (
    <>
      <div className="scene">
        <div className="room" ref={room}>
          <Image src="/room-night.webp" alt="" className="night" width={1536} height={1024} preload unoptimized />
          <Image src="/room-day.webp" alt="" className="day" width={1536} height={1024} loading="eager" unoptimized />
          <div className="window" aria-hidden="true">
            <div className="city" ref={city}>
              <canvas ref={sky} width={768} height={512} />
              <span className="glimmer"><Pixel name="spark" /></span>
            </div>
          </div>
          <a className="hotspot screen" href="#karya" aria-label="Buka proyek di monitor" title="Lihat proyek" />
          <button className="hotspot lamp" type="button" onClick={toggleTheme}
            aria-label="Ganti suasana siang atau malam" title="Ganti suasana" />
          <button className="hotspot cat" type="button" onClick={() => setHearts(n=>n+1)}
            title="Elus kucing" aria-label="Elus kucing">
            {hearts > 0 && <span key={hearts} className="hearts" aria-hidden="true">♥</span>}
            <span className="zzz" aria-hidden="true">z<span>z</span></span>
          </button>
        </div>
      </div>
      <button type="button" className="still" aria-label={paused ? "Putar animasi" : "Jeda animasi"}
        title={paused ? "Putar animasi" : "Jeda animasi"} onClick={() => setPaused(!paused)}>
        <Pixel name={paused ? "play" : "pause"} size={17}/>
      </button>
    </>
  );
}
