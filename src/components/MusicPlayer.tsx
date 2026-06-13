import React, { useRef, useState, useEffect } from 'react';
import { tracks } from '@/data/storyData';
import { Play, Pause, SkipForward, Volume2, Music } from 'lucide-react';

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
};

const MusicPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const next = () => {
    const ni = (index + 1) % tracks.length;
    setIndex(ni);
    setProgress(0);
    setTimeout(() => {
      const a = audioRef.current;
      if (a && playing) a.play().catch(() => {});
    }, 60);
  };

  const onTime = () => {
    const a = audioRef.current;
    if (a) {
      setProgress(a.currentTime);
      setDuration(a.duration || 0);
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const a = audioRef.current;
    if (a) {
      a.currentTime = Number(e.target.value);
      setProgress(a.currentTime);
    }
  };

  const track = tracks[index];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio
        ref={audioRef}
        src={track.src}
        onTimeUpdate={onTime}
        onLoadedMetadata={onTime}
        onEnded={next}
        preload="metadata"
      />
      <div
        className={`flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-xl shadow-[0_0_30px_rgba(109,40,217,0.4)] transition-all duration-500 overflow-hidden ${
          expanded ? 'px-4 py-3 w-[280px] sm:w-[340px]' : 'px-3 py-3 w-auto'
        }`}
      >
        <button
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
          className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] to-amber-400 text-[#050816] hover:scale-105 transition"
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        {!expanded ? (
          <button onClick={() => setExpanded(true)} aria-label="Open music player" className="flex items-center gap-2 pr-1 text-white/80">
            <Music className="w-4 h-4 text-[#FFD700]" />
            <span className="text-sm hidden sm:inline">Our Song</span>
          </button>
        ) : (
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">{track.title}</p>
                <p className="text-[10px] text-white/50 truncate">{track.artist}</p>
              </div>
              <button onClick={next} aria-label="Next song" className="text-white/70 hover:text-[#FFD700]">
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="text-[9px] text-white/50 tabular-nums w-7">{fmt(progress)}</span>
              <input
                type="range"
                min={0}
                max={duration || 0}
                value={progress}
                onChange={seek}
                aria-label="Seek"
                className="flex-1 h-1 accent-[#FFD700] cursor-pointer"
              />
              <span className="text-[9px] text-white/50 tabular-nums w-7">{fmt(duration)}</span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <Volume2 className="w-3.5 h-3.5 text-white/60" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
                className="flex-1 h-1 accent-[#6D28D9] cursor-pointer"
              />
              <button onClick={() => setExpanded(false)} aria-label="Minimize" className="text-white/40 hover:text-white text-xs px-1">
                ▾
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;
