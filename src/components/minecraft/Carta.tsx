"use client";

import { useMemo, useRef, useState } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { type Lang, translations } from "@/lib/i18n/translations";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon } from "./PixelIcon";
import { VoiceMessageModal } from "./VoiceMessageModal";
import "@/app/carta-letter.css";

const LETTER_PAGE_KEYS = [
  "book.page1_content",
  "book.page2_content",
  "book.page3_content",
  "book.page4_content",
  "book.page5_content",
  "book.page6_content",
  "book.page7_content",
  "book.page8_content",
  "book.page9_content",
  "book.page10_content",
  "book.page11_content",
  "book.page12_content",
  "book.page13_content",
  "book.page14_content",
  "book.page15_content",
  "book.page16_content",
  "book.page17_content",
  "book.page18_content",
  "book.page19_content",
  "book.page20_content",
  "book.page21_content",
  "book.page22_content",
  "book.page23_content",
  "book.page24_content",
] as const;

function getLetterByLang(lang: Lang): string {
  const dict = translations[lang] ?? translations.es;
  return LETTER_PAGE_KEYS.map((key) => dict[key] ?? "")
    .filter(Boolean)
    .join("\n\n");
}

export function Carta() {
  const t = useT();
  const lang = useGame((s) => s.lang) as Lang;
  const go = useGame((s) => s.go);
  const { play } = useSounds();
  const [opened, setOpened] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showVoiceMessage, setShowVoiceMessage] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const letterParagraphs = useMemo(
    () => getLetterByLang(lang).split(/\n{2,}/).filter(Boolean),
    [lang]
  );

  const openLetter = () => {
    play("open");
    setOpened(true);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0;
    setScrollProgress(pct);
  };

  return (
    <div className="mc-screen mc-panel">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("worlds")}>
          ← {t("common.back")}
        </McButton>
        <h2 className="mc-header-title">{t("worlds.carta")}</h2>
      </div>

      <div className="mc-screen-body">
        {!opened ? (
          // Sealed Letter
          <div className="mc-letter-stage">
            <div className="mc-letter-seal-wrapper" onClick={openLetter}>
              <div className="mc-letter-seal">
                <div className="mc-seal-wax">
                  <PixelIcon type="heart" size={6} />
                </div>
                <div className="mc-seal-shine" />
                <div className="mc-seal-glow" />
              </div>
              <p className="mc-seal-hint">{t("book.bookHint")}</p>
            </div>
          </div>
        ) : (
          // Letter Opened
          <div className="mc-letter-open">
            <div className="mc-letter-header-box">
              <div className="mc-letter-title">
                <PixelIcon type="heart" size={4} />
                <span>{t("book.bookTitle")}</span>
                <PixelIcon type="heart" size={4} />
              </div>
              <p className="mc-letter-subtitle">{t("book.bookAuthor")}</p>
              <div className="mc-letter-progress-bar">
                <div
                  className="mc-letter-progress-fill"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
              <div className="mc-letter-actions">
                <McButton size="sm" onClick={() => setShowVoiceMessage(true)}>
                  {t("book.listen_message")}
                </McButton>
              </div>
            </div>

            <div
              className="mc-letter-scroll"
              ref={scrollRef}
              onScroll={handleScroll}
            >
              <div className="mc-letter-content">
                {letterParagraphs.map((paragraph, idx) => (
                  <p key={`${paragraph.slice(0, 12)}-${idx}`} className="mc-letter-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <VoiceMessageModal
        isOpen={showVoiceMessage}
        messageType="letter"
        onClose={() => setShowVoiceMessage(false)}
      />
    </div>
  );
}
