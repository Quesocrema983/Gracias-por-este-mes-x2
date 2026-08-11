"use client";

import { useState, useEffect, useRef } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { LANGS, type Lang } from "@/lib/i18n/translations";
import type { Difficulty, MusicTrack } from "@/lib/store";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon } from "./PixelIcon";

export function Options() {
  const t = useT();
  const go = useGame((s) => s.go);
  const lang = useGame((s) => s.lang);
  const setLang = useGame((s) => s.setLang);
  const difficulty = useGame((s) => s.difficulty);
  const setDifficulty = useGame((s) => s.setDifficulty);
  const music = useGame((s) => s.music);
  const toggleMusic = useGame((s) => s.toggleMusic);
  const volume = useGame((s) => s.volume);
  const setVolume = useGame((s) => s.setVolume);
  const musicTrack = useGame((s) => s.musicTrack);
  const setMusicTrack = useGame((s) => s.setMusicTrack);
  const { play } = useSounds();

  const [savedVisible, setSavedVisible] = useState(false);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mostrar badge "Guardado" cuando cambia una opción persistida
  const showSaved = () => {
    setSavedVisible(true);
    if (savedTimer.current) clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setSavedVisible(false), 1500);
  };

  useEffect(() => () => {
    if (savedTimer.current) clearTimeout(savedTimer.current);
  }, []);

  const diffs: { id: Difficulty; key: string }[] = [
    { id: "easy", key: "options.diff_easy" },
    { id: "normal", key: "options.diff_normal" },
    { id: "hard", key: "options.diff_hard" },
    { id: "extreme", key: "options.diff_extreme" },
  ];

  const tracks: { id: MusicTrack; key: string; iconType: "moon" | "fire" | "spark" }[] = [
    { id: "calm", key: "options.track_calm", iconType: "moon" as const },
    { id: "warm", key: "options.track_warm", iconType: "fire" as const },
    { id: "joy", key: "options.track_joy", iconType: "spark" as const },
  ];

  const handleLang = (l: Lang) => { setLang(l); showSaved(); };
  const handleDiff = (d: Difficulty) => { setDifficulty(d); showSaved(); };
  const handleVol = (v: number) => setVolume(v);
  const handleTrack = (tr: MusicTrack) => { setMusicTrack(tr); showSaved(); play("click"); };

  const testSound = (type: "click" | "book" | "achievement") => play(type);

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">
          {t("options.title")}
          {savedVisible && (
            <span className="mc-saved-badge show">✓ {t("options.saved")}</span>
          )}
        </h2>
      </div>

      <div className="mc-screen-body">
        <div className="mc-options">
          {/* Idioma */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.language")}</label>
            <div className="mc-lang-grid">
              {LANGS.map((l) => (
                <McButton
                  key={l.code}
                  variant={lang === l.code ? "active" : "default"}
                  className="mc-lang-btn"
                  onClick={() => handleLang(l.code as Lang)}
                >
                  <span className="mc-lang-flag">{l.flag}</span>
                  <span>{l.label}</span>
                </McButton>
              ))}
            </div>
          </div>

          {/* Dificultad del amor */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.difficulty")}</label>
            <div className="mc-option-row">
              {diffs.map((d) => (
                <McButton
                  key={d.id}
                  variant={difficulty === d.id ? "active" : "default"}
                  onClick={() => handleDiff(d.id)}
                >
                  {t(d.key)}
                </McButton>
              ))}
            </div>
          </div>

          {/* Música */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.music")}</label>
            <div className="mc-option-row">
              <McButton variant={music ? "active" : "default"} onClick={() => { if (!music) { toggleMusic(); showSaved(); } }}>
                {t("options.on")}
              </McButton>
              <McButton variant={!music ? "active" : "default"} onClick={() => { if (music) { toggleMusic(); showSaved(); } }}>
                {t("options.off")}
              </McButton>
            </div>
          </div>

          {/* Pista de música */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.music_track")}</label>
            <div className="mc-option-row">
              {tracks.map((tr) => (
                <McButton
                  key={tr.id}
                  variant={musicTrack === tr.id ? "active" : "default"}
                  onClick={() => handleTrack(tr.id)}
                >
                  <PixelIcon type={tr.iconType} size={3} />
                  <span>{t(tr.key)}</span>
                </McButton>
              ))}
            </div>
          </div>

          {/* Volumen */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.volume")}</label>
            <div className="mc-slider-row">
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                className="mc-slider"
                onChange={(e) => handleVol(Number(e.target.value))}
                onMouseUp={showSaved}
                onTouchEnd={showSaved}
                aria-label={t("options.volume")}
              />
              <span className="mc-slider-value">{volume}%</span>
            </div>
          </div>

          {/* Probar sonido */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.sound_test")}</label>
            <div className="mc-sound-test-row">
              <McButton size="sm" onClick={() => testSound("click")}>
                {t("options.sound_test_click")}
              </McButton>
              <McButton size="sm" onClick={() => testSound("book")}>
                {t("options.sound_test_book")}
              </McButton>
              <McButton size="sm" onClick={() => testSound("achievement")}>
                {t("options.sound_test_achievement")}
              </McButton>
            </div>
          </div>

          {/* FOV */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.fov")}</label>
            <div className="mc-option-fixed" style={{ display: "flex", alignItems: "center", gap: 6 }}><PixelIcon type="heart" size={2} /> {t("options.fov_value")}</div>
          </div>

          {/* Render distance */}
          <div className="mc-option-group">
            <label className="mc-option-label">{t("options.render")}</label>
            <div className="mc-option-fixed">∞ {t("options.render_value")}</div>
          </div>
        </div>
      </div>

      <div className="mc-worlds-actions">
        <McButton variant="green" onClick={() => go("menu")}>{t("common.done")}</McButton>
      </div>
    </div>
  );
}
