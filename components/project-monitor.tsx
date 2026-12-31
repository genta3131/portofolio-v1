"use client";

import { useState } from "react";
import { RiskDemo } from "./risk-demo";
import { RiskMap } from "./risk-map";

export function ProjectMonitor() {
  const [map, setMap] = useState(false);
  return (
    <div className="workstation">
      <div className="monitor">
        <div className="monitor-body">
          <div className="views" role="group" aria-label="Tampilan SimRisk">
            <button type="button" aria-pressed={!map} onClick={() => setMap(false)}>Simulasi</button>
            <button type="button" aria-pressed={map} onClick={() => setMap(true)}>Peta risiko</button>
          </div>
          <div hidden={map}>
            <RiskDemo />
            <p>Pilih kotak atau geser nilai untuk menghitung skor.</p>
          </div>
          <div hidden={!map}><RiskMap /></div>
        </div>
        <div className="monitor-bezel" aria-hidden="true"><i/>SimRisk<i/></div>
      </div>
      <div className="stand" aria-hidden="true"/>
    </div>
  );
}
