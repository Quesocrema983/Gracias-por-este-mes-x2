  const buttonsRef = useRef<HTMLDivElement | null>(null);"use client";

import { useMemo, useState, useRef, useEffect, useCallback } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { useSounds } from "@/hooks/useSounds";
import { McButton } from "./McButton";
import { HeartParticles } from "./HeartParticles";
import { PixelIcon } from "./PixelIcon";
import { VoiceMessageModal } from "./VoiceMessageModal";

const SPLASH_KEYS = ["splash.1", "splash.2", "splash.3", "splash.4", "splash.5", "splash.6", "splash.7", "splash.8"];
const QUOTE_KEYS = ["menu.quote.1", "menu.quote.2", "menu.quote.3", "menu.quote.4", "menu.quote.5"];
const SECRET_CLICKS = 5;

// Fecha de inicio de la relación: 12 de junio de 2026
const START_DATE = new Date("2026-06-12T00:00:00");
// Hito de progreso: 1 año (365 días) = 100%
const PROGRESS_MILESTONE_DAYS = 365;

function daysTogether(): number {
  const now = new Date();
  const diff = now.getTime() - START_DATE.getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

type MenuAction = { key: string; label: string; run: () => void; danger?: boolean };

export function MainMenu() {
  const t = useT();
  const lang = useGame((s) => s.lang);
  const go = useGame((s) => s.go);
  const pushToast = useGame((s) => s.pushToast);
  const { play } = useSounds();
  const clickCount = useRef(0);
  const welcomedRef = useRef(false);
  const [shake, setShake] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const [showVoiceMessage, setShowVoiceMessage] = useState(false);
  const [hasViewedAll, setHasViewedAll] = useState(false);

  // Toast de bienvenida la primera vez que se entra al menú
  useEffect(() => {
    if (welcomedRef.current) return;
    welcomedRef.current = true;
    const tmr = setTimeout(() => {
      pushToast(t("menu.welcome"));
    }, 800);
    return () => clearTimeout(tmr);
  }, [pushToast, t]);

  // splash text aleatorio, recalculado al cambiar de idioma
  const splash = useMemo(() => {
    const key = SPLASH_KEYS[Math.floor(Math.random() * SPLASH_KEYS.length)];
    return t(key);
  }, [lang, t]);

  const days = useMemo(() => daysTogether(), []);
  const progressPct = useMemo(
    () => Math.min(100, Math.round((days / PROGRESS_MILESTONE_DAYS) * 100)),
    [days]
  );

  // Love quote rotativa — cambia cada 7 segundos
  const [quoteIdx, setQuoteIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx((i) => (i + 1) % QUOTE_KEYS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);
  const quote = t(QUOTE_KEYS[quoteIdx]);

  const actions: MenuAction[] = useMemo(() => [
    { key: "singleplayer", label: t("menu.singleplayer"), run: () => go("worlds") },
    { key: "multiplayer", label: t("menu.multiplayer"), run: () => go("multiplayer") },
    { key: "options", label: t("menu.options"), run: () => go("options") },
    { key: "stats", label: t("menu.stats"), run: () => go("stats") },
    { key: "calendar", label: t("menu.calendar"), run: () => go("calendar") },
    { key: "credits", label: t("menu.credits"), run: () => go("credits") },
    { key: "voice", label: "🎤 Mensaje de voz", run: () => setShowVoiceMessage(true) },
    { key: "quit", label: t("menu.quit"), danger: true, run: () => { play("back"); go("death"); } },
  ], [t, go, play]);

  const handleLogoClick = () => {
    clickCount.current += 1;
    play("hover");
    setShake(true);
    setTimeout(() => setShake(false), 400);
    if (clickCount.current >= 2 && clickCount.current < SECRET_CLICKS) {
      setShowHint(true);
    }
    if (clickCount.current >= SECRET_CLICKS) {
      play("achievement");
      go("secret");
      clickCount.current = 0;
      setShowHint(false);
    }
  };

  // Navegación por teclado: ↑/↓ mover foco, Enter activar
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusIdx((i) => (i + 1) % actions.length);
      play("hover");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusIdx((i) => (i - 1 + actions.length) % actions.length);
      play("hover");
    } else if (e.key === "Enter") {
      e.preventDefault();
      actions[focusIdx].run();
      play("click");
    }
  }, [actions, focusIdx, play]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <div className="mc-screen">
      <div className="mc-menu-bg-dirt" />
      <HeartParticles count={12} />
      <div className="mc-menu">
        <div className="mc-logo-wrapper">
          <h1 className={`mc-logo ${shake ? "shake" : ""}`} onClick={handleLogoClick}>
            MINECRAFT
          </h1>
          <span className="mc-splash">{splash}</span>
          {showHint && (
            <span className="mc-secret-hint">{t("menu.clicks_to_secret")}</span>
          )}
        </div>

        <div className="mc-menu-buttons" ref={buttonsRef}>
          {actions.map((a, i) => (
            <div key={a.key} className={focusIdx === i ? "mc-keyboard-focus" : ""}>
              <McButton
                variant={a.danger ? "danger" : "default"}
                onClick={a.run}
                onMouseEnter={() => setFocusIdx(i)}
              >
                {a.label}
              </McButton>
            </div>
          ))}
        </div>

        <div className="mc-day-counter">
          <span className="mc-day-counter-heart"><PixelIcon type="heart" size={3} /></span>
          <span className="mc-day-counter-label">{t("menu.days_together")}:</span>
          <span className="mc-day-counter-value">{days}</span>
        </div>

        <div className="mc-story-progress">
          <div className="mc-story-progress-label">
            <span>{t("menu.story_progress")}</span>
            <span className="mc-story-progress-pct">{progressPct}%</span>
          </div>
          <div className="mc-story-progress-bar">
            <div className="mc-story-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="mc-love-quote" key={quoteIdx}>
          <span className="mc-love-quote-text">
            <span className="mc-love-quote-heart"><PixelIcon type="heart" size={3} /></span>
            {quote}
          </span>
        </div>
      </div>

      <div className="mc-menu-footer">
        <div className="mc-version mc-version-glow">Minecraft 12.08 (con mucho amor)</div>
        <div className="mc-copyright">{t("menu.copyright")}</div>
      </div>

      <div className="mc-konami-badge">{t("secret.konami_hint")}</div>
      <div className="mc-keyboard-hint">↑ ↓ ENTER</div>
      
      <VoiceMessageModal
        isOpen={showVoiceMessage}
        messageType="menu"
        hasViewedEverything={hasViewedAll}
        onClose={() => setShowVoiceMessage(false)}
      />
    </div>
  );
}
