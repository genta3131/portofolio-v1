"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta", hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

function Jakarta() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="jakarta">
      <span className="beacon" aria-hidden="true"/>
      <div className="local-time">Jakarta, ID<time>{time} WIB</time></div>
    </div>
  );
}

const routes = [
  "M700 920 C410 332 1720 -116 2000 248",
  "M920 -32 C630 250 1175 743 1890 690",
];

export function Orbit() {
  return (
    <div className="orbit">
      <div className="earth">
        <svg className="paths" viewBox="0 0 1838 856" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {routes.map((d,i) => (
            <g key={i}>
              <path d={d} stroke="currentColor" strokeOpacity=".32" strokeDasharray={i ? "5 8" : undefined}/>
              <circle r="4" fill="white" style={{ offsetPath: `path("${d}")` }}/>
            </g>
          ))}
        </svg>
        <Jakarta />
      </div>
      <div className="constellation" aria-hidden="true">
        {Array.from({length: 32}, (_, i) =>
          <i key={i} style={{ left: (i * 61.17) % 100 + "%", top: (i * i * 7.3) % 97 + "%", animationDelay: -i * .63 + "s" }} />
        )}
      </div>
    </div>
  );
}
