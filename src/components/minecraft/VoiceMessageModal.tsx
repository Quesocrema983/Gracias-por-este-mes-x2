'use client';

import { useState, useRef } from 'react';
import { useGame } from '@/lib/store';
import { type Lang } from '@/lib/i18n/translations';
import { withBasePath } from '@/lib/utils';
import { PixelIcon } from './PixelIcon';

interface VoiceMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  messageType: 'menu' | 'letter';
}

export function VoiceMessageModal({
  isOpen,
  onClose,
  messageType,
}: VoiceMessageModalProps) {
  const lang = useGame((s) => s.lang) as Lang;
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const strings = {
    es: {
      title: messageType === 'menu' ? 'Un mensaje para ti' : 'Mensaje de despedida',
      message: messageType === 'menu'
        ? 'Un mensaje especial para ti...'
        : 'Felicidades, llegaste al final de la carta. Aquí hay un mensaje especial para ti...',
      confirm: 'Escuchar mensaje',
      playing: 'Reproduciendo...',
      ready: 'Listo para escuchar',
      pause: 'Pausar',
      play: 'Reproducir',
      close: 'Cerrar',
      preview: messageType === 'menu'
        ? 'Espero que hayas disfrutado todo el regalo...'
        : 'Gracias por llegar hasta aquí...',
    },
    en: {
      title: messageType === 'menu' ? 'A message for you' : 'Goodbye message',
      message: messageType === 'menu'
        ? 'A special message just for you...'
        : 'Congratulations, you reached the end of the letter. Here is a special message for you...',
      confirm: 'Listen to message',
      playing: 'Playing...',
      ready: 'Ready to listen',
      pause: 'Pause',
      play: 'Play',
      close: 'Close',
      preview: messageType === 'menu'
        ? 'I hope you enjoyed the whole gift...'
        : 'Thank you for getting this far...',
    },
    hu: {
      title: messageType === 'menu' ? 'Egy üzenet neked' : 'Elbúcsúzó üzenet',
      message: messageType === 'menu'
        ? 'Egy különleges üzenet neked...'
        : 'Gratulálok, elértél a levél végére. Itt van egy különleges üzenet neked...',
      confirm: 'Üzenet meghallgatása',
      playing: 'Lejátszás...',
      ready: 'Készen áll a hallgatásra',
      pause: 'Szünet',
      play: 'Lejátszás',
      close: 'Bezárás',
      preview: messageType === 'menu'
        ? 'Remélem, élvezted az egész ajándékot...'
        : 'Köszönöm, hogy idáig eljutottál...',
    },
    it: {
      title: messageType === 'menu' ? 'Un messaggio per te' : 'Messaggio di addio',
      message: messageType === 'menu'
        ? 'Un messaggio speciale per te...'
        : 'Congratulazioni, sei arrivato alla fine della lettera. Ecco un messaggio speciale per te...',
      confirm: 'Ascolta messaggio',
      playing: 'In riproduzione...',
      ready: 'Pronto ad ascoltare',
      pause: 'Pausa',
      play: 'Riproduci',
      close: 'Chiudi',
      preview: messageType === 'menu'
        ? 'Spero che tu abbia apprezzato tutto il regalo...'
        : 'Grazie per essere arrivato fin qui...',
    },
  } as const;

  const text = strings[lang] ?? strings.es;

  const getAudioFile = () => {
    if (messageType === 'menu') {
      return withBasePath('/music/grabaciones/Grabación2.wav');
    }
    return withBasePath('/music/grabaciones/Grabación1.wav');
  };

  const getTitle = () => text.title;

  const getMessage = () => text.message;

  const handleConfirm = () => {
    setHasConfirmed(true);
  };

  const handlePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-999 bg-black/80 flex items-center justify-center p-4">
      <div className="mc-modal w-full max-w-md">
        {/* Header */}
        <div className="mc-modal-header">
          <h3>{getTitle()}</h3>
          <button
            onClick={onClose}
            className="mc-modal-close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="mc-modal-body">
          {!hasConfirmed ? (
            <>
              <div className="text-center mb-6">
                <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                  {getMessage()}
                </p>
              </div>

              <button
                onClick={handleConfirm}
                className="mc-btn w-full"
              >
                {text.confirm}
              </button>
            </>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="mb-4 flex justify-center">
                  <PixelIcon type="music" size={4} />
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#d8b890' }}
                >
                  {text.preview}
                </p>
              </div>

              {/* Audio Player */}
              <audio
                ref={audioRef}
                src={getAudioFile()}
                onEnded={handleAudioEnd}
                className="hidden"
              />

              <div className="flex gap-3 justify-center">
                <button
                  onClick={handlePlay}
                  className="mc-btn mc-btn-sm flex items-center gap-2"
                  style={{ minWidth: '120px', justifyContent: 'center' }}
                >
                  <PixelIcon type={isPlaying ? "pause" : "play"} size={2} />
                  <span>{isPlaying ? text.pause : text.play}</span>
                </button>
                <button
                  onClick={onClose}
                  className="mc-btn mc-btn-sm"
                >
                  {text.close}
                </button>
              </div>

              <div
                className="mt-6 pt-4 border-t"
                style={{ borderColor: '#3a3a3a' }}
              >
                <p
                  className="text-xs text-center flex items-center justify-center gap-1"
                  style={{ color: '#888' }}
                >
                  {isPlaying && <span style={{ display: 'inline-block', width: '4px', height: '4px', background: '#ff5555', borderRadius: '50%' }}></span>}
                  {isPlaying ? text.playing : text.ready}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
