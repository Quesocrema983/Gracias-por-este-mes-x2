"use client";

import { useEffect, useState, useRef } from "react";

type Props = {
  text: string;
  speed?: number; // ms por carácter
  onDone?: () => void;
  playTick?: () => void;
};

/**
 * Efecto máquina de escribir: revela el texto carácter a carácter.
 * Pensado para la carta del libro — hace que leer sea más emotivo.
 *
 * Uso: el componente padre debe pasar `key={texto}` para que se
 * reinicie limpiamente al cambiar de página (sin setState síncrono en effect).
 */
export function Typewriter({ text, speed = 22, onDone, playTick }: Props) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const idxRef = useRef(0);
  const doneCbRef = useRef(onDone);
  const tickCbRef = useRef(playTick);

  // mantener las refs de callbacks siempre actualizadas (en effect, no en render)
  useEffect(() => {
    doneCbRef.current = onDone;
    tickCbRef.current = playTick;
  });

  useEffect(() => {
    idxRef.current = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      idxRef.current += 1;
      const next = text.slice(0, idxRef.current);
      setShown(next);
      if (tickCbRef.current && idxRef.current % 3 === 0) tickCbRef.current();
      if (idxRef.current >= text.length) {
        setDone(true);
        doneCbRef.current?.();
        return;
      }
      timer = setTimeout(step, speed);
    };
    timer = setTimeout(step, speed);
    return () => clearTimeout(timer);
  }, [text, speed]);

  return (
    <span className="mc-typewriter">
      {shown}
      {!done && <span className="mc-typewriter-cursor" />}
    </span>
  );
}
