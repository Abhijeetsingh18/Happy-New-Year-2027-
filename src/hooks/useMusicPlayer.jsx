import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SONGS, getSongById } from '../data/songs';

const MusicContext = createContext(null);

let ytApiPromise = null;

function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      resolve(window.YT);
    };

    if (!document.getElementById('yt-iframe-api-script')) {
      const script = document.createElement('script');
      script.id = 'yt-iframe-api-script';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

async function checkLocalMp3Exists(url) {
  if (!url) return false;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const type = (res.headers.get('content-type') || '').toLowerCase();
    // Vite SPA fallback serves text/html for missing files — ignore anything that isn't audio
    return type.startsWith('audio/') || type === 'application/octet-stream';
  } catch {
    return false;
  }
}

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytContainerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const ytPendingVideoRef = useRef(null);
  const playNextRef = useRef(() => {});
  const localCacheRef = useRef(new Map());
  const sourceModeRef = useRef('youtube'); // 'local' | 'youtube'
  const volumeRef = useRef(0.75);
  const isMutedRef = useRef(false);

  const [currentSongId, setCurrentSongId] = useState(SONGS[0].id);
  const [sourceMode, setSourceMode] = useState('youtube'); // 'local' | 'youtube'
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const currentSong = useMemo(() => getSongById(currentSongId), [currentSongId]);

  useEffect(() => {
    sourceModeRef.current = sourceMode;
  }, [sourceMode]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.round(volume * 100));
        if (isMuted) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
      } catch {
        // Ignore transient YouTube API readiness issues
      }
    }
  }, [volume, isMuted]);

  // Shared HTML5 Audio instance for optional local MP3 files in public/music/
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = volumeRef.current;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      if (sourceModeRef.current === 'local') setCurrentTime(audio.currentTime || 0);
    };
    const handleLoadedMetadata = () => {
      if (sourceModeRef.current === 'local') {
        setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
        setIsLoading(false);
      }
    };
    const handlePlaying = () => {
      if (sourceModeRef.current === 'local') {
        setIsPlaying(true);
        setIsLoading(false);
        setError(null);
      }
    };
    const handlePause = () => {
      if (sourceModeRef.current === 'local') setIsPlaying(false);
    };
    const handleEnded = () => {
      if (sourceModeRef.current === 'local') {
        setIsPlaying(false);
        setCurrentTime(0);
        playNextRef.current?.();
      }
    };
    const handleError = () => {
      if (sourceModeRef.current === 'local') {
        setIsPlaying(false);
        setIsLoading(false);
        setError('Local MP3 failed to load. Switching to Official Stream.');
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.src = '';
    };
  }, []);

  // Poll YouTube player progress smoothly while playing
  useEffect(() => {
    if (!isPlaying || sourceMode !== 'youtube') return undefined;
    const timer = setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player || !ytReadyRef.current) return;
      try {
        const cur = player.getCurrentTime?.() || 0;
        const dur = player.getDuration?.() || 0;
        setCurrentTime(cur);
        if (dur > 0) setDuration(dur);
      } catch {
        // Ignore transient player polling errors
      }
    }, 500);
    return () => clearInterval(timer);
  }, [isPlaying, sourceMode]);

  // Helper to stop whichever player is currently running
  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore
      }
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  // Ensure the YouTube IFrame player is mounted and ready
  const ensureYouTubePlayer = useCallback(async (videoId) => {
    const YT = await loadYouTubeIframeAPI();
    if (!ytContainerRef.current) return null;

    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.round(volumeRef.current * 100));
        if (isMutedRef.current) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
        ytPlayerRef.current.loadVideoById(videoId);
        return ytPlayerRef.current;
      } catch {
        // Fall through to recreate
      }
    }

    if (ytPlayerRef.current && !ytReadyRef.current) {
      ytPendingVideoRef.current = videoId;
      return ytPlayerRef.current;
    }

    ytPendingVideoRef.current = videoId;
    const player = new YT.Player(ytContainerRef.current, {
      videoId,
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: 1,
        controls: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: (ev) => {
          ytReadyRef.current = true;
          try {
            ev.target.setVolume(Math.round(volumeRef.current * 100));
            if (isMutedRef.current) ev.target.mute();
            else ev.target.unMute();
            const targetId = ytPendingVideoRef.current || videoId;
            if (targetId) ev.target.loadVideoById(targetId);
            ev.target.playVideo();
          } catch {
            // Ignore
          }
          setIsLoading(false);
        },
        onStateChange: (ev) => {
          if (sourceModeRef.current !== 'youtube') return;
          const YTState = window.YT?.PlayerState;
          if (!YTState) return;
          if (ev.data === YTState.PLAYING) {
            setIsPlaying(true);
            setIsLoading(false);
            setError(null);
            try {
              const dur = ev.target.getDuration?.() || 0;
              if (dur > 0) setDuration(dur);
            } catch {
              // Ignore
            }
          } else if (ev.data === YTState.PAUSED) {
            setIsPlaying(false);
            setIsLoading(false);
          } else if (ev.data === YTState.BUFFERING) {
            setIsLoading(true);
          } else if (ev.data === YTState.ENDED) {
            setIsPlaying(false);
            setCurrentTime(0);
            playNextRef.current?.();
          }
        },
        onError: (ev) => {
          if (sourceModeRef.current !== 'youtube') return;
          setIsPlaying(false);
          setIsLoading(false);
          const code = ev?.data;
          if (code === 101 || code === 150) {
            setError(
              'This label blocks embedded playback on this track. Click "Open on YouTube" or drop its MP3 into public/music/.'
            );
          } else {
            setError(
              'Stream temporarily unavailable. Try another track, click "Open on YouTube", or add the MP3 to public/music/.'
            );
          }
        },
      },
    });

    ytPlayerRef.current = player;
    return player;
  }, []);

  // Main Play API: checks local MP3 first, seamlessly plays official YouTube embed otherwise
  const playSong = useCallback(
    async (songId, options = { toggleIfCurrent: false }) => {
      setHasInteracted(true);
      const target = getSongById(songId || currentSongId);
      const isSameSong = target.id === currentSongId;

      // Toggle pause if user clicked the currently playing track
      if (isSameSong && options.toggleIfCurrent && isPlaying) {
        if (sourceModeRef.current === 'local' && audioRef.current) {
          audioRef.current.pause();
        } else if (sourceModeRef.current === 'youtube' && ytPlayerRef.current && ytReadyRef.current) {
          try {
            ytPlayerRef.current.pauseVideo();
          } catch {
            // Ignore
          }
        }
        setIsPlaying(false);
        return;
      }

      // Resume current track if paused (no reload flicker!)
      if (isSameSong && !isPlaying && hasInteracted && !error) {
        if (sourceModeRef.current === 'local' && audioRef.current?.getAttribute('src') === target.file) {
          try {
            await audioRef.current.play();
            setIsPlaying(true);
            return;
          } catch {
            // Fall through to full play flow
          }
        } else if (sourceModeRef.current === 'youtube' && ytPlayerRef.current && ytReadyRef.current && ytPendingVideoRef.current === target.youtubeId) {
          try {
            ytPlayerRef.current.playVideo();
            return;
          } catch {
            // Fall through to reload
          }
        }
      }

      // Switching song stops previous playback immediately
      stopAll();
      setCurrentSongId(target.id);
      setDuration(0);
      setError(null);
      setIsLoading(true);

      // Check local MP3 availability (cached per file path)
      let hasLocal = localCacheRef.current.get(target.file);
      if (hasLocal === undefined) {
        hasLocal = await checkLocalMp3Exists(target.file);
        localCacheRef.current.set(target.file, hasLocal);
      }

      if (hasLocal && audioRef.current) {
        sourceModeRef.current = 'local';
        setSourceMode('local');
        audioRef.current.src = target.file;
        audioRef.current.dataset.songId = target.id;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
          setIsLoading(false);
          return;
        } catch {
          // Fall through to YouTube official embed
        }
      }

      // Official YouTube Embedded Player — plays real audio directly inside the app!
      if (target.youtubeId) {
        sourceModeRef.current = 'youtube';
        setSourceMode('youtube');
        try {
          await ensureYouTubePlayer(target.youtubeId);
        } catch {
          setIsPlaying(false);
          setIsLoading(false);
          setError(
            'Could not load the YouTube player (check your internet/ad-blocker), or place the MP3 inside public/music/.'
          );
        }
      } else {
        setIsLoading(false);
        setError(`No local MP3 or stream found for "${target.title}".`);
      }
    },
    [currentSongId, ensureYouTubePlayer, error, hasInteracted, isPlaying, stopAll]
  );

  const togglePlay = useCallback(() => {
    playSong(currentSongId, { toggleIfCurrent: true });
  }, [currentSongId, playSong]);

  const playNext = useCallback(() => {
    const idx = SONGS.findIndex((s) => s.id === currentSongId);
    const nextSong = SONGS[(idx + 1) % SONGS.length];
    playSong(nextSong.id);
  }, [currentSongId, playSong]);

  const playPrev = useCallback(() => {
    const idx = SONGS.findIndex((s) => s.id === currentSongId);
    const prevSong = SONGS[(idx - 1 + SONGS.length) % SONGS.length];
    playSong(prevSong.id);
  }, [currentSongId, playSong]);

  useEffect(() => {
    playNextRef.current = playNext;
  }, [playNext]);

  const seek = useCallback((newTime) => {
    const clamped = Math.max(0, Number(newTime) || 0);
    if (sourceModeRef.current === 'local' && audioRef.current && Number.isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = Math.min(clamped, audioRef.current.duration);
      setCurrentTime(audioRef.current.currentTime);
    } else if (sourceModeRef.current === 'youtube' && ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.seekTo(clamped, true);
        setCurrentTime(clamped);
      } catch {
        // Ignore
      }
    }
  }, []);

  const setVolume = useCallback(
    (val) => {
      const clamped = Math.max(0, Math.min(1, Number(val)));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) setIsMuted(false);
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  // Cleanup YouTube player on unmount
  useEffect(() => {
    return () => {
      try {
        ytPlayerRef.current?.destroy?.();
      } catch {
        // Ignore
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      songs: SONGS,
      currentSong,
      currentSongId,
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
      playSong,
      togglePlay,
      playNext,
      playPrev,
      seek,
      setVolume,
      toggleMute,
      clearError,
      stopAudio: stopAll,
    }),
    [
      currentSong,
      currentSongId,
      sourceMode,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      isMuted,
      error,
      hasInteracted,
      playSong,
      togglePlay,
      playNext,
      playPrev,
      seek,
      setVolume,
      toggleMute,
      clearError,
      stopAll,
    ]
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>');
  return ctx;
}
