"use client";

import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";

export function F3Overlay() {
  const show = useGame((s) => s.showDebug);
  const t = useT();

  if (!show) return null;

  // días juntos calculados desde el 12.06.2026
  const start = new Date("2026-06-12T00:00:00");
  const now = new Date();
  const days = Math.max(0, Math.floor((now.getTime() - start.getTime()) / 86400000));

  return (
    <div className="mc-debug">
      <p>{t("f3.version")}</p>
      <p><span className="mc-debug-label">{t("f3.fps")}</span></p>
      <p><span className="mc-debug-label">XYZ:</span> 12.08 / ∞ / 0</p>
      <p><span className="mc-debug-label">{t("f3.days")}:</span> {days}</p>
      <p><span className="mc-debug-label">{t("f3.facing")}</span></p>
      <p><span className="mc-debug-label">{t("f3.seed")}</span></p>
      <p><span className="mc-debug-label">{t("f3.biome")}</span></p>
      <p style={{ marginTop: 8, color: "#55ff55" }}>♥ Amor: 100/100</p>
      <p style={{ color: "#ffff55" }}>Ping: 0ms (mismo corazón)</p>
    </div>
  );
}
