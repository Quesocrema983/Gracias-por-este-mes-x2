"use client";

import { useMemo } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";

const TIPS = [
  "Consejo: presiona F3 para ver las coordenadas de tu corazón.",
  "Consejo: ella encontró esta versión de ti.",
  "Consejo: nunca dejes de buscar flores.",
  "Consejo: dos meses y contando.",
  "Consejo: el amor es el mejor encantamiento.",
  "Consejo: nunca subestimes un te amo a las 3am.",
  "Consejo: la semilla de este mundo es 1208.",
  "Consejo: la render distance es infinita cuando están juntos.",
];

export function Transition() {
  const transitioning = useGame((s) => s.transitioning);
  const t = useT();

  // tip aleatorio cada vez que arranca una transición
  const tip = useMemo(
    () => TIPS[Math.floor(Math.random() * TIPS.length)],
    [transitioning]
  );

  if (!transitioning) return null;

  return (
    <div className="mc-transition">
      <div style={{ fontFamily: "var(--font-press-start)", fontSize: 14, color: "#fff", textShadow: "2px 2px 0 #000" }}>
        {t("loading.preparing")}
      </div>
      <div className="mc-load-bar-bg">
        <div className="mc-load-bar-fill mc-load-anim" />
      </div>
      <div style={{ fontSize: 14, color: "#888", maxWidth: 360, textAlign: "center" }}>{tip}</div>
      <style>{`
        .mc-load-anim {
          width: 0% !important;
          animation: mc-load-grow 0.9s ease-out forwards;
        }
        @keyframes mc-load-grow {
          0% { width: 0%; }
          60% { width: 75%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
