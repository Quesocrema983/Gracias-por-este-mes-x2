"use client";

import { create } from "zustand";
import type { Lang } from "./i18n/translations";

export type Screen =
  | "splash"
  | "menu"
  | "worlds"
  | "recuerdos"
  | "logros"
  | "carta"
  | "multiplayer"
  | "options"
  | "stats"
  | "calendar"
  | "credits"
  | "death"
  | "secret";

export type Difficulty = "easy" | "normal" | "hard" | "extreme";
export type MusicTrack = "calm" | "warm" | "joy";

export interface Toast {
  id: number;
  message: string;
  icon?: string;
}

interface GameState {
  screen: Screen;
  prevScreen: Screen | null;
  transitioning: boolean;
  lang: Lang;
  difficulty: Difficulty;
  music: boolean;
  volume: number; // 0..100
  musicTrack: MusicTrack;
  favorites: number[]; // ids of favorite recuerdos
  toasts: Toast[];
  showDebug: boolean;
  selectedWorld: "recuerdos" | "logros" | "carta" | null;
  recuerdosDateFilter: string | null; // fecha dd.mm.yyyy para filtrar recuerdos desde el calendario
  hydrated: boolean;
  setScreen: (s: Screen) => void;
  go: (s: Screen) => void;
  setLang: (l: Lang) => void;
  setDifficulty: (d: Difficulty) => void;
  toggleMusic: () => void;
  setVolume: (v: number) => void;
  setMusicTrack: (t: MusicTrack) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  pushToast: (message: string, icon?: string) => void;
  dismissToast: (id: number) => void;
  toggleDebug: () => void;
  selectWorld: (w: "recuerdos" | "logros" | "carta" | null) => void;
  setRecuerdosDateFilter: (d: string | null) => void;
  setTransitioning: (v: boolean) => void;
  hydrate: () => void;
}

const STORAGE_KEY = "minecraft-1208";

function loadPersisted(): Partial<GameState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return {
      lang: data.lang ?? "es",
      difficulty: data.difficulty ?? "extreme",
      music: typeof data.music === "boolean" ? data.music : true,
      volume: typeof data.volume === "number" ? data.volume : 70,
      musicTrack: ["calm", "warm", "joy"].includes(data.musicTrack) ? data.musicTrack : "calm",
      favorites: Array.isArray(data.favorites) ? data.favorites : [],
    };
  } catch {
    return {};
  }
}

export const useGame = create<GameState>((set, get) => ({
  screen: "splash",
  prevScreen: null,
  transitioning: false,
  lang: "es",
  difficulty: "extreme",
  music: true,
  volume: 70,
  musicTrack: "calm",
  favorites: [],
  toasts: [],
  showDebug: false,
  selectedWorld: null,
  recuerdosDateFilter: null,
  hydrated: false,
  setScreen: (s) => set((st) => ({ screen: s, prevScreen: st.screen })),
  go: (s) => {
    set((st) => ({ transitioning: true, prevScreen: st.screen }));
    setTimeout(() => {
      set((st) => ({ screen: s }));
      setTimeout(() => set({ transitioning: false }), 650);
    }, 420);
  },
  setLang: (l) => {
    set({ lang: l });
    persist(get());
  },
  setDifficulty: (d) => {
    set({ difficulty: d });
    persist(get());
  },
  toggleMusic: () => {
    set((st) => ({ music: !st.music }));
    persist(get());
  },
  setVolume: (v) => {
    set({ volume: Math.max(0, Math.min(100, Math.round(v))) });
    persist(get());
  },
  setMusicTrack: (track) => {
    set({ musicTrack: track });
    persist(get());
  },
  toggleFavorite: (id) => {
    set((st) => {
      const has = st.favorites.includes(id);
      return { favorites: has ? st.favorites.filter((f) => f !== id) : [...st.favorites, id] };
    });
    persist(get());
  },
  isFavorite: (id) => get().favorites.includes(id),
  pushToast: (message, icon) => {
    const id = Date.now() + Math.random();
    set((st) => ({ toasts: [...st.toasts, { id, message, icon }] }));
    setTimeout(() => {
      set((st) => ({ toasts: st.toasts.filter((tt) => tt.id !== id) }));
    }, 2200);
  },
  dismissToast: (id) => set((st) => ({ toasts: st.toasts.filter((tt) => tt.id !== id) })),
  toggleDebug: () => set((st) => ({ showDebug: !st.showDebug })),
  selectWorld: (w) => set({ selectedWorld: w }),
  setRecuerdosDateFilter: (d) => set({ recuerdosDateFilter: d }),
  setTransitioning: (v) => set({ transitioning: v }),
  hydrate: () => {
    if (get().hydrated) return;
    set({ ...loadPersisted(), hydrated: true });
  },
}));

function persist(state: GameState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ lang: state.lang, difficulty: state.difficulty, music: state.music, volume: state.volume, musicTrack: state.musicTrack, favorites: state.favorites })
    );
  } catch {
    /* ignore */
  }
}
