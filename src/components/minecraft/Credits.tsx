"use client";

import { useMemo } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { PixelIcon } from "./PixelIcon";

const HEART_EMOJIS = ["❤", "♥", "💖", "💗", "💜", "💕"];

export function Credits() {
  const t = useT();
  const go = useGame((s) => s.go);

  const hearts = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 4,
        size: 14 + Math.random() * 16,
        
      })),
    []
  );

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("menu.credits")}</h2>
      </div>

      <div className="mc-credits">
        <div className="mc-credits-heart-rain" aria-hidden="true">
          {hearts.map((h) => (
            <span
              key={h.id}
              style={{
                left: `${h.left}%`,
                animationDelay: `${h.delay}s`,
                animationDuration: `${h.duration}s`,
              }}
            >
              <PixelIcon type="heart" size={3} />
            </span>
          ))}
        </div>

        <div className="mc-credits-content">
          <h1>Minecraft 12.08</h1>
          <h2>(con mucho amor)</h2>

          <div className="mc-credits-section">{t("credits.programming_title")}</div>
          <p>{t("credits.programming")}</p>

          <div className="mc-credits-section">{t("credits.design_title")}</div>
          <p>{t("credits.design")}</p>

          <div className="mc-credits-section">{t("credits.qa_title")}</div>
          <p>{t("credits.qa")}</p>

          <div className="mc-credits-section">{t("credits.music_title")}</div>
          <p>{t("credits.music")}</p>

          <div className="mc-credits-section">{t("credits.special_title")}</div>
          <p>{t("credits.special1")}</p>
          <p>{t("credits.special2")}</p>
          <p>{t("credits.special3")}</p>

          <div className="mc-credits-section">{t("credits.dedication_title")}</div>
          <p>{t("credits.dedication")}</p>
          <p>{t("credits.dedication2")}</p>

          <p className="mc-credits-end">{t("credits.end")}</p>
          <p className="mc-credits-typewriter-line">{t("credits.heart_finale")}</p>

          <p style={{ marginTop: 60, fontSize: 16, color: "#666" }}>
            Minecraft 12.08 (con mucho amor)
          </p>
          <p style={{ fontSize: 14, color: "#444", marginTop: 6 }}>
            {t("menu.copyright")}
          </p>
        </div>
      </div>
    </div>
  );
}
