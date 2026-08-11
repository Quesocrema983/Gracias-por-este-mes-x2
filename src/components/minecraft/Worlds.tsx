"use client";

import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon, type IconType } from "./PixelIcon";

type WorldId = "recuerdos" | "logros" | "carta";

export function Worlds() {
  const t = useT();
  const selectedWorld = useGame((s) => s.selectedWorld);
  const selectWorld = useGame((s) => s.selectWorld);
  const go = useGame((s) => s.go);
  const { play } = useSounds();

  const worlds: {
    id: WorldId;
    iconType: IconType;
    name: string;
    desc: string;
    loreKey: string;
    itemsKey: string;
  }[] = [
    { id: "recuerdos", iconType: "note", name: t("worlds.recuerdos"), desc: t("worlds.recuerdos_desc"), loreKey: "world.preview_lore_recuerdos", itemsKey: "world.preview_items_recuerdos" },
    { id: "logros", iconType: "trophy", name: t("worlds.logros"), desc: t("worlds.logros_desc"), loreKey: "world.preview_lore_logros", itemsKey: "world.preview_items_logros" },
    { id: "carta", iconType: "book", name: t("worlds.carta"), desc: t("worlds.carta_desc"), loreKey: "world.preview_lore_carta", itemsKey: "world.preview_items_carta" },
  ];

  const selected = worlds.find((w) => w.id === selectedWorld) || null;

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("worlds.title")}</h2>
      </div>

      <div className="mc-screen-body mc-worlds-layout">
        <div className="mc-worlds">
          {worlds.map((w) => (
            <div
              key={w.id}
              className={`mc-world ${selectedWorld === w.id ? "selected" : ""}`}
              onClick={() => { play("click"); selectWorld(w.id); }}
              onMouseEnter={() => play("hover")}
              onDoubleClick={() => { selectWorld(w.id); go(w.id); }}
            >
              <div className="mc-world-icon"><PixelIcon type={w.iconType} size={3} /></div>
              <div className="mc-world-info">
                <span className="mc-world-name">{w.name}</span>
                <span className="mc-world-seed">Seed: 1208</span>
                <span className="mc-world-mode">{t("worlds.mode")}</span>
              </div>
              <span style={{ fontSize: 13, color: "#777" }}>{w.desc}</span>
            </div>
          ))}
        </div>

        {/* Panel de vista previa */}
        <div className={`mc-world-preview ${selected ? "visible" : ""}`}>
          {selected ? (
            <>
              <div className="mc-world-preview-header">
                <span className="mc-world-preview-title">{t("world.preview_title")}</span>
              </div>
              <div className="mc-world-preview-icon-big"><PixelIcon type={selected.iconType} size={6} /></div>
              <div className="mc-world-preview-name">{selected.name}</div>
              <div className="mc-world-preview-lore">{t(selected.loreKey)}</div>
              <div className="mc-world-preview-stats">
                <div className="mc-world-preview-stat">
                  <span className="mc-world-preview-stat-label">{t("world.preview_items")}</span>
                  <span className="mc-world-preview-stat-value">{t(selected.itemsKey)}</span>
                </div>
                <div className="mc-world-preview-stat">
                  <span className="mc-world-preview-stat-label">{t("world.preview_difficulty")}</span>
                  <span className="mc-world-preview-stat-value mc-text-gold">
                    <PixelIcon type="heart" size={2} /> {t("options.diff_extreme")}
                  </span>
                </div>
                <div className="mc-world-preview-stat">
                  <span className="mc-world-preview-stat-label">{t("world.preview_playtime")}</span>
                  <span className="mc-world-preview-stat-value">{t("world.preview_playtime_value")}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="mc-world-preview-empty">
              <PixelIcon type="globe" size={5} className="mc-preview-empty-icon" />
              <span style={{ fontSize: 16, color: "#666" }}>{t("worlds.title")}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mc-worlds-actions">
        <McButton
          variant="green"
          disabled={!selectedWorld}
          onClick={() => selectedWorld && go(selectedWorld)}
        >
          {t("worlds.play")}
        </McButton>
        <McButton onClick={() => go("menu")}>{t("worlds.cancel")}</McButton>
      </div>
    </div>
  );
}
