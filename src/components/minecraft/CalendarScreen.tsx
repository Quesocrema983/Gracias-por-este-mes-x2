"use client";

import { useState, useMemo } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { getRecuerdosForDate, getMilestoneDates, dateToStr, START_DATE } from "@/lib/recuerdos-data";

const MONTH_KEYS = [
  "calendar.jan", "calendar.feb", "calendar.mar", "calendar.apr",
  "calendar.may", "calendar.jun", "calendar.jul", "calendar.aug",
  "calendar.sep", "calendar.oct", "calendar.nov", "calendar.dec",
];

// Días de la semana (abreviados, L=Martes... empezamos en lunes)
const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

export function CalendarScreen() {
  const t = useT();
  const go = useGame((s) => s.go);
  const setDateFilter = useGame((s) => s.setRecuerdosDateFilter);
  const { play } = useSounds();
  const now = useState(() => new Date())[0];
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const milestones = useMemo(() => new Set(getMilestoneDates()), []);
  const memoryDates = useMemo(() => {
    const set = new Set<string>();
    // import RECUERDOS indirectly via getRecuerdosForDate would be heavy;
    // instead collect unique dates
    // we use a small trick: check all days of the month
    return set;
  }, []);

  // Construir el grid del mes
  const grid = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const lastDay = new Date(viewYear, viewMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    // día de la semana del primer día (0=domingo, ajustamos a lunes=0)
    let startWeekday = firstDay.getDay() - 1;
    if (startWeekday < 0) startWeekday = 6;

    const cells: { day: number; date: string | null }[] = [];
    // celdas vacías iniciales
    for (let i = 0; i < startWeekday; i++) {
      cells.push({ day: 0, date: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = dateToStr(new Date(viewYear, viewMonth, d));
      cells.push({ day: d, date: dateStr });
    }
    // rellenar hasta completar la semana
    while (cells.length % 7 !== 0) {
      cells.push({ day: 0, date: null });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const todayStr = dateToStr(now);
  const selectedMemories = useMemo(
    () => (selectedDate ? getRecuerdosForDate(selectedDate) : []),
    [selectedDate]
  );
  const isMilestone = selectedDate ? milestones.has(selectedDate) : false;
  const isToday = selectedDate === todayStr;

  const prevMonth = () => {
    play("click");
    let m = viewMonth - 1;
    let y = viewYear;
    if (m < 0) { m = 11; y--; }
    // no permitir ir antes del inicio de la relación
    if (y < START_DATE.getFullYear() || (y === START_DATE.getFullYear() && m < START_DATE.getMonth())) return;
    setViewMonth(m);
    setViewYear(y);
    setSelectedDate(null);
  };
  const nextMonth = () => {
    play("click");
    let m = viewMonth + 1;
    let y = viewYear;
    if (m > 11) { m = 0; y++; }
    // no permitir ir más allá del mes actual
    if (y > now.getFullYear() || (y === now.getFullYear() && m > now.getMonth())) return;
    setViewMonth(m);
    setViewYear(y);
    setSelectedDate(null);
  };

  const canGoPrev = !(viewYear === START_DATE.getFullYear() && viewMonth === START_DATE.getMonth());
  const canGoNext = !(viewYear === now.getFullYear() && viewMonth === now.getMonth());

  const handleDayClick = (date: string) => {
    play("click");
    setSelectedDate(date);
  };

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("menu.calendar")}</h2>
      </div>

      <div className="mc-screen-body">
        <div className="mc-calendar-container">
          <div className="mc-calendar-header">
            <h3 className="mc-calendar-title">{t("calendar.title")}</h3>
            <p className="mc-calendar-subtitle">{t("calendar.subtitle")}</p>
          </div>

          <div className="mc-calendar-nav">
            <button
              className="mc-calendar-nav-btn"
              onClick={prevMonth}
              disabled={!canGoPrev}
              title={t("calendar.prev_month")}
            >
              ◀
            </button>
            <span className="mc-calendar-month-label">
              {t(MONTH_KEYS[viewMonth])} {viewYear}
            </span>
            <button
              className="mc-calendar-nav-btn"
              onClick={nextMonth}
              disabled={!canGoNext}
              title={t("calendar.next_month")}
            >
              ▶
            </button>
          </div>

          <div className="mc-calendar-grid">
            {WEEKDAYS.map((wd) => (
              <div key={wd} className="mc-calendar-weekday">{wd}</div>
            ))}
            {grid.map((cell, i) => {
              if (!cell.date) {
                return <div key={i} className="mc-calendar-day empty" />;
              }
              const hasMemory = getRecuerdosForDate(cell.date).length > 0;
              const isMilestoneDay = milestones.has(cell.date);
              const isTodayCell = cell.date === todayStr;
              const isSelected = cell.date === selectedDate;
              return (
                <button
                  key={i}
                  className={`mc-calendar-day ${hasMemory ? "has-memory" : ""} ${isMilestoneDay ? "milestone" : ""} ${isTodayCell ? "today" : ""} ${isSelected ? "selected" : ""}`}
                  onClick={() => handleDayClick(cell.date)}
                >
                  <span className="mc-calendar-day-num">{cell.day}</span>
                  {hasMemory && <span className="mc-calendar-day-dot" />}
                  {isMilestoneDay && <span className="mc-calendar-day-star">★</span>}
                </button>
              );
            })}
          </div>

          {/* Detalle del día seleccionado */}
          {selectedDate && (
            <div className="mc-calendar-detail">
              <div className="mc-calendar-detail-header">
                <span className="mc-calendar-detail-date">{selectedDate}</span>
                <div className="mc-calendar-detail-badges">
                  {isToday && <span className="mc-calendar-badge today-badge">{t("calendar.today")}</span>}
                  {isMilestone && <span className="mc-calendar-badge milestone-badge">★ {t("calendar.legend_milestone")}</span>}
                </div>
              </div>
              {selectedMemories.length > 0 ? (
                <div className="mc-calendar-detail-memories">
                  <div className="mc-calendar-detail-label">
                    {t("calendar.memories_on")} {selectedDate}:
                  </div>
                  {selectedMemories.map((m) => (
                    <div key={m.id} className="mc-calendar-detail-memory">
                      <span className="mc-chat-time">[{m.time}]</span>{" "}
                      <span className="mc-chat-text">{t(m.textKey)}</span>
                    </div>
                  ))}
                  <button
                    className="mc-calendar-view-btn"
                    onClick={() => {
                      play("click");
                      setDateFilter(selectedDate);
                      go("recuerdos");
                    }}
                  >
                    → {t("calendar.view_in_recuerdos")}
                  </button>
                </div>
              ) : (
                <div className="mc-calendar-detail-empty">{t("calendar.no_memories")}</div>
              )}
            </div>
          )}

          {/* Leyenda */}
          <div className="mc-calendar-legend">
            <span className="mc-calendar-legend-title">{t("calendar.legend")}:</span>
            <span className="mc-calendar-legend-item">
              <span className="mc-calendar-day-dot" /> {t("calendar.legend_memory")}
            </span>
            <span className="mc-calendar-legend-item">
              <span className="mc-calendar-day-star">★</span> {t("calendar.legend_milestone")}
            </span>
            <span className="mc-calendar-legend-item">
              <span className="mc-calendar-legend-today-dot" /> {t("calendar.legend_today")}
            </span>
          </div>
        </div>
      </div>

      <div className="mc-worlds-actions">
        <McButton variant="green" onClick={() => go("menu")}>{t("common.done")}</McButton>
      </div>
    </div>
  );
}
