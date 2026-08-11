"use client";

import { useMemo } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";

type Particle = { id: number; left: number; delay: number; duration: number };

export function Death() {
  const t = useT();
  const go = useGame((s) => s.go);

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 3 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="mc-screen mc-death">
      <div className="mc-death-vignette" />
      <div className="mc-death-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="mc-death-particle"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>
      <div style={{ maxWidth: 560, padding: 24, position: "relative", zIndex: 1 }}>
        <h1 className="mc-death-title">{t("death.title")}</h1>
        <div className="mc-death-score">{t("death.score")}</div>
        <div className="mc-death-message">{t("death.message")}</div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <McButton variant="green" onClick={() => go("menu")}>{t("death.respawn")}</McButton>
        </div>
        <div style={{ marginTop: 24, fontSize: 14, color: "#8a5a5a", fontStyle: "italic", textAlign: "center" }}>
          ...pero no te preocupes, el amor es inmortal.
        </div>
      </div>
    </div>
  );
}
