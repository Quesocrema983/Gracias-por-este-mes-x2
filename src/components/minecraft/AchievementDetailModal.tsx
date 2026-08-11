"use client";

import { useState } from "react";
import type { Logro } from "./Logros";
import { useT } from "@/lib/useT";
import { useSounds } from "@/hooks/useSounds";
import { McButton } from "./McButton";
import { PixelIcon } from "./PixelIcon";

type Rarity = "common" | "rare" | "epic" | "legendary";

type Props = {
  logro: Logro & { rarity: Rarity };
  onClose: () => void;
};

const RARITY_KEYS: Record<Rarity, string> = {
  common: "logros.rarity_common",
  rare: "logros.rarity_rare",
  epic: "logros.rarity_epic",
  legendary: "logros.rarity_legendary",
};

export function AchievementDetailModal({ logro, onClose }: Props) {
  const t = useT();
  const { play } = useSounds();
  const photos = logro.photos || [];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [photoZoom, setPhotoZoom] = useState(false);

  const prevPhoto = () => {
    play("book");
    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  };
  const nextPhoto = () => {
    play("book");
    setPhotoIdx((i) => (i + 1) % photos.length);
  };

  const toggleZoom = () => {
    play("click");
    setPhotoZoom(!photoZoom);
  };

  return (
    <div className="mc-modal-backdrop" onClick={onClose}>
      <div className="mc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mc-modal-header">
          <h3>{t("logros.detail_title")}</h3>
          <button
            className="mc-modal-close"
            onClick={() => { play("back"); onClose(); }}
            aria-label={t("logros.detail_close")}
          >
            ✕
          </button>
        </div>

        <div className="mc-modal-body">
          <div className="mc-modal-achievement-top">
            <div className="mc-modal-achievement-icon"><PixelIcon type={logro.iconType} size={6} /></div>
            <div className="mc-modal-achievement-info">
              <div className="mc-modal-achievement-name">{t(logro.nameKey)}</div>
              <div className="mc-modal-achievement-desc">{t(logro.descKey)}</div>
            </div>
          </div>

          <div className="mc-modal-achievement-meta">
            <div className="mc-modal-meta-item">
              <span className="mc-modal-meta-label">{t("logros.detail_unlocked")}</span>
              <span className="mc-modal-meta-value">{logro.date}</span>
            </div>
            <div className="mc-modal-meta-item">
              <span className="mc-modal-meta-label">{t("logros.detail_rarity")}</span>
              <span className={`mc-rarity-badge mc-rarity-${logro.rarity}`}>
                {t(RARITY_KEYS[logro.rarity])}
              </span>
            </div>
          </div>

          {/* Sección de fotos */}
          <div className="mc-modal-photos">
            <div className="mc-modal-photos-header">
              <PixelIcon type="book" size={2} />
              <span>Fotos</span>
            </div>
            {photos.length > 0 ? (
              <>
                {photoZoom ? (
                  <div className="mc-photo-zoom-overlay" onClick={toggleZoom}>
                    <img src={photos[photoIdx]} alt="Zoomed" className="mc-photo-zoom-img" />
                    <div className="mc-photo-zoom-hint">Haz clic para volver</div>
                  </div>
                ) : (
                  <div className="mc-modal-photo-viewer">
                    {photos.length > 1 && (
                      <button className="mc-photo-nav-btn" onClick={prevPhoto}>◀</button>
                    )}
                    <div className="mc-photo-frame-clickable" onClick={toggleZoom}>
                      <img src={photos[photoIdx]} alt="Foto" className="mc-modal-photo-img" />
                      <div className="mc-photo-zoom-hint-small">Haz clic para ampliar</div>
                    </div>
                    {photos.length > 1 && (
                      <button className="mc-photo-nav-btn" onClick={nextPhoto}>▶</button>
                    )}
                  </div>
                )}
                {photos.length > 1 && !photoZoom && (
                  <div className="mc-modal-photo-indicator">
                    {photoIdx + 1} / {photos.length}
                  </div>
                )}
              </>
            ) : (
              <div className="mc-modal-screenshot-frame">
                <span className="mc-modal-screenshot-label">Sin fotos</span>
              </div>
            )}
          </div>
        </div>

        <div className="mc-modal-footer">
          <McButton size="sm" variant="green" onClick={onClose}>
            Cerrar
          </McButton>
        </div>
      </div>
    </div>
  );
}
