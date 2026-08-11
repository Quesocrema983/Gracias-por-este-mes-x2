"use client";

import { useMemo, useState } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { RECUERDOS, FINAL_MSG, getOnThisDay, getRecuerdosForDate, type Recuerdo } from "@/lib/recuerdos-data";
import { PixelIcon } from "./PixelIcon";

export function Recuerdos() {
  const t = useT();
  const go = useGame((s) => s.go);
  const favorites = useGame((s) => s.favorites);
  const toggleFavorite = useGame((s) => s.toggleFavorite);
  const pushToast = useGame((s) => s.pushToast);
  const dateFilter = useGame((s) => s.recuerdosDateFilter);
  const setDateFilter = useGame((s) => s.setRecuerdosDateFilter);
  const { play } = useSounds();
  const [manualFilter, setManualFilter] = useState<"all" | "favorites" | "today">("all");

  // Si hay un dateFilter desde el calendario, tiene prioridad sobre el filtro manual
  const filter = dateFilter ? "date" : manualFilter;

  const onThisDay = useMemo(() => getOnThisDay(), []);
  const dateFiltered = useMemo(
    () => (dateFilter ? getRecuerdosForDate(dateFilter) : []),
    [dateFilter]
  );

  // Agrupar recuerdos por fecha (respetando el filtro)
  const groups = useMemo(() => {
    let source: Recuerdo[];
    if (filter === "favorites") {
      source = RECUERDOS.filter((r) => favorites.includes(r.id));
    } else if (filter === "today") {
      source = onThisDay;
    } else if (filter === "date" && dateFilter) {
      source = dateFiltered;
    } else {
      source = RECUERDOS;
    }
    const map = new Map<string, Recuerdo[]>();
    for (const r of source) {
      if (!map.has(r.date)) map.set(r.date, []);
      map.get(r.date)!.push(r);
    }
    return Array.from(map.entries());
  }, [filter, favorites, onThisDay, dateFilter, dateFiltered]);

  const totalShown = groups.reduce((acc, [, items]) => acc + items.length, 0);
  const favCount = favorites.filter((id) => RECUERDOS.some((r) => r.id === id)).length;

  const handleStar = (r: Recuerdo) => {
    const willAdd = !favorites.includes(r.id);
    toggleFavorite(r.id);
    play("click");
    pushToast(willAdd ? t("recuerdos.favorited") : t("recuerdos.unfavorited"));
  };

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("worlds")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("recuerdos.title")}</h2>
        <div className="mc-recuerdos-filter">
          <button
            className={`mc-filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => { play("click"); setManualFilter("all"); setDateFilter(null); }}
          >
            {t("recuerdos.all")} ({RECUERDOS.length})
          </button>
          <button
            className={`mc-filter-btn ${filter === "today" ? "active" : ""}`}
            onClick={() => { play("click"); setManualFilter("today"); setDateFilter(null); }}
          >
            {t("recuerdos.on_this_day")} ({onThisDay.length})
          </button>
          {filter === "date" && dateFilter && (
            <button
              className="mc-filter-btn active mc-filter-date"
              onClick={() => { play("click"); setManualFilter("all"); setDateFilter(null); }}
            >
              🗓 {dateFilter} ({dateFiltered.length}) ✕
            </button>
          )}
          <button
            className={`mc-filter-btn ${filter === "favorites" ? "active" : ""}`}
            onClick={() => { play("click"); setManualFilter("favorites"); setDateFilter(null); }}
          >
            ★ {t("recuerdos.favorites")} ({favCount})
          </button>
        </div>
      </div>

      <div className="mc-screen-body">
        <div className="mc-chat">
          {totalShown === 0 ? (
            <div className="mc-chat-empty">
              <span style={{ fontSize: 40, opacity: 0.4 }}>
                
              </span>
              <span style={{ fontSize: 16, color: "#777", marginTop: 8 }}>
                {filter === "today"
                  ? t("recuerdos.no_today")
                  : t("recuerdos.no_favorites")}
              </span>
            </div>
          ) : (
            groups.map(([date, items]) => (
              <div key={date}>
                <div className="mc-chat-date-divider">{date}</div>
                {items.map((r) => {
                  const isFav = favorites.includes(r.id);
                  const text = t(r.textKey);
                  const lines = text.split("\n");
                  return (
                    <div className="mc-chat-msg-row" key={r.id}>
                      <div className="mc-chat-msg">
                        <span className="mc-chat-time">[{r.time}]</span>{" "}
                        <span className="mc-chat-sender">[❤️‍🩹]:</span>{" "}
                        <span className="mc-chat-text">
                          {lines.map((line, idx) => (
                            <div key={idx}>{line}</div>
                          ))}
                        </span>
                      </div>
                      <button
                        className={`mc-star-btn ${isFav ? "active" : ""}`}
                        onClick={() => handleStar(r)}
                        title={isFav ? t("recuerdos.unstar") : t("recuerdos.star")}
                        aria-label={isFav ? t("recuerdos.unstar") : t("recuerdos.star")}
                      >
                        {isFav ? "★" : "☆"}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))
          )}

          {/* mensaje final especial (solo en vista "all") */}
          {filter === "all" && (
            <div className="mc-chat-msg" style={{ marginTop: 8 }}>
              <span className="mc-chat-time">[12.08.2026 00:01]</span>{" "}
              <span className="mc-chat-sender">[❤️‍🩹]:</span>{" "}
              <span className="mc-chat-text mc-text-yellow">{FINAL_MSG}</span>
            </div>
          )}

          {/* indicador de "escribiendo..." */}
          {filter === "all" && (
            <div className="mc-chat-typing">
              <span className="mc-chat-sender">[❤️‍🩹]</span>
              <span className="mc-chat-typing-dots">
                <span />
                <span />
                <span />
              </span>
              <span>{t("recuerdos.typing")}</span>
            </div>
          )}

          <div className="mc-chat-instructions">{t("recuerdos.instructions")}</div>
        </div>
      </div>

      <div className="mc-chat-stats">
        <span>{totalShown + (filter === "all" ? 1 : 0)} {t("recuerdos.count")}</span>
        <span className="mc-chat-stats-count">
          {favCount} {t("recuerdos.favorites_count")} ★
        </span>
      </div>
    </div>
  );
}
