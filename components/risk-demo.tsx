"use client";

import { useState } from "react";
import { ChartNoAxesColumn } from "lucide-react";

// Ambang skor mengikuti getRiskLevel pada model IdentifyRisk di SimRisk.
function level(score: number) {
  if (score >= 17) return "Tinggi";
  if (score >= 9) return "Sedang";
  if (score >= 3) return "Rendah";
  return "Sangat rendah";
}

export function RiskDemo() {
  const [chance, setChance] = useState(4);
  const [impact, setImpact] = useState(3);
  const score = chance * impact;
  return (
    <div className="simulation">
      <div className="matrix">
        <div className="matrix-head">
          <ChartNoAxesColumn size={18} strokeWidth={3}/>
          <strong>Simulasi risiko</strong>
          <output data-level={level(score)}>{score} / 25 · {level(score)}</output>
        </div>
        <div className="cells" role="group" aria-label="Pilih kemungkinan dan dampak dengan tombol panah">
          {Array.from({ length: 25 }, (_, i) => {
            const x = 1 + i % 5;
            const y = 5 - Math.floor(i / 5);
            const selected = x === chance && y === impact;
            return (
              <button key={i} type="button" data-level={level(x * y)}
                aria-pressed={selected} tabIndex={selected ? 0 : -1}
                aria-label={`Kemungkinan ${x}, dampak ${y}, skor ${x * y}`}
                onClick={() => { setChance(x); setImpact(y); }}
                onKeyDown={event => {
                  const next = {
                    ArrowLeft: x > 1 ? i - 1 : i,
                    ArrowRight: x < 5 ? i + 1 : i,
                    ArrowUp: y < 5 ? i - 5 : i,
                    ArrowDown: y > 1 ? i + 5 : i,
                  } as Record<string, number>;
                  if (!(event.key in next)) return;
                  event.preventDefault();
                  const cell = event.currentTarget.parentElement?.children[next[event.key]] as HTMLButtonElement;
                  cell.focus();
                  cell.click();
                }}>
                {x * y}
              </button>
            );
          })}
        </div>
        <p className="matrix-hint">Pilih kotak atau geser untuk mencoba.</p>
        <div className="sliders">
          <label>Kemungkinan
            <b aria-hidden="true">{chance}</b>
            <input type="range" min="1" max="5" value={chance}
              onChange={e => setChance(e.target.valueAsNumber)} />
          </label>
          <label>Dampak
            <b aria-hidden="true">{impact}</b>
            <input type="range" min="1" max="5" value={impact}
              onChange={e => setImpact(e.target.valueAsNumber)} />
          </label>
        </div>
      </div>
    </div>
  );
}
