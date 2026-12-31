import { Link } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { FRIENDS } from '../data/friends';

export function Footer() {
  return (
    <footer className="relative z-10 mt-10 border-t border-white/10 bg-[#040412]/80 px-4 pb-32 pt-12 backdrop-blur-lg sm:px-6 sm:pb-28">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400">
              🎆
            </span>
            <span>
              Happy New Year <span className="neon-text-2027">2027</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
            New Year, New Memories, Same Crazy Friends! Built for unforgettable laughs, music, and midnight fireworks.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-yellow-300 uppercase">
            Quick Jump
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <a href="/#hero" className="transition hover:text-cyan-200">
                Welcome Stage
              </a>
            </li>
            <li>
              <a href="/#characters" className="transition hover:text-cyan-200">
                6 Anime Characters
              </a>
            </li>
            <li>
              <a href="/#friends" className="transition hover:text-cyan-200">
                Friendship Wishes
              </a>
            </li>
            <li>
              <a href="/#gifts" className="transition hover:text-cyan-200">
                Surprise Gift Vault
              </a>
            </li>
            <li>
              <a href="/#playlist" className="transition hover:text-cyan-200">
                Music Playlist
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-fuchsia-300 uppercase">
            Shareable Friend Links
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {FRIENDS.map((f) => (
              <li key={f.slug}>
                <Link
                  to={`/wish/${f.slug}`}
                  className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-yellow-300/60 hover:text-yellow-200"
                >
                  <Sparkles className="h-3 w-3 text-pink-300" />
                  /wish/{f.slug}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
        <p className="inline-flex items-center gap-1.5">
          Crafted with <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" /> for the best friends in 2027.
        </p>
        <p>Celebrate all year long ✨ Ready for Vercel</p>
      </div>
    </footer>
  );
}
