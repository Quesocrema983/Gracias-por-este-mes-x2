"use client";

import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { HeartParticles } from "./HeartParticles";
import { useSounds } from "@/hooks/useSounds";

export function SecretScreen() {
  const t = useT();
  const go = useGame((s) => s.go);
  const { play } = useSounds();

  return (
    <div className="mc-screen mc-secret">
      <HeartParticles count={18} />
      <div className="mc-secret-card">
        <div className="mc-secret-title">{t("secret.title")}</div>
        <div className="mc-secret-subtitle">{t("secret.subtitle")}</div>
        <div className="mc-secret-divider" />
        <div className="mc-secret-message">{t("secret.message")}</div>
        <div className="mc-secret-signature">{t("secret.signature")}</div>
        <div className="mc-secret-divider" />
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <McButton
            variant="green"
            onClick={() => {
              play("click");
              go("menu");
            }}
          >
            {t("secret.close")}
          </McButton>
        </div>
      </div>
    </div>
  );
}
