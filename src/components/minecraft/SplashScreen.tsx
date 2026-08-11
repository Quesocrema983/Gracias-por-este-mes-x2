"use client";

import { useEffect, useState } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { useSounds } from "@/hooks/useSounds";

const TIPS = [
  "Cargando corazones...",
  "Generando mundo...",
  "Cargando recuerdos...",
  "Plantando flores...",
  "Construyendo granjas...",
  "Escribiendo carta...",
  "Desbloqueando logros...",
  "Casi listo...",
];

export function SplashScreen() {
  const go = useGame((s) => s.go);
  const t = useT();
  const { startAmbient } = useSounds();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          startAmbient();
          go("menu");
        }, 450);
      }
      setProgress(Math.min(100, p));
    }, 180);
    return () => clearInterval(interval);
  }, [go, startAmbient]);

  const tipIndex = Math.min(TIPS.length - 1, Math.floor(progress / (100 / TIPS.length)));

  return (
    <div className="mc-screen mc-splash-load">
      <div className="mc-pixel-heart" aria-hidden="true" />
      <div className="mc-splash-load-logo" style={{ marginTop: 18 }}>MINECRAFT</div>
      <div className="mc-splash-load-logo" style={{ fontSize: "14px", color: "#ffff00" }}>
        12.08
      </div>
      <div className="mc-load-bar-bg">
        <div className="mc-load-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="mc-load-text">{t("loading.preparing")}</div>
      <div className="mc-load-text" style={{ color: "#777", fontSize: "14px" }}>
        {TIPS[tipIndex]}
      </div>
    </div>
  );
}
