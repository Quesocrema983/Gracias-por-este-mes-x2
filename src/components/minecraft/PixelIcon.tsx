"use client";

/**
 * PixelIcon — Iconos pixel art hechos 100% en CSS, estilo Minecraft.
 * Sin emojis. Cada icono se dibuja con un grid de divs (píxeles).
 * Más profesional y más auténtico al Minecraft real.
 */

type IconType =
  | "note"      // recuerdos
  | "trophy"    // logros
  | "book"      // carta
  | "heart"     // amor
  | "flower"    // primer encuentro
  | "speech"    // primeras palabras
  | "gamepad"   // gaming
  | "gift"      // mesiversario
  | "farm"      // granja
  | "star"      // favoritos
  | "calendar"  // calendario
  | "globe"     // idiomas
  | "spark"     // sparkle
  | "infinity"  // infinito
  | "moon"      // noche
  | "fire"      // fuego
  | "leaf"      // crecimiento
  | "pin"       // ubicación
  | "clock"     // tiempo
  | "pen"       // escribir
  | "music"     // música
  | "play"      // play
  | "pause"     // pausa
  | "speaker";  // sonido

// Definición de cada icono como un grid de píxeles.
// Cada string es una fila. Caracteres: 'X' = pixel activo, ' ' = vacío.
// El color se define con CSS --pixel-color.
const ICONS: Record<IconType, { grid: string[]; color: string }> = {
  note: {
    color: "#e8d8a0",
    grid: [
      "XXXXXXXX",
      "X......X",
      "X.XX.XX",
      "X......X",
      "X.XX.XX",
      "X......X",
      "X.XX.XX",
      "XXXXXXXX",
    ],
  },
  trophy: {
    color: "#ffaa00",
    grid: [
      "..XXXX..",
      ".X....X.",
      "X.X..X.X",
      "X......X",
      ".X....X.",
      "..X..X..",
      ".XXXXXX.",
      "..XXXX..",
    ],
  },
  book: {
    color: "#c08840",
    grid: [
      "XXXXXXX.",
      "X.....X.",
      "X.....XX",
      "X.....XX",
      "X.....XX",
      "X.....XX",
      "X.....XX",
      "XXXXXXX.",
    ],
  },
  heart: {
    color: "#ff4d6d",
    grid: [
      ".XX.XX.",
      "XXXXXXX",
      "XXXXXXX",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
      ".......",
    ],
  },
  flower: {
    color: "#ff80c0",
    grid: [
      ".X.X.X.",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
      "...X...",
      "..XXX..",
      ".......",
    ],
  },
  speech: {
    color: "#55ffff",
    grid: [
      "XXXXXXX.",
      "X.....X.",
      "X.....X.",
      "X.....X.",
      "XXXXXXX.",
      "..XX....",
      "...X....",
      ".......",
    ],
  },
  gamepad: {
    color: "#aaaaaa",
    grid: [
      "XXXXXXX.",
      "X.....X.",
      "X.X.X.X.",
      "X..X..X.",
      "X.....X.",
      "XXXXXXX.",
      ".......",
      ".......",
    ],
  },
  gift: {
    color: "#ff5555",
    grid: [
      "...X...",
      "..XXX..",
      "XXXXXXX",
      "X.XXX.X",
      "XXXXXXX",
      "X.....X",
      "X.....X",
      "XXXXXXX",
    ],
  },
  farm: {
    color: "#55ff55",
    grid: [
      "X.X.X.X",
      "XXXXXXX",
      "X.X.X.X",
      "XXXXXXX",
      "..XXX..",
      "..XXX..",
      "..XXX..",
      ".......",
    ],
  },
  star: {
    color: "#ffff55",
    grid: [
      "...X...",
      "..XXX..",
      "XXXXXXX",
      ".XXXXX.",
      ".XXXXX.",
      "XX.X.XX",
      "X.....X",
      ".......",
    ],
  },
  calendar: {
    color: "#ffaa00",
    grid: [
      "X.....X.",
      "X.....X.",
      "XXXXXXX.",
      "X.X.X.X.",
      "XXXXXXX.",
      "X.....X.",
      "XXXXXXX.",
      ".......",
    ],
  },
  globe: {
    color: "#55ffff",
    grid: [
      ".XXXXX.",
      "X.X.X.X",
      "XXXXXXX",
      "X.XXX.X",
      "XXXXXXX",
      "X.X.X.X",
      ".XXXXX.",
      ".......",
    ],
  },
  spark: {
    color: "#ffff80",
    grid: [
      "...X...",
      "..XXX..",
      ".XXXXX.",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
      ".......",
    ],
  },
  infinity: {
    color: "#ff80c0",
    grid: [
      ".......",
      ".XX.XX.",
      "X.....X",
      "X.....X",
      "X.....X",
      ".XX.XX.",
      ".......",
      ".......",
    ],
  },
  moon: {
    color: "#aaaaff",
    grid: [
      "..XXXX.",
      ".XXX...",
      "XXX....",
      "XXX....",
      "XXX....",
      "XXX....",
      ".XXX...",
      "..XXXX.",
    ],
  },
  fire: {
    color: "#ff8800",
    grid: [
      "..X.X..",
      ".XXXXX.",
      "XX.X.XX",
      "XXXXXXX",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
    ],
  },
  leaf: {
    color: "#55ff55",
    grid: [
      "....X..",
      "...XX..",
      "..XXX..",
      ".XXXX..",
      "XXXXX..",
      ".XXX...",
      "..X....",
      ".......",
    ],
  },
  pin: {
    color: "#ff5555",
    grid: [
      "..XXX..",
      ".XXXXX.",
      "X.XXX.X",
      "XXXXXXX",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
    ],
  },
  clock: {
    color: "#aaaaaa",
    grid: [
      ".XXXXX.",
      "X.....X",
      "X..X..X",
      "X.X...X",
      "X..X..X",
      "X...X.X",
      "X.....X",
      ".XXXXX.",
    ],
  },
  pen: {
    color: "#e8d8a0",
    grid: [
      ".......X",
      "......XX",
      ".....XX.",
      "....XX..",
      "...XX...",
      "..XX....",
      ".XX.....",
      "X.......",
    ],
  },
  music: {
    color: "#ffaa00",
    grid: [
      "..X.X..",
      "..XXX..",
      "..X.X..",
      "..X.X..",
      ".X....X",
      "X.....X",
      "X.....X",
      ".XXXXX.",
    ],
  },
  play: {
    color: "#55ff55",
    grid: [
      "X......",
      "XX.....",
      "XXX....",
      "XXXX...",
      "XXXXX..",
      "XXX....",
      "XX.....",
      "X......",
    ],
  },
  pause: {
    color: "#55ff55",
    grid: [
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
      "XX.XX..",
    ],
  },
  speaker: {
    color: "#ffaa00",
    grid: [
      "..XX...",
      ".X.XX..",
      "X...X..",
      "X...XX.",
      "X...XX.",
      "X...X..",
      ".X.XX..",
      "..XX...",
    ],
  },
};

type Props = {
  type: IconType;
  size?: number; // pixel size in px (default 3)
  className?: string;
};

export function PixelIcon({ type, size = 3, className = "" }: Props) {
  const def = ICONS[type];
  if (!def) return null;

  const rows = def.grid.length;
  const cols = def.grid[0]?.length || 0;

  return (
    <div
      className={`mc-pixel-icon ${className}`}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${size}px)`,
        gridTemplateRows: `repeat(${rows}, ${size}px)`,
        ["--pixel-color" as string]: def.color,
        gap: 0,
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      {def.grid.flatMap((row, y) =>
        row.split("").map((char, x) => (
          <div
            key={`${x}-${y}`}
            style={{
              width: size,
              height: size,
              background: char === "X" ? def.color : "transparent",
            }}
          />
        ))
      )}
    </div>
  );
}

export type { IconType };
