"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { HeartParticles } from "./HeartParticles";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon, type IconType } from "./PixelIcon";
import { getUniqueDates, RECUERDOS, START_DATE as REL_START } from "@/lib/recuerdos-data";

const PROGRESS_MILESTONE_DAYS = 365;

// Cuenta cuántos recuerdos hay en una fecha dada
function RECUERDOS_COUNT_FOR_DATE(date: string): number {
  return RECUERDOS.filter((r) => r.date === date).length;
}

function daysTogether(): number {
  const now = new Date();
  return Math.max(0, Math.floor((now.getTime() - REL_START.getTime()) / 86400000));
}

function monthsTogether(): number {
  const now = new Date();
  const months =
    (now.getFullYear() - REL_START.getFullYear()) * 12 +
    (now.getMonth() - REL_START.getMonth());
  return Math.max(0, months);
}

function nextMilestone(): Date {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 12, 0, 0, 0);
  if (now.getDate() < 12) {
    return new Date(now.getFullYear(), now.getMonth(), 12, 0, 0, 0);
  }
  return next;
}

function daysUntil(date: Date): number {
  const now = new Date();
  return Math.max(0, Math.ceil((date.getTime() - now.getTime()) / 86400000));
}

// Hook de count-up animado para números
function useCountUp(target: number, duration = 900): number {
  const [val, setVal] = useState(0);
  const rafRef = useRef<number | null>(null);
  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easing
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);
  return val;
}

type StatCardProps = {
  iconType: IconType;
  label: string;
  value: string | number;
  accent?: boolean;
  onClick?: () => void;
};

function StatCard({ iconType, label, value, accent, onClick }: StatCardProps) {
  return (
    <div
      className={`mc-stat-card ${accent ? "accent" : ""} ${onClick ? "clickable" : ""}`}
      onClick={onClick}
    >
      <div className="mc-stat-card-icon"><PixelIcon type={iconType} size={3} /></div>
      <div className="mc-stat-card-body">
        <span className="mc-stat-card-value">{value}</span>
        <span className="mc-stat-card-label">{label}</span>
      </div>
    </div>
  );
}

type TimelineNode = {
  iconType: IconType;
  date: string;
  titleKey: string;
  descKey: string;
  state: "done" | "current" | "future";
  count?: number;
};

