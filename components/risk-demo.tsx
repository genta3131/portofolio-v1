"use client";

import { useState } from "react";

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
    <div className="matrix">
      <div className="matrix-head">
        <strong>Simulasi risiko</strong>
        <output data-level={level(score)}>{score} / 25 · {level(score)}</output>
      </div>
      <div className="cells" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => {
          const x = 1 + i % 5;
          const y = 5 - Math.floor(i / 5);
          return (
            <span key={i} data-level={level(x * y)}
              className={x === chance && y === impact ? "selected" : ""}>
              {x * y}
            </span>
          );
        })}
      </div>
      <label>Kemungkinan
        <input type="range" min="1" max="5" value={chance}
          onChange={e => setChance(e.target.valueAsNumber)} />
        <b aria-hidden="true">{chance}</b>
      </label>
      <label>Dampak
        <input type="range" min="1" max="5" value={impact}
          onChange={e => setImpact(e.target.valueAsNumber)} />
        <b aria-hidden="true">{impact}</b>
      </label>
    </div>
  );
}
