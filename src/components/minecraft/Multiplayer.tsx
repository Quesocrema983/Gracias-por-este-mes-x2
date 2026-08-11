"use client";

import { useState } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { withBasePath } from "@/lib/utils";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon } from "./PixelIcon";

// ============================================================
// ÁLBUM DE FOTOS — Pantalla de Multijugador
// ============================================================
// PARA AÑADIR TUS FOTOS:
// 1. Pon las imágenes en la carpeta: /photos/
// 2. Edita el array PHOTOS abajo con las rutas
// 3. Las fotos aparecen como un álbum que se navega con flechas
// ============================================================

type Photo = {
  src: string;
  date: string;
  captionKey?: string; // clave de traducción opcional para descripción
};

// === EDITA ESTE ARRAY CON TUS FOTOS ===
// Pon las imágenes en //photos/ y añade las rutas aquí.
// Ejemplo: "/photos/screenshot1.png"
const PHOTOS: Photo[] = [
  { src: withBasePath("/photos/photo12.jpeg"), date: "29.06.2026"},
  { src: withBasePath("/photos/photo13.jpeg"), date: "29.06.2026"},
  { src: withBasePath("/photos/photo16.jpeg"), date: "30.06.2026"},
  { src: withBasePath("/photos/photo17.jpeg"), date: "01.07.2026"},
  { src: withBasePath("/photos/photo30.jpeg"), date: "08.08.2026"},
  { src: withBasePath("/photos/photo36.jpeg"), date: "09.08.2026"},
  { src: withBasePath("/photos/photo50.jpeg"), date: "26.06.2026"},
];

export function Multiplayer() {
  const t = useT();
  const go = useGame((s) => s.go);
  const { play } = useSounds();
  const [joined, setJoined] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);

  const join = () => {
    play("achievement");
    setJoined(true);
  };

  const prevPhoto = () => {
    play("book");
    setPhotoIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
  };
  const nextPhoto = () => {
    play("book");
    setPhotoIdx((i) => (i + 1) % PHOTOS.length);
  };

  return (
    <div className="mc-screen mc-panel mc-panel-animated">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("menu")}>← {t("common.back")}</McButton>
        <h2 className="mc-header-title">{t("multiplayer.title")}</h2>
      </div>

      <div className="mc-screen-body">
        <div className="mc-mp">
          {/* Servidor */}
          <div className="mc-server" onClick={join}>
            <div className="mc-server-status" />
            <div className="mc-server-info">
              <span className="mc-server-name">{t("multiplayer.server_name")}</span>
              <span className="mc-server-detail">{t("multiplayer.server_detail")}</span>
              <span className="mc-server-motd">{t("multiplayer.server_motd")}</span>
              <span className="mc-server-ping">{t("multiplayer.server_ping")}</span>
            </div>
            <div style={{ textAlign: "right", fontSize: 14, color: "#777" }}>
              {t("multiplayer.players").split("—")[0]}
              <div style={{ color: "#555", marginTop: 4 }}>12.08</div>
            </div>
          </div>

          {joined && (
            <div style={{ marginTop: 16, maxWidth: 560, width: "100%", textAlign: "center" }}>
              <div className="mc-chat-msg mc-text-green" style={{ fontSize: 22, marginBottom: 8 }}>
                Conectada.
              </div>
              <div className="mc-chat-msg mc-text-yellow" style={{ fontSize: 18 }}>
                {t("multiplayer.players")}
              </div>
              <div className="mc-chat-msg" style={{ color: "#aaa", fontSize: 15, marginTop: 8, fontStyle: "italic" }}>
                &quot;Ella se ha unido a la partida&quot;
              </div>
            </div>
          )}

          {/* ÁLBUM DE FOTOS */}
          {joined && (
            <div className="mc-photo-album">
              <div className="mc-photo-album-header">
                <PixelIcon type="book" size={3} />
                <span className="mc-photo-album-title">{t("multiplayer.album_title")}</span>
              </div>

              {PHOTOS.length > 0 ? (
                <>
                  <div className="mc-photo-viewer">
                    <button className="mc-photo-nav-btn" onClick={prevPhoto} title={t("book.prev")}>
                      ◀
                    </button>
                    <div className="mc-photo-frame">
                      <img
                        src={PHOTOS[photoIdx].src}
                        alt={PHOTOS[photoIdx].date}
                        className="mc-photo-img"
                      />
                      <div className="mc-photo-caption">
                        <span className="mc-photo-date">{PHOTOS[photoIdx].date}</span>
                        {PHOTOS[photoIdx].captionKey && (
                          <span className="mc-photo-desc">{t(PHOTOS[photoIdx].captionKey!)}</span>
                        )}
                      </div>
                    </div>
                    <button className="mc-photo-nav-btn" onClick={nextPhoto} title={t("book.next")}>
                      ▶
                    </button>
                  </div>
                  <div className="mc-photo-indicator">
                    {photoIdx + 1} / {PHOTOS.length}
                  </div>
                </>
              ) : (
                <div className="mc-photo-empty">
                  <PixelIcon type="book" size={5} className="mc-photo-empty-icon" />
                  <span className="mc-photo-empty-text">{t("multiplayer.album_empty")}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
