'use client';

import { useState, useRef, useEffect } from 'react';

const MUSIC_TRACKS = [
  '/music/C418 - Minecraft .mp3',
  '/music/C418 - Living Mice .mp3',
  '/music/C418 - Subwoofer Lullaby.mp3',
  '/music/dry hands.mp3',
];

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      // Play next track
      const nextIndex = (currentTrackIndex + 1) % MUSIC_TRACKS.length;
      setCurrentTrackIndex(nextIndex);
      audio.src = MUSIC_TRACKS[nextIndex];
      if (isPlaying) {
        audio.play();
      }
    };

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.src = MUSIC_TRACKS[currentTrackIndex];
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const getTrackName = () => {
    return MUSIC_TRACKS[currentTrackIndex]
      .split('/')
      .pop()
      ?.replace('.mp3', '')
      ?.replace('.wav', '');
  };

  return (
    <>
      <audio ref={audioRef} crossOrigin="anonymous" />
      
      <div
        className="fixed bottom-4 right-4 z-40 p-4 rounded"
        style={{
          background: 'rgba(42, 42, 42, 0.95)',
          border: '2px solid #3a3a3a',
          minWidth: '280px',
          backdropFilter: 'blur(4px)',
        }}
      >
        {/* Title */}
        <div className="mb-3 text-center">
          <p
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: '#ffaa00', textShadow: '1px 1px 0 #000' }}
          >
            Minecraft Music
          </p>
          <p
            className="text-xs mt-1 truncate"
            style={{ color: '#aaaaaa' }}
          >
            {getTrackName()}
          </p>
        </div>

        {/* Play Button */}
        <button
          onClick={togglePlay}
          className="mc-btn w-full mb-3"
          style={{ fontSize: '16px' }}
        >
          {isPlaying ? '⏸ Pausa' : '▶ Música'}
        </button>

        {/* Volume Slider */}
        <div className="flex items-center gap-2">
          <span style={{ color: '#888', fontSize: '12px' }}>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="mc-slider flex-1"
            style={{ height: '6px' }}
          />
          <span
            style={{
              color: '#888',
              fontSize: '11px',
              minWidth: '24px',
            }}
          >
            {Math.round(volume * 100)}%
          </span>
        </div>

        {/* Status */}
        <p
          className="text-xs text-center mt-3 pt-2"
          style={{
            color: isPlaying ? '#55ff55' : '#ff5555',
            borderTop: '1px solid #3a3a3a',
          }}
        >
          {isPlaying ? '🟢 En reproducción' : '⚫ Pausada'}
        </p>
      </div>
    </>
  );
}
