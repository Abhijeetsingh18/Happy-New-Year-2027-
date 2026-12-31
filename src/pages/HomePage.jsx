import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  Music2,
  Pause,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { HeroMascot3D } from '../components/HeroMascot3D';
import { FloatingBalloons } from '../components/FloatingBalloons';
import { CharactersSection } from '../components/CharactersSection';
import { FriendsSection } from '../components/FriendsSection';
import { InteractivePlayground } from '../components/InteractivePlayground';
import { SurpriseGiftsSection } from '../components/SurpriseGiftsSection';
import { PlaylistSection } from '../components/PlaylistSection';
import { triggerFireworksShow } from '../components/FireworksCanvas';
import { useMusic } from '../hooks/useMusicPlayer';
import { fireCelebrationBurst, fireSideCannons } from '../utils/confettiBurst';
import { ANIME_DIALOGUES } from '../data/dialogues';

const MASCOT_QUOTES = [
  'Yooo! Happy New Year 2027! Tap Enter & let’s party! 🎆',
  ...ANIME_DIALOGUES.slice(0, 5),
];

export function HomePage({ playSfx }) {
  const { currentSong, isPlaying, togglePlay } = useMusic();
  const [mascotBoost, setMascotBoost] = useState(false);
  const [mascotLine, setMascotLine] = useState(MASCOT_QUOTES[0]);
  const [mascotIdx, setMascotIdx] = useState(0);

  const handleEnterCelebration = () => {
    playSfx?.('gift');
    fireSideCannons();
    triggerFireworksShow(6);
    document.getElementById('characters')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMascotTap = () => {
    const nextIdx = (mascotIdx + 1) % MASCOT_QUOTES.length;
    setMascotIdx(nextIdx);
    setMascotLine(MASCOT_QUOTES[nextIdx]);
    setMascotBoost(true);
    playSfx?.('boing');
    fireCelebrationBurst({ x: 0.72, y: 0.45 });
    triggerFireworksShow(3);
    setTimeout(() => setMascotBoost(false), 1100);
  };

  return (
    <main id="main-content" className="relative z-10 overflow-x-clip">
      {/* HERO WELCOME SCREEN */}
      <section
        id="hero"
        className="relative flex min-h-[calc(100dvh-5rem)] items-center px-4 pb-16 pt-8 sm:px-6 lg:pt-12"
      >
        <div aria-hidden="true" className="cyber-grid pointer-events-none absolute inset-0" />
        <FloatingBalloons />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            {/* Glowing all-2027 edition badge (never a stale countdown) */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300/45 bg-amber-500/12 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-yellow-200 uppercase shadow-[0_0_24px_rgba(250,204,21,0.2)]">
                <Sparkles className="h-3.5 w-3.5" />
                2027 Celebration Edition
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Fireworks Mode
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl xl:text-7xl">
              Happy New Year{' '}
              <span className="mt-1 block text-6xl sm:text-7xl xl:text-8xl neon-text-2027">
                2027
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-purple-100 sm:text-xl lg:mx-0">
              New Year, New Memories, Same Crazy Friends!
            </p>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0">
              Explore 6 funny original 3D anime characters, play dedicated friend songs, unwrap exploding gift boxes, and share personalized greeting links!
            </p>

            {/* Glowing countdown-style celebration stat tiles */}
            <div className="mx-auto mt-7 grid max-w-md grid-cols-4 gap-2.5 sm:gap-3 lg:mx-0">
              {[
                { val: '2027', label: 'Year' },
                { val: '365', label: 'Memories' },
                { val: '06', label: 'Heroes' },
                { val: '∞', label: 'Laughs' },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="glass-card rounded-2xl border-purple-400/30 px-2 py-3 text-center"
                >
                  <p className="font-display text-xl font-black text-yellow-200 sm:text-2xl">
                    {tile.val}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-purple-200/80 uppercase">
                    {tile.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <button
                type="button"
                onClick={handleEnterCelebration}
                className="btn-neon-primary inline-flex items-center gap-2 rounded-2xl px-7 py-4 text-base font-extrabold text-white"
              >
                <Zap className="h-5 w-5" />
                Enter The Celebration
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx?.('pop');
                  togglePlay();
                }}
                aria-label={isPlaying ? `Pause ${currentSong.title}` : `Play ${currentSong.title}`}
                className="glass-card inline-flex items-center gap-2.5 rounded-2xl border-cyan-400/40 px-5 py-4 text-sm font-bold text-cyan-100 hover:border-yellow-300/60 hover:text-white"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <Music2 className="h-4 w-4 text-pink-300" />
                <span>{isPlaying ? 'Pause Music' : 'Play Music'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right live 3D mascot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={mascotIdx}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="glass-panel mb-2 max-w-xs rounded-2xl border-yellow-300/35 px-4 py-2.5 text-center text-xs font-semibold text-yellow-100 shadow-[0_0_25px_rgba(168,85,247,0.3)] sm:text-sm"
              >
                {mascotLine}
              </motion.div>
            </AnimatePresence>

            <HeroMascot3D onMascotClick={handleMascotTap} boosted={mascotBoost} />
          </motion.div>
        </div>
      </section>

      <CharactersSection playSfx={playSfx} />
      <FriendsSection playSfx={playSfx} />
      <InteractivePlayground playSfx={playSfx} />
      <SurpriseGiftsSection playSfx={playSfx} />
      <PlaylistSection playSfx={playSfx} />
    </main>
  );
}
