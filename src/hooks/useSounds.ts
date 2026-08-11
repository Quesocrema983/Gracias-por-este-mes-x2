"use client";

import { useCallback, useRef, useEffect } from "react";
import { useGame } from "@/lib/store";
import type { MusicTrack } from "@/lib/store";

type SoundType = "click" | "book" | "achievement" | "back" | "hover" | "open";

// Definiciones de cada pista de música ambiente: acordes, tempo, waveform, volumen
type TrackDef = {
  chords: number[][]; // cada elemento es un acorde (array de frecuencias simultáneas)
  interval: number; // ms entre acordes
  wave: OscillatorType;
  vol: number;
  dur: number; // duración de cada acorde en segundos
};

const TRACK_DEFS: Record<MusicTrack, TrackDef> = {
  // Calma: progresión I-V-vi-IV en Do mayor (C-G-Am-F), sine, lenta y suave
  calm: {
    chords: [
      [261.63, 329.63, 392.0],   // Do mayor
      [392.0, 493.88, 587.33],  // Sol mayor
      [220.0, 261.63, 329.63],  // La menor
      [349.23, 440.0, 523.25],  // Fa mayor
    ],
    interval: 2600,
    wave: "sine",
    vol: 0.012,
    dur: 2.4,
  },
  // Cálida: progresión vi-IV-I-V en La menor (Am-F-C-G), triangle, media
  warm: {
    chords: [
      [220.0, 261.63, 329.63],  // La menor
      [349.23, 440.0, 523.25],  // Fa mayor
      [261.63, 329.63, 392.0],  // Do mayor
      [392.0, 493.88, 587.33],  // Sol mayor
    ],
    interval: 2100,
    wave: "triangle",
    vol: 0.015,
    dur: 1.9,
  },
  // Alegre: progresión I-IV-V-I en Sol mayor (G-C-D-G), square, rápida y brillante
  joy: {
    chords: [
      [392.0, 493.88, 587.33],  // Sol mayor
      [523.25, 659.25, 783.99], // Do mayor (agudo)
      [587.33, 739.99, 880.0],  // Re mayor (agudo)
      [392.0, 493.88, 587.33],  // Sol mayor
    ],
    interval: 1600,
    wave: "square",
    vol: 0.009,
    dur: 1.4,
  },
};

/**
 * Hook de sonidos sintetizados con Web Audio API.
 * Replica los sonidos clásicos de Minecraft (clicks, libro, logro) sin archivos.
 * La música ambiente cambia según la pista seleccionada (calm/warm/joy).
 */
export function useSounds() {
  const ctxRef = useRef<AudioContext | null>(null);
  const musicOn = useGame((s) => s.music);
  const volume = useGame((s) => s.volume); // 0..100
  const musicTrack = useGame((s) => s.musicTrack);

  // refs para mantener valores actuales dentro de callbacks estables
  const trackRef = useRef(musicTrack);
  trackRef.current = musicTrack;
  const volRef = useRef(volume);
  volRef.current = volume;
  const musicOnRef = useRef(musicOn);
  musicOnRef.current = musicOn;

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (AC) ctxRef.current = new AC();
    }
    return ctxRef.current;
  }, []);

  // factor de volumen 0..1 aplicado a todos los sonidos
  const volFactor = volume / 100;

  const beep = useCallback(
    (freq: number, dur: number, type: OscillatorType = "square", vol = 0.08, delay = 0) => {
      if (!musicOnRef.current) return;
      const ctx = getCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(vol * (volRef.current / 100), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur);
    },
    [getCtx]
  );

  const play = useCallback(
    (s: SoundType) => {
      if (!musicOnRef.current) return;
      switch (s) {
        case "click":
          beep(420, 0.07, "square", 0.07);
          beep(280, 0.05, "square", 0.05, 0.02);
          break;
        case "hover":
          beep(660, 0.03, "square", 0.025);
          break;
        case "back":
          beep(300, 0.06, "square", 0.06);
          beep(200, 0.06, "square", 0.05, 0.03);
          break;
        case "book":
          beep(520, 0.04, "triangle", 0.06);
          beep(380, 0.05, "triangle", 0.05, 0.03);
          break;
        case "open":
          beep(440, 0.05, "square", 0.06);
          beep(660, 0.05, "square", 0.06, 0.04);
          beep(880, 0.07, "square", 0.06, 0.08);
          break;
        case "achievement":
          beep(523, 0.1, "square", 0.07);
          beep(659, 0.1, "square", 0.07, 0.1);
          beep(784, 0.12, "square", 0.07, 0.2);
          beep(1047, 0.16, "square", 0.08, 0.32);
          break;
      }
    },
    [beep]
  );

  // música ambiente loop — cambia de pista dinámicamente
  const ambientRef = useRef<{ stop: () => void } | null>(null);

  const startAmbient = useCallback(() => {
    if (!musicOnRef.current) return;
    const ctx = getCtx();
    if (!ctx || ambientRef.current) return;
    if (ctx.state === "suspended") ctx.resume();

    let i = 0;
    let stopped = false;

    const playChord = () => {
      if (stopped || !musicOnRef.current) return;
      const def = TRACK_DEFS[trackRef.current] || TRACK_DEFS.calm;
      const chord = def.chords[i % def.chords.length];
      const v = def.vol * (volRef.current / 100);
      // tocar cada nota del acorde simultáneamente
      for (const f of chord) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = def.wave;
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(v, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + def.dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + def.dur);
      }
      i++;
    };

    // tocar primer acorde pronto y luego programar el intervalo
    playChord();
    const interval = setInterval(playChord, 2400);

    ambientRef.current = {
      stop: () => {
        stopped = true;
        clearInterval(interval);
      },
    };
  }, [getCtx]);

  const stopAmbient = useCallback(() => {
    ambientRef.current?.stop();
    ambientRef.current = null;
  }, []);

  // Cuando cambia la pista de música, reiniciar el loop con la nueva definición
  useEffect(() => {
    if (ambientRef.current) {
      stopAmbient();
      // pequeño delay para no solapar
      const t = setTimeout(() => startAmbient(), 100);
      return () => clearTimeout(t);
    }
  }, [musicTrack]);

  // Cuando cambia el estado de música on/off
  useEffect(() => {
    if (!musicOn && ambientRef.current) {
      stopAmbient();
    }
  }, [musicOn]);

  return { play, startAmbient, stopAmbient };
}
