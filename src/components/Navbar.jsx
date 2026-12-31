import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Gift,
  Menu,
  Music2,
  Pause,
  Play,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
  Gamepad2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMusic } from '../hooks/useMusicPlayer';

const NAV_LINKS = [
  { label: 'Home', to: '/#hero', icon: Sparkles },
  { label: 'Characters', to: '/#characters', icon: Gamepad2 },
  { label: 'Friends', to: '/#friends', icon: Users },
  { label: 'Gifts', to: '/#gifts', icon: Gift },
  { label: 'Playlist', to: '/#playlist', icon: Music2 },
];

export function Navbar({ sfxMuted, onToggleSfx }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isPlaying, togglePlay, currentSong } = useMusic();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, to) => {
    setDrawerOpen(false);
    if (to.startsWith('/#')) {
      e.preventDefault();
      const id = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '/#hero')}
          className="flex shrink-0 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 text-base shadow-[0_0_20px_rgba(236,72,153,0.45)]">
            🎆
          </span>
          <span className="hidden sm:inline">
            NY <span className="neon-text-2027">2027</span> Squad
          </span>
          <span className="sm:hidden neon-text-2027">2027</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.to}
                    onClick={(e) => handleNavClick(e, item.to)}
                    className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-yellow-200"
                  >
                    <Icon className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxMuted ? 'Unmute funny sound effects' : 'Mute funny sound effects'}
            aria-pressed={!sfxMuted}
            className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              sfxMuted
                ? 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
            }`}
          >
            {sfxMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{sfxMuted ? 'SFX Off' : 'SFX On'}</span>
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${currentSong.title}` : `Play ${currentSong.title}`}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-pink-400/40 bg-gradient-to-r from-purple-600/40 to-pink-600/40 px-3 text-xs font-semibold text-white transition hover:border-yellow-300/60"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Music'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-100 transition hover:bg-white/15 lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.to}
                      onClick={(e) => handleNavClick(e, item.to)}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-pink-400/50 hover:bg-pink-500/15"
                    >
                      <Icon className="h-4 w-4 text-yellow-300" aria-hidden="true" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <Link
                  to="/wish/bestfriend"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-yellow-400/35 bg-amber-500/15 px-3.5 py-2.5 text-sm font-medium text-yellow-200 transition hover:bg-amber-500/25"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  VIP Wish
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
