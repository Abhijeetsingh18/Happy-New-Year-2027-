import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Pause, Play, Sparkles, Zap } from 'lucide-react';
import { useMusic } from '../hooks/useMusicPlayer';
import { getSongById } from '../data/songs';
import { fireCelebrationBurst } from '../utils/confettiBurst';
import { triggerFireworksShow } from './FireworksCanvas';

export function CharacterCard({ character, onSelect, playSfx }) {
  const cardRef = useRef(null);
  const { currentSongId, isPlaying, playSong } = useMusic();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [reaction, setReaction] = useState('');
  const [reactionIdx, setReactionIdx] = useState(0);
  const [isReacting, setIsReacting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const song = getSongById(character.defaultSongId);
  const isTrackActive = currentSongId === song.id && isPlaying;

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const triggerReaction = () => {
    const nextLine = character.reactions[reactionIdx % character.reactions.length];
    setReactionIdx((prev) => prev + 1);
    setReaction(nextLine);
    setIsReacting(true);

    const sfxMap = {
      swag: 'sparkle',
      sleepy: 'sleepy',
      bounce: 'boing',
      drama: 'drama',
      glitch: 'glitch',
      sparkle: 'levelup',
    };
    playSfx?.(sfxMap[character.reactionType] || 'pop');
    fireCelebrationBurst({ x: 0.5, y: 0.5 });
    triggerFireworksShow(2);

    setTimeout(() => setIsReacting(false), 620);
  };

  const getReactionAnimate = () => {
    if (!isReacting) return { scale: 1, rotate: 0, y: 0 };
    switch (character.reactionType) {
      case 'bounce':
        return { scale: [1, 1.09, 0.96, 1.04, 1], y: [0, -14, 0, -6, 0] };
      case 'drama':
        return { scale: [1, 1.08, 1], rotate: [0, -6, 6, -4, 4, 0] };
      case 'glitch':
        return { x: [0, -5, 5, -4, 4, 0], scale: [1, 1.05, 1] };
      case 'sleepy':
        return { rotate: [0, -4, 3, 0], y: [0, 6, 0] };
      case 'sparkle':
        return { scale: [1, 1.1, 1], rotate: [0, 3, -3, 0] };
      default:
        return { scale: [1, 1.07, 1], rotate: [0, -2, 2, 0] };
    }
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className={`glass-card group relative flex flex-col overflow-hidden rounded-3xl ${character.borderGlow}`}
    >
      {/* Top glow strip */}
      <div
        aria-hidden="true"
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${character.accent}, ${character.secondary})`,
        }}
      />

      {/* Character image stage */}
      <div className="relative p-3 pb-0">
        <button
          type="button"
          onClick={triggerReaction}
          aria-label={`Click ${character.name} the ${character.title} for a funny reaction`}
          className={`relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${character.gradient} focus-visible:outline-2 focus-visible:outline-yellow-300`}
        >
          <motion.div animate={getReactionAnimate()} transition={{ duration: 0.55 }}>
            {!imgError ? (
              <img
                src={character.image}
                alt={`${character.name}, the ${character.title} 3D anime-inspired character`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex aspect-square w-full flex-col items-center justify-center p-6 text-center">
                <span className="text-7xl">{character.fallbackEmoji}</span>
                <span className="mt-2 font-fun text-lg text-white">{character.name}</span>
              </div>
            )}
          </motion.div>

          {/* Subtle vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090922]/90 via-[#090922]/30 to-transparent"
          />

          {/* Role badge */}
          <span
            className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#080820]/75 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md"
            style={{ boxShadow: `0 0 18px ${character.accent}55` }}
          >
            {character.fallbackEmoji} {character.title}
          </span>

          {/* Interactive tap hint */}
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-yellow-200 backdrop-blur-md transition group-hover:border-yellow-300/60">
            <Zap className="h-3 w-3" /> Tap me!
          </span>
        </button>

        {/* Funny reaction popup bubble */}
        <AnimatePresence>
          {reaction && (
            <motion.div
              key={reactionIdx}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              className="mt-2.5 rounded-2xl border border-yellow-300/35 bg-gradient-to-r from-purple-950/90 to-pink-950/85 px-3.5 py-2 text-xs font-medium leading-relaxed text-yellow-100 shadow-lg"
            >
              “{reaction}”
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold text-white">{character.name}</h3>
            <p className="text-xs font-medium text-purple-200/80">{character.personality}</p>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
            style={{
              backgroundColor: character.accent,
              boxShadow: `0 0 12px ${character.accent}`,
            }}
          />
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
          “{character.dialogue}”
        </p>

        {/* Actions */}
        <footer className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => {
              playSfx?.('pop');
              playSong(song.id, { toggleIfCurrent: true });
            }}
            aria-label={
              isTrackActive
                ? `Pause ${character.name}'s theme song ${song.title}`
                : `Play ${character.name}'s theme song ${song.title}`
            }
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              isTrackActive
                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200'
                : 'border-white/15 bg-white/5 text-slate-100 hover:border-purple-400/60 hover:bg-purple-500/20'
            }`}
          >
            {isTrackActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <Music2 className="h-3.5 w-3.5 opacity-80" />
            <span className="truncate">{isTrackActive ? 'Playing' : 'Theme'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx?.('sparkle');
              onSelect?.(character);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600/80 to-pink-600/80 px-3.5 py-2 text-xs font-semibold text-white transition hover:from-purple-500 hover:to-pink-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Wish
          </button>
        </footer>
      </div>
    </motion.article>
  );
}
