import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useMusic } from '../hooks/useMusicPlayer';

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs <= 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function GlobalMusicPlayer() {
  const {
    currentSong,
    sourceMode,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    isMuted,
    error,
    hasInteracted,
    ytContainerRef,
    togglePlay,
    playNext,
    playPrev,
    seek,
    setVolume,
    toggleMute,
    clearError,
  } = useMusic();

  const [minimized, setMinimized] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleOpenPlaylist = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('playlist')?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      document.getElementById('playlist')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const watchUrl = currentSong.youtubeId
    ? `https://www.youtube.com/watch?v=${currentSong.youtubeId}`
    : currentSong.searchUrl;

  return (
    <aside
      aria-label="Global music player"
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 sm:bottom-4"
    >
      {/* Hidden audio-only YouTube IFrame engine (kept 200x200 off-screen so browsers never throttle audio) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-[9999px] -left-[9999px] h-[200px] w-[200px] overflow-hidden opacity-0"
      >
        <div ref={ytContainerRef} className="h-full w-full" />
      </div>

      {/* Friendly error notice with fallback link */}
      {error && (
        <div
          role="alert"
          className="mb-2 flex flex-wrap items-center gap-2.5 rounded-2xl border border-amber-400/45 bg-[#191230]/95 px-4 py-2.5 text-xs text-amber-100 shadow-lg backdrop-blur-xl sm:text-sm"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p className="flex-1 leading-snug">{error}</p>
          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-yellow-300/45 bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-yellow-100 hover:bg-amber-500/30"
            >
              Open on YouTube <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <button
            type="button"
            onClick={clearError}
            aria-label="Dismiss audio message"
            className="rounded-lg p-1 text-amber-200 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="glass-panel rounded-2xl border-purple-400/30 px-3.5 py-2.5 shadow-[0_12px_45px_rgba(0,0,0,0.65)] sm:px-5">
        <div className="flex items-center gap-3">
          {/* Disc / Emoji indicator */}
          <div
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 text-xl shadow-inner"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${currentSong.accent}66, rgba(12,12,35,0.92))`,
            }}
          >
            <span aria-hidden="true">{currentSong.emoji}</span>
            {isPlaying && (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-emerald-400 ring-2 ring-[#0b0b24]"
              />
            )}
          </div>

          {/* Song info + equalizer */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold text-white">{currentSong.title}</p>
              {isPlaying && (
                <div aria-hidden="true" className="hidden h-3 items-end gap-[2px] sm:flex">
                  <span className="eq-bar h-3 w-[3px] rounded-full bg-cyan-300" />
                  <span
                    className="eq-bar h-3 w-[3px] rounded-full bg-pink-400"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <span
                    className="eq-bar h-3 w-[3px] rounded-full bg-yellow-300"
                    style={{ animationDelay: '0.4s' }}
                  />
                </div>
              )}
              {hasInteracted && (
                <span className="hidden shrink-0 rounded-full border border-white/15 bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-cyan-200 md:inline">
                  {sourceMode === 'local' ? 'Local MP3' : 'Official Stream'}
                </span>
              )}
            </div>
            <p className="truncate text-xs text-purple-200/75">
              {isLoading ? 'Buffering song...' : `${currentSong.artist}`}
            </p>
          </div>

          {/* Main transport controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={playPrev}
              aria-label="Previous song"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-yellow-200"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
              className="btn-neon-primary flex h-10 w-10 items-center justify-center rounded-full text-white"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
            </button>
            <button
              type="button"
              onClick={playNext}
              aria-label="Next song"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-yellow-200"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Desktop volume */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-rose-300" />
              ) : (
                <Volume2 className="h-4 w-4 text-cyan-300" />
              )}
            </button>
            <label htmlFor="global-volume-range" className="sr-only">
              Music volume
            </label>
            <input
              id="global-volume-range"
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(e.target.value)}
              className="neon-range w-20"
            />
          </div>

          <button
            type="button"
            onClick={() => setMinimized((m) => !m)}
            aria-label={minimized ? 'Expand music progress bar' : 'Collapse music progress bar'}
            aria-expanded={!minimized}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white sm:flex"
          >
            {minimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Seek / progress bar */}
        {!minimized && (
          <div className="mt-2.5 flex items-center gap-2.5 border-t border-white/10 pt-2">
            <span className="w-9 text-right text-[11px] font-medium tabular-nums text-slate-300">
              {formatTime(currentTime)}
            </span>
            <label htmlFor="global-seek-range" className="sr-only">
              Song progress
            </label>
            <input
              id="global-seek-range"
              type="range"
              min="0"
              max={duration || 100}
              step="0.5"
              value={duration ? currentTime : 0}
              disabled={!duration}
              onChange={(e) => seek(Number(e.target.value))}
              className="neon-range flex-1 disabled:opacity-40"
            />
            <span className="w-9 text-[11px] font-medium tabular-nums text-slate-300">
              {duration ? formatTime(duration) : '--:--'}
            </span>
            <button
              type="button"
              onClick={handleOpenPlaylist}
              aria-label="Open full playlist section"
              className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-purple-200 transition hover:border-cyan-400/50 hover:text-cyan-200 sm:inline-flex"
            >
              <Music2 className="h-3 w-3" />
              List
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
