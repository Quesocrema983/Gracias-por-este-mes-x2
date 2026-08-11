"use client";

import { useState, useMemo } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { withBasePath } from "@/lib/utils";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { AchievementDetailModal } from "./AchievementDetailModal";
import { PixelIcon, type IconType } from "./PixelIcon";

type Rarity = "common" | "rare" | "epic" | "legendary";

type Logro = {
  iconType: IconType;
  nameKey: string;
  descKey: string;
  date: string;
  rarity: Rarity;
  photos?: string[]; // rutas de fotos: ["/photos/logro1.png", ...]
};

// === EDITA ESTE ARRAY PARA PERSONALIZAR TUS LOGROS ===
// Para añadir fotos a un logro, añade el campo "photos" con las rutas:
//   photos: ["/photos/foto1.png", "/photos/foto2.png"]
// Las fotos van en la carpeta: public/photos/
const LOGROS: Logro[] = [
  { iconType: "heart", nameKey: "logros.l1_name", descKey: "logros.l1_desc", date: "15.07.2025", rarity: "legendary", photos: [withBasePath("/photos/photo10.png"), withBasePath("/photos/photo37.jpeg"), withBasePath("/photos/photo38.png"), withBasePath("/photos/photo39.jpeg"), withBasePath("/photos/photo40.jpeg"), withBasePath("/photos/photo41.png"), withBasePath("/photos/photo42.png"), withBasePath("/photos/photo43.png"), withBasePath("/photos/photo44.png"), withBasePath("/photos/photo45.png")]},
  { iconType: "speech", nameKey: "logros.l3_name", descKey: "logros.l3_desc", date: "12.06.2026", rarity: "epic", photos: [withBasePath("/photos/photo3.png")]},
  { iconType: "gamepad", nameKey: "logros.l4_name", descKey: "logros.l4_desc", date: "12.06.2026", rarity: "epic", photos: [withBasePath("/photos/photo27.png"), withBasePath("/photos/photo4.png")]},
  { iconType: "farm", nameKey: "logros.l2_name", descKey: "logros.l2_desc", date: "16.06.2026", rarity: "legendary", photos: [withBasePath("/photos/photo47.png"), withBasePath("/photos/photo48.png"), withBasePath("/photos/photo49.png")]},
  { iconType: "gift", nameKey: "logros.l5_name", descKey: "logros.l5_desc", date: "18.06.2026", rarity: "epic", photos: [withBasePath("/photos/photo6.jpeg")]},
  { iconType: "heart", nameKey: "logros.l7_name", descKey: "logros.l7_desc", date: "20.06.2026", rarity: "epic", photos: [withBasePath("/photos/photo1.jpeg"), withBasePath("/photos/photo7.png"), withBasePath("/photos/photo8.png"), withBasePath("/photos/photo9.png")]},
  { iconType: "spark", nameKey: "logros.l8_name", descKey: "logros.l8_desc", date: "22.06.2026", rarity: "legendary", photos: [withBasePath("/photos/photo2.jpeg")]},
  { iconType: "fire", nameKey: "logros.l9_name", descKey: "logros.l9_desc", date: "26.06.2026", rarity: "epic", photos: [withBasePath("/photos/photo50.jpeg")]},
  { iconType: "star", nameKey: "logros.l6_name", descKey: "logros.l6_desc", date: "28.06.2026", rarity: "legendary", photos: [withBasePath("/photos/photo11.jpeg")]},
  { iconType: "gamepad", nameKey: "logros.l11_name", descKey: "logros.l11_desc", date: "30.06.2026", rarity: "legendary", photos: [withBasePath("/photos/photo14.jpeg"), withBasePath("/photos/photo15.jpeg"), withBasePath("/photos/photo23.jpeg")]},
  { iconType: "gift", nameKey: "logros.l12_name", descKey: "logros.l12_desc", date: "22.06.2026", rarity: "rare", photos:[withBasePath("/photos/photo31.png"), withBasePath("/photos/photo33.png"), withBasePath("/photos/photo32.png")]},
  { iconType: "spark", nameKey: "logros.l13_name", descKey: "logros.l13_desc", date: "07.07.2026", rarity: "legendary", photos: [withBasePath("/photos/photo52.png"), withBasePath("/photos/photo53.png")]},
  { iconType: "spark", nameKey: "logros.l14_name", descKey: "logros.l14_desc", date: "12.07.2026", rarity: "legendary", photos: [withBasePath("/photos/photo51.jpeg"), withBasePath("/photos/photo19.png")]},
  { iconType: "spark", nameKey: "logros.l15_name", descKey: "logros.l15_desc", date: "14.07.2026", rarity: "legendary", photos: [withBasePath("/photos/photo46.png")]},
  { iconType: "spark", nameKey: "logros.l16_name", descKey: "logros.l16_desc", date: "16.07.2026", rarity: "legendary" },
  { iconType: "spark", nameKey: "logros.l17_name", descKey: "logros.l17_desc", date: "21.07.2026", rarity: "legendary", photos: [withBasePath("/photos/photo21.jpeg"), withBasePath("/photos/photo22.jpeg"), withBasePath("/photos/photo24.jpeg")]},
  { iconType: "spark", nameKey: "logros.l18_name", descKey: "logros.l18_desc", date: "27.07.2026", rarity: "legendary", photos: [withBasePath("/photos/photo25.png"), withBasePath("/photos/photo26.png"), withBasePath("/photos/photo29.png")]},
  { iconType: "infinity", nameKey: "logros.l10_name", descKey: "logros.l10_desc", date: "\u221e", rarity: "legendary" },
];

