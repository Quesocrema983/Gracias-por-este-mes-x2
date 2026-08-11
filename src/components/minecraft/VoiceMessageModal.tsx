'use client';

import { useState, useRef } from 'react';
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const getAudioFile = () => {
    if (messageType === 'menu') {
      return '/music/grabaciones/Grabación2.wav';
    }
    return '/music/grabaciones/Grabación1.wav';
  };

  const getTitle = () => {
    if (messageType === 'menu') {
      return 'Un mensaje para ti';
    }
    return 'Mensaje de despedida';
  };

  const getMessage = () => {
    if (messageType === 'menu') {
      return 'Un mensaje especial para ti...';
    }
    return 'Felicidades, llegaste al final de la carta. Aquí hay un mensaje especial para ti...';
  };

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
                Escuchar mensaje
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
                  {messageType === 'menu'
                    ? 'Espero que hayas disfrutado todo el regalo...'
                    : 'Gracias por llegar hasta aquí...'}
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
                  <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                </button>
                <button
                  onClick={onClose}
                  className="mc-btn mc-btn-sm"
                >
                  Cerrar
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
                  {isPlaying ? 'Reproduciendo...' : 'Listo para escuchar'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
