"use client";

import { useEffect, useRef } from "react";
import { useGame } from "@/lib/store";
import { SplashScreen } from "./SplashScreen";
import { MainMenu } from "./MainMenu";
import { Worlds } from "./Worlds";
import { Recuerdos } from "./Recuerdos";
import { Logros } from "./Logros";
import { Carta } from "./Carta";
import { Multiplayer } from "./Multiplayer";
import { Options } from "./Options";
import { StatsScreen } from "./StatsScreen";
import { CalendarScreen } from "./CalendarScreen";
import { Credits } from "./Credits";
import { Death } from "./Death";
import { SecretScreen } from "./SecretScreen";
import { F3Overlay } from "./F3Overlay";
import { Transition } from "./Transition";
import { ToastContainer } from "./ToastContainer";
import { MusicPlayer } from "./MusicPlayer";
import { useSounds } from "@/hooks/useSounds";

// Secuencia Konami: ↑ ↑ ↓ ↓ ← → ← → B A
const KONAMI = [
  "ArrowUp", "ArrowUp",
  "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight",
  "ArrowLeft", "ArrowRight",
  "b", "a",
];

export function MinecraftApp() {
  const screen = useGame((s) => s.screen);
  const hydrated = useGame((s) => s.hydrated);
  const hydrate = useGame((s) => s.hydrate);
  const toggleDebug = useGame((s) => s.toggleDebug);
  const go = useGame((s) => s.go);
  const difficulty = useGame((s) => s.difficulty);
  const seenWelcome = useRef(false);
  const { play } = useSounds();
  const konamiIdx = useRef(0);

  // Cargar preferencias guardadas (idioma, etc.) — solo en cliente
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // F3 = toggle debug overlay (easter egg)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "F3") {
        e.preventDefault();
        toggleDebug();
        return;
      }
      // Detección del código Konami
      const expected = KONAMI[konamiIdx.current];
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === expected) {
        konamiIdx.current += 1;
        if (konamiIdx.current === KONAMI.length) {
          konamiIdx.current = 0;
          play("achievement");
          go("secret");
        }
      } else {
        // si la tecla no encaja pero es la primera de la secuencia, reinicia desde ahí
        konamiIdx.current = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggleDebug, go, play]);

  // Mientras no esté hidratado, mostrar splash (evita parpadeo de idioma)
  if (!hydrated) {
    return (
      <div className="mc-root" data-difficulty={difficulty}>
        <SplashScreen />
      </div>
    );
  }

  return (
    <div className="mc-root" data-difficulty={difficulty}>
      {screen === "splash" && <SplashScreen />}
      {screen === "menu" && <MainMenu />}
      {screen === "worlds" && <Worlds />}
      {screen === "recuerdos" && <Recuerdos />}
      {screen === "logros" && <Logros />}
      {screen === "carta" && <Carta />}
      {screen === "multiplayer" && <Multiplayer />}
      {screen === "options" && <Options />}
      {screen === "stats" && <StatsScreen />}
      {screen === "calendar" && <CalendarScreen />}
      {screen === "credits" && <Credits />}
      {screen === "death" && <Death />}
      {screen === "secret" && <SecretScreen />}

      <Transition />
      <F3Overlay />
      <ToastContainer />
      <MusicPlayer />
    </div>
  );
}