export function StatsScreen() {
  const t = useT();
  const go = useGame((s) => s.go);
  const favorites = useGame((s) => s.favorites);
  const difficulty = useGame((s) => s.difficulty);
  const pushToast = useGame((s) => s.pushToast);
  const { play } = useSounds();
  const [eggModal, setEggModal] = useState<{ iconType: IconType; message: string } | null>(null);

  const days = useMemo(() => daysTogether(), []);
  const months = useMemo(() => monthsTogether(), []);
  const nextDate = useMemo(() => nextMilestone(), []);
  const daysLeft = useMemo(() => daysUntil(nextDate), [nextDate]);
  const completion = useMemo(
    () => Math.min(100, Math.round((days / PROGRESS_MILESTONE_DAYS) * 100)),
    [days]
  );

  // count-up animado para los números principales
  const animDays = useCountUp(days);
  const animMonths = useCountUp(months);
  const animMemories = useCountUp(13);
  const animAchievements = useCountUp(10);
  const animFavorites = useCountUp(favorites.length);
  const animPages = useCountUp(8);
  const animLanguages = useCountUp(4);

  // Relationship health: combinación de días + favoritos + logros
  const health = useMemo(() => {
    const base = Math.min(50, days * 0.7); // días contribuyen hasta 50
    const fav = Math.min(25, favorites.length * 5); // favoritos hasta 25
    const ach = 25; // logros completos = 25
    return Math.min(100, Math.round(base + fav + ach));
  }, [days, favorites.length]);

  const diffLabelMap: Record<string, string> = {
    easy: t("options.diff_easy"),
    normal: t("options.diff_normal"),
    hard: t("options.diff_hard"),
    extreme: t("options.diff_extreme"),
  };

  const nextDateStr = nextDate.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  // Timeline dinámica: hitos clave + fechas únicas de recuerdos
  const timeline: TimelineNode[] = useMemo(() => {
    const uniqueDates = getUniqueDates();
    const now = new Date();
    const nodes: TimelineNode[] = [];

    // Hito inicial: el comienzo
    nodes.push({
      iconType: "leaf",
      date: "12.06.2026",
      titleKey: "stats.timeline_start",
      descKey: "stats.timeline_start_desc",
      state: "done",
    });

    // Fechas intermedias de recuerdos (excluyendo el inicio y los mesiversarios)
    for (const date of uniqueDates) {
      if (date === "12.06.2026" || date === "12.07.2026" || date === "12.08.2026") continue;
      const [dd, mm] = date.split(".").map(Number);
      const d = new Date(Number(date.split(".")[2]), mm - 1, dd);
      const state = d.getTime() <= now.getTime() ? "done" : "future";
      const count = RECUERDOS_COUNT_FOR_DATE(date);
      // Etiqueta personalizada por fecha (formato dd.mm)
      const dateLabelKey = `timeline.date.${String(dd).padStart(2, "0")}.${String(mm).padStart(2, "0")}`;
      nodes.push({
        iconType: "note",
        date,
        titleKey: dateLabelKey,
        descKey: "stats.timeline_memory_desc",
        state,
        count,
      });
    }

    // Mesiversarios
    nodes.push({ iconType: "gift", date: "12.07.2026", titleKey: "stats.timeline_month1", descKey: "stats.timeline_month1_desc", state: "done" });
    nodes.push({ iconType: "heart", date: "12.08.2026", titleKey: "stats.timeline_month2", descKey: "stats.timeline_month2_desc", state: "current" });

    // Hoy
    nodes.push({ iconType: "pin", date: "—", titleKey: "stats.timeline_today", descKey: "stats.timeline_today_desc", state: "current" });

    // Futuro
    nodes.push({ iconType: "spark", date: "∞", titleKey: "stats.timeline_future", descKey: "stats.timeline_future_desc", state: "future" });

    // ordenar por fecha (excepto "—" y "∞" que van al final)
    return nodes;
  }, []);

  const handleEgg = (iconType: IconType, message: string) => {
    play("achievement");
    setEggModal({ iconType, message });
  };

  const handleInfinityClick = () => handleEgg("infinity", t("stats.infinity_msg"));
  const handleDaysClick = () => handleEgg("calendar", t("stats.days_msg").replace("{n}", String(days)));
  const handleMonthsClick = () => handleEgg("heart", t("stats.months_msg").replace("{n}", String(months)));
  const handleMemoriesClick = () => handleEgg("note", t("stats.memories_msg"));
  const handleAchievementsClick = () => handleEgg("trophy", t("stats.achievements_msg"));
  const handleHealthClick = () => handleEgg("heart", t("stats.health_msg"));
  const handleMilestoneClick = () => handleEgg("gift", t("stats.milestone_msg").replace("{n}", String(daysLeft)));

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <HeartParticles count={8} />
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("menu.stats")}</h2>
      </div>

      <div className="mc-screen-body">
        <div className="mc-stats-container">
          <div className="mc-stats-header">
            <h3 className="mc-stats-title">{t("stats.title")}</h3>
            <p className="mc-stats-subtitle">{t("stats.subtitle")}</p>
          </div>

          <div className="mc-stats-grid">
            <StatCard iconType="calendar" label={t("stats.days_together")} value={animDays} accent onClick={handleDaysClick} />
            <StatCard iconType="heart" label={t("stats.months_together")} value={animMonths} accent onClick={handleMonthsClick} />
            <StatCard iconType="note" label={t("stats.memories_saved")} value={animMemories} onClick={handleMemoriesClick} />
            <StatCard iconType="trophy" label={t("stats.achievements")} value={animAchievements} onClick={handleAchievementsClick} />
            <StatCard iconType="star" label={t("stats.favorites")} value={animFavorites} />
            <StatCard iconType="book" label={t("stats.letter_pages")} value={animPages} />
            <StatCard iconType="globe" label={t("stats.languages")} value={animLanguages} />
            <StatCard iconType="infinity" label={t("stats.love_level")} value="∞" accent onClick={handleInfinityClick} />
          </div>

          {/* Relationship health meter */}
          <div className="mc-stats-health clickable" onClick={handleHealthClick} title="?">
            <div className="mc-stats-progress-label">
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><PixelIcon type="heart" size={2} /> {t("stats.health")}</span>
              <span className="mc-stats-progress-pct">{health}%</span>
            </div>
            <div className="mc-story-progress-bar mc-stats-progress-bar">
              <div className="mc-story-progress-fill" style={{ width: `${health}%` }} />
            </div>
          </div>

          {/* Próximo mesiversario */}
          <div className="mc-stats-milestone clickable" onClick={handleMilestoneClick} title="?">
            <div className="mc-stats-milestone-icon"><PixelIcon type="gift" size={5} /></div>
            <div className="mc-stats-milestone-body">
              <span className="mc-stats-milestone-label">{t("stats.next_milestone")}</span>
              <span className="mc-stats-milestone-date">{nextDateStr}</span>
              <span className="mc-stats-milestone-days">
                {daysLeft} {t("stats.days_left")}
              </span>
            </div>
          </div>

          {/* Progreso del primer año */}
          <div className="mc-stats-progress-section">
            <div className="mc-stats-progress-label">
              <span>{t("stats.completion")}</span>
              <span className="mc-stats-progress-pct">{completion}%</span>
            </div>
            <div className="mc-story-progress-bar mc-stats-progress-bar">
              <div className="mc-story-progress-fill" style={{ width: `${completion}%` }} />
            </div>
          </div>

          {/* Línea de tiempo */}
          <div className="mc-stats-timeline">
            <h4 className="mc-stats-timeline-title">{t("stats.timeline_title")}</h4>
            <div className="mc-timeline">
              {timeline.map((node, i) => (
                <div
                  key={i}
                  className={`mc-timeline-node ${node.state} ${i === 0 ? "first-meet" : ""}`}
                  onClick={() => play("hover")}
                  onMouseEnter={() => play("hover")}
                >
                  <div className="mc-timeline-dot">
                    <span className="mc-timeline-icon"><PixelIcon type={node.iconType} size={3} /></span>
                    {node.count && node.count > 0 && (
                      <span className="mc-timeline-count">×{node.count}</span>
                    )}
                  </div>
                  {i < timeline.length - 1 && <div className="mc-timeline-line" />}
                  <div className="mc-timeline-content">
                    <span className="mc-timeline-date">{node.date}</span>
                    <span className="mc-timeline-label">{t(node.titleKey)}</span>
                    <span className="mc-timeline-desc">{t(node.descKey)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dificultad actual */}
          <div className="mc-stats-difficulty">
            <span className="mc-stats-difficulty-label">{t("options.difficulty")}:</span>
            <span className={`mc-rarity-badge mc-rarity-${
              difficulty === "extreme" ? "legendary" :
              difficulty === "hard" ? "epic" :
              difficulty === "normal" ? "rare" : "common"
            }`}>
              {diffLabelMap[difficulty]}
            </span>
          </div>
        </div>
      </div>

      <div className="mc-worlds-actions">
        <McButton variant="green" onClick={() => go("menu")}>{t("common.done")}</McButton>
      </div>

      {/* Modal genérico de easter eggs de stat cards */}
      {eggModal && (
        <div className="mc-modal-backdrop" onClick={() => setEggModal(null)}>
          <div className="mc-modal mc-infinity-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mc-modal-header">
              <h3><PixelIcon type={eggModal.iconType} size={5} /></h3>
              <button className="mc-modal-close" onClick={() => setEggModal(null)}>✕</button>
            </div>
            <div className="mc-modal-body">
              <div className="mc-infinity-text">{eggModal.message}</div>
              <div className="mc-infinity-hearts">
                <PixelIcon type="heart" size={4} /><PixelIcon type="heart" size={4} /><PixelIcon type="heart" size={4} /><PixelIcon type="heart" size={4} /><PixelIcon type="heart" size={4} />
              </div>
            </div>
            <div className="mc-modal-footer">
              <McButton size="sm" variant="green" onClick={() => setEggModal(null)}>
                {t("logros.detail_close")}
              </McButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
