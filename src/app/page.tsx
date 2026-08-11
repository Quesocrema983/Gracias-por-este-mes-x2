"use client";

import dynamic from "next/dynamic";

// App solo-cliente (sin SSR) para evitar errores de hidratación
// causados por localStorage / estado con persistencia.
const MinecraftApp = dynamic(
  () => import("@/components/minecraft/MinecraftApp").then((m) => m.MinecraftApp),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#0d0d0d",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "monospace",
          color: "#ffff00",
          fontSize: 14,
        }}
      >
        Cargando Minecraft 12.08...
      </div>
    ),
  }
);

export default function Home() {
  return <MinecraftApp />;
}