export type { Logro };

// posiciones de sparkles alrededor del popup
const SPARKLE_POS = [
  { top: "-8px", left: "10%" },
  { top: "20%", left: "-12px" },
  { top: "-10px", left: "70%" },
  { top: "70%", left: "-10px" },
  { top: "75%", left: "92%" },
  { top: "40%", left: "100%" },
  { top: "-6px", left: "40%" },
];

export function Logros() {
  const t = useT();
  const go = useGame((s) => s.go);
  const { play } = useSounds();
  const [popup, setPopup] = useState<Logro | null>(null);
  const [detail, setDetail] = useState<Logro | null>(null);

  const sparkles = useMemo(
    () => SPARKLE_POS.map((p, i) => ({ ...p, delay: (i * 0.13) % 0.9 })),
    []
  );

  const handleClick = (logro: Logro) => {
    play("achievement");
    setPopup(logro);
    setTimeout(() => setPopup(null), 3200);
  };

  const handleDetail = (logro: Logro) => {
    play("click");
    setDetail(logro);
  };

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("worlds")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("logros.title")}</h2>
      </div>

      <div className="mc-screen-body">
        <div className="mc-logros">
          {LOGROS.map((l, i) => (
            <div
              key={i}
              className="mc-logro"
              onClick={() => handleClick(l)}
              onDoubleClick={() => handleDetail(l)}
              title={`${t("logros.unlocked")} — ${t("logros.detail_title")}`}
            >
              <div className="mc-logro-icon"><PixelIcon type={l.iconType} size={3} /></div>
              <div className="mc-logro-info">
                <span className="mc-logro-name">{t(l.nameKey)}</span>
                <span className="mc-logro-desc">{t(l.descKey)}</span>
              </div>
              <div className="mc-logro-date">{l.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mc-chat-stats">
        <span>{LOGROS.length} / {LOGROS.length}</span>
        <span className="mc-chat-stats-count">100%</span>
      </div>

      {popup && (
        <div className="mc-achievement-popup">
          <div className="mc-sparkles">
            {sparkles.map((s, i) => (
              <span
                key={i}
                className="mc-sparkle"
                style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
              />
            ))}
          </div>
          <div className="mc-achievement-popup-icon"><PixelIcon type="trophy" size={5} /></div>
          <div className="mc-achievement-popup-info">
            <span className="mc-achievement-popup-label">{t("logros.unlocked")}</span>
            <span className="mc-achievement-popup-title">{t(popup.nameKey)}</span>
          </div>
        </div>
      )}

      {detail && (
        <AchievementDetailModal logro={detail} onClose={() => setDetail(null)} />
      )}
    </div>
  );
}
