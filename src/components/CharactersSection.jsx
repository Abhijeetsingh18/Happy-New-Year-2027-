import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play, Shuffle, Sparkles, X } from 'lucide-react';
import { CHARACTERS } from '../data/friends';
import { getSongById } from '../data/songs';
import { useMusic } from '../hooks/useMusicPlayer';
import { useDialogModal } from '../hooks/useDialogModal';
import { CharacterCard } from './CharacterCard';
import { fireCelebrationBurst } from '../utils/confettiBurst';

export function CharactersSection({ playSfx }) {
  const [activeChar, setActiveChar] = useState(null);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const dialogRef = useRef(null);
  const { currentSongId, isPlaying, playSong } = useMusic();

  useDialogModal(dialogRef, Boolean(activeChar), () => setActiveChar(null));

  const activeSong = activeChar ? getSongById(activeChar.defaultSongId) : null;
  const activePlaying = activeSong && currentSongId === activeSong.id && isPlaying;

  return (
    <section
      id="characters"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-fuchsia-200 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
          6 Original 3D Anime Squad Members
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight neon-heading sm:text-4xl lg:text-5xl">
          Meet The Crazy 2027 Crew
        </h2>
        <p className="mt-3 text-base text-slate-300 sm:text-lg">
          Tap any character to unlock their funny reaction, dialogue, sound effect, and personal theme track!
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CHARACTERS.map((char, idx) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
          >
            <CharacterCard
              character={char}
              playSfx={playSfx}
              onSelect={(selected) => {
                setQuoteIdx(0);
                setActiveChar(selected);
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Native accessible modal dialog for character wish */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="character-dialog-title"
        className="app-dialog"
      >
        {activeChar && (
          <div className="glass-panel relative overflow-hidden rounded-3xl border-purple-400/40 p-5 sm:p-7">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close character wish dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-100 transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 sm:grid-cols-[200px_1fr] sm:items-center">
              <div className={`overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${activeChar.gradient}`}>
                <img
                  src={activeChar.image}
                  alt={`${activeChar.name} - ${activeChar.title}`}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
                  {activeChar.fallbackEmoji} {activeChar.title}
                </p>
                <h3
                  id="character-dialog-title"
                  className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl"
                >
                  {activeChar.name}’s 2027 Wish
                </h3>
                <p className="mt-1 text-xs font-medium text-purple-200/80">
                  {activeChar.personality}
                </p>

                <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-sm leading-relaxed text-slate-100">
                  {activeChar.wish}
                </p>

                <div className="mt-3 rounded-2xl border border-yellow-300/25 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-yellow-100">
                  “{activeChar.reactions[quoteIdx % activeChar.reactions.length]}”
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteIdx((i) => i + 1);
                      playSfx?.('boing');
                      fireCelebrationBurst();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-300/40 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-yellow-200 transition hover:bg-amber-500/25"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    Another Reaction
                  </button>

                  {activeSong && (
                    <button
                      type="button"
                      onClick={() => playSong(activeSong.id, { toggleIfCurrent: true })}
                      className="btn-neon-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      {activePlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      <Music2 className="h-3.5 w-3.5" />
                      {activePlaying ? 'Pause Theme' : `Play ${activeSong.title}`}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
