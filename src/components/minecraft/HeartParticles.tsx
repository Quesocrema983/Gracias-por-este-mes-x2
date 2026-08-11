"use client";

import { useEffect, useState } from "react";
import { PixelIcon } from "./PixelIcon";

type Heart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
};

function makeHeart(id: number): Heart {
  return {
    id,
    left: Math.random() * 100,
    size: 3 + Math.floor(Math.random() * 4), // pixel size (3-6px)
    duration: 7 + Math.random() * 8,
    delay: Math.random() * 8,
  };
}

/**
 * Partículas de corazones pixel art flotantes que suben desde abajo.
 * CSS puro, sin emojis. Componente decorativo para ambiente romántico.
 */
export function HeartParticles({ count = 14 }: { count?: number }) {
  const [hearts, setHearts] = useState<Heart[]>(() =>
    Array.from({ length: count }, (_, i) => makeHeart(i))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) =>
        prev.map((h) => ({
          ...h,
          left: Math.random() * 100,
          delay: Math.random() * 2,
          size: 3 + Math.floor(Math.random() * 4),
        }))
      );
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mc-hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="mc-heart"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          <PixelIcon type="heart" size={h.size} />
        </span>
      ))}
    </div>
  );
}
