"use client";

import { useEffect, useRef, useState } from "react";
import { MoveHorizontal, RotateCcw, X } from "lucide-react";
import { createModel, view } from "./server-model";

const layers = [
  ["API", "Menerima permintaan dan memeriksa format data."],
  ["Server", "Menjalankan aturan aplikasi dan memeriksa hak akses."],
  ["Database", "Menyimpan dan mengambil data yang diminta server."],
];
const wires = [
  "M-25 410l105-49 68 32 59-28",
  "M-30 516l122-58 48 23 112-53",
  "M30 617l145-69v-36l108-51",
  "M234 645v-62l76-36",
  "M388 519l104 50v29l100 48",
  "M428 479l140 67 60-29 128 62",
  "M472 436l105 50 98-47h112",
  "M510 392l97 46 77-36v-34l91-43",
];

function GuideLines() {
  return (
    <svg className="guide-lines" viewBox="0 0 720 640" fill="none" aria-hidden="true">
      <g stroke="currentColor">
        <g opacity=".43" strokeDasharray="3 6">
          <path d="M359 8V625M137 116V485M584 118V526M43 315H695M122 196 393 61l234 111M68 461l300 143 293-141"/>
          <ellipse cx="360" cy="455" rx="305" ry="134"/>
        </g>
        <path d="m99 430 259-121 270 127-265 128Z" opacity=".68"/>
        <path d="M146 460 414 332M277 523 553 392M606 466 357 350M467 522 208 399" opacity=".35"/>
        {wires.map((d,i) => (
          <g key={d}>
            <path d={d} opacity=".55"/>
            <path d={d} className="impulse" pathLength="100" style={{animationDelay: -1.35*i+"s"}}/>
          </g>
        ))}
        {[[92,458],[175,548],[628,517],[607,438],[492,598],[140,481],[675,439],[234,583],[80,361]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="3.5" fill="var(--ink)" strokeWidth="2"/>
        )}
        <path opacity=".67" d="M125 67h14m-7-7v14M557 60h16m-8-8v16M617 214h14m-7-7v14M67 277h14m-7-7v14M350 589h18m-9-9v18"/>
      </g>
    </svg>
  );
}

export function Blueprint() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const angle = useRef(view.initialAngle);
  const [selected, setSelected] = useState(-1);
  const active = useRef(-1);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const el = canvas.current!;
    const paint = createModel(el);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const start = performance.now();
    let frame = 0;
    const draw = () => {
      frame = 0;
      const progress = motion.matches ? Math.min(1, (performance.now()-start)/850) : 1;
      const ease = (1-progress)**3;
      // The poster is the first frame of this projection (23°, 70 units apart).
      paint(angle.current - 12*ease, 130 - 60*ease, active.current);
      if (!el.hasAttribute("data-ready")) el.setAttribute("data-ready", "");
      if (progress < 1) frame = requestAnimationFrame(draw);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    redraw.current = queue;
    const observer = new ResizeObserver(queue);
    observer.observe(el);
    queue();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  function pick(layer: number) {
    active.current = layer;
    setSelected(layer);
    redraw.current();
  }
  function rotate(value: number) {
    angle.current = value;
    redraw.current();
  }
  function reset() {
    pick(-1);
    rotate(view.initialAngle);
  }

  return (
    <div className="blueprint" onKeyDown={e => { if (e.key === "Escape") pick(-1); }}>
      <div className="model">
        <GuideLines />
        <canvas ref={canvas} width={720} height={640} role="img" tabIndex={0}
          aria-label="Model server 3D. Geser atau gunakan panah kiri dan kanan untuk memutar. Home untuk mengatur ulang."
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, angle: angle.current };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => {
            if (!drag.current || !e.isPrimary) return;
            rotate(drag.current.angle - (e.clientX-drag.current.x)*240/e.currentTarget.clientWidth);
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={e => {
            if (!["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) return;
            e.preventDefault();
            if (e.key === "Home") reset();
            else rotate(angle.current + (e.key === "ArrowLeft" ? 15 : -15));
          }} />
        <svg className="annotations" viewBox="0 0 720 640" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M93 99H162L236 162M633 276H589L520 335M102 520H165L233 452"/>
          {[[236,162],[520,335],[233,452]].map(([x,y]) =>
            <g key={x}><circle cx={x} cy={y} r="8" fill="#04162c"/><circle cx={x} cy={y} r="3.8" fill="currentColor"/></g>
          )}
        </svg>
        {layers.map(([label], i) =>
          <button type="button" className={`layer layer-${i}`} key={label} aria-pressed={selected===i}
            onClick={() => pick(selected===i ? -1 : i)}>{label}</button>
        )}
      </div>
      <div className="model-control" aria-live="polite">
        {selected < 0 ? (
          <>
            <MoveHorizontal size={16}/> Seret untuk memutar
            <button type="button" aria-label="Atur ulang model server" onClick={reset}><RotateCcw size={15}/></button>
          </>
        ) : (
          <>
            <span>{layers[selected][1]}</span>
            <button type="button" aria-label="Tutup detail lapisan" onClick={() => pick(-1)}><X size={17}/></button>
          </>
        )}
      </div>
    </div>
  );
}
