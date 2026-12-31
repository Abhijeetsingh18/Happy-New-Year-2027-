import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Gift,
  Music2,
  Pause,
  Play,
  Share2,
  Sparkles,
} from 'lucide-react';
import { CHARACTERS, FRIENDS, getCharacterById, getFriendBySlug } from '../data/friends';
import { getSongById } from '../data/songs';
import { useMusic } from '../hooks/useMusicPlayer';
import { fireGiftExplosion } from '../utils/confettiBurst';
import { triggerFireworksShow } from '../components/FireworksCanvas';

function formatSlugToName(slug = '') {
  return slug
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ') || 'Best Friend';
}

export function WishPage({ playSfx }) {
  const { slug } = useParams();
  const { currentSongId, isPlaying, playSong } = useMusic();
  const [giftRevealed, setGiftRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const matchedFriend = getFriendBySlug(slug);
  const displayFriend = matchedFriend || {
    slug: slug || 'friend',
    name: formatSlugToName(slug),
    nickname: 'Certified Legend',
    relation: 'Awesome Friend',
    characterId: CHARACTERS[Math.abs((slug || 'a').charCodeAt(0)) % CHARACTERS.length].id,
    songId: 'yaaron-kk',
    badgeColor: 'from-purple-500 via-pink-500 to-yellow-400',
    message: `Happy New Year 2027, ${formatSlugToName(slug)}! Wishing you massive wins, wild laughs, glowing health, and unforgettable memories all year long!`,
    joke: '2027 mein bhi "gym kal se pakka" aur "5 minute mein nikal raha hoon" zindabad!',
    secretWish: `So glad to have you in my life, ${formatSlugToName(slug)}! May 2027 be your happiest chapter yet. 🎉💖`,
  };

  const character = getCharacterById(displayFriend.characterId);
  const song = getSongById(displayFriend.songId);
  const isTrackPlaying = currentSongId === song.id && isPlaying;

  useEffect(() => {
    document.title = `Happy New Year 2027, ${displayFriend.name}! ✨`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    triggerFireworksShow(4);
    return () => {
      document.title = 'Happy New Year 2027 ✨ | Anime Friends Celebration';
    };
  }, [displayFriend.name]);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/wish/${displayFriend.slug}`
      : `/wish/${displayFriend.slug}`;

  const handleWhatsAppShare = () => {
    const text = `Happy New Year 2027 ${displayFriend.name}! 🎉✨ Open your personalized 3D anime greeting card, song & surprise gift here: ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      playSfx?.('sparkle');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy this link:', shareUrl);
    }
  };

  return (
    <main id="main-content" className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Celebration
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 sm:text-sm"
          >
            <Share2 className="h-4 w-4" />
            WhatsApp Share
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/15 sm:text-sm"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
        </div>
      </div>

      {/* Main Personalized Card */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="glass-panel overflow-hidden rounded-[2rem] border-purple-400/40 p-6 sm:p-10"
      >
        <div className="grid items-center gap-8 md:grid-cols-[290px_1fr]">
          {/* Character portrait */}
          <div className="mx-auto w-full max-w-[290px]">
            <div
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-[3px] shadow-[0_0_50px_rgba(236,72,153,0.3)] ${displayFriend.badgeColor}`}
            >
              <img
                src={character.image}
                alt={`${character.name}, assigned 3D anime character for ${displayFriend.name}`}
                className="aspect-square w-full rounded-[22px] object-cover"
              />
            </div>
            <p className="mt-3 text-center text-xs font-semibold tracking-wider text-purple-200 uppercase">
              {character.fallbackEmoji} {character.name} • {character.title}
            </p>
          </div>

          {/* Greeting text */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300/45 bg-amber-500/12 px-3.5 py-1 text-xs font-bold tracking-widest text-yellow-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {displayFriend.relation} • 2027 Wish
            </span>

            <h1 className="mt-4 font-display text-3xl font-black leading-tight text-white sm:text-5xl">
              Happy New Year 2027,{' '}
              <span className="neon-text-2027">{displayFriend.name}!</span>
            </h1>

            <p className="mt-1 text-sm font-medium text-cyan-200">
              “{displayFriend.nickname}” — this page was crafted just for you ✨
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-100 sm:text-lg">
              {displayFriend.message}
            </p>

            <div className="mt-5 rounded-2xl border border-yellow-300/25 bg-amber-500/10 p-4 text-sm text-yellow-100">
              <span className="font-bold text-yellow-300">😂 Squad Roast: </span>
              {displayFriend.joke}
            </div>

            {/* Song & Surprise Controls */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  playSfx?.('pop');
                  playSong(song.id, { toggleIfCurrent: true });
                }}
                className="btn-neon-primary inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white"
              >
                {isTrackPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <Music2 className="h-4 w-4" />
                {isTrackPlaying ? 'Pause Your Song' : `Play "${song.title}"`}
              </button>

              <button
                type="button"
                onClick={() => {
                  setGiftRevealed(true);
                  playSfx?.('gift');
                  fireGiftExplosion();
                  triggerFireworksShow(6);
                }}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-400/50 bg-pink-500/20 px-5 py-3 text-sm font-bold text-pink-100 transition hover:bg-pink-500/30"
              >
                <Gift className="h-4 w-4" />
                {giftRevealed ? 'Fire Again! 🎆' : 'Open Secret Gift'}
              </button>
            </div>

            {giftRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-5 rounded-2xl border border-cyan-400/45 bg-gradient-to-r from-cyan-950/75 via-purple-950/75 to-pink-950/75 p-4 text-sm leading-relaxed text-cyan-100 shadow-lg"
              >
                <p className="font-display text-base font-extrabold text-yellow-300">
                  🎁 Secret Unlocked!
                </p>
                <p className="mt-1">{displayFriend.secretWish}</p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.article>

      {/* Explore other friends */}
      <section className="mt-12">
        <h2 className="text-center font-display text-xl font-bold text-purple-100">
          More Personalized Squad Pages
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {FRIENDS.filter((f) => f.slug !== displayFriend.slug).map((f) => (
            <Link
              key={f.slug}
              to={`/wish/${f.slug}`}
              className="glass-card rounded-full px-4 py-2 text-xs font-semibold text-slate-100 hover:border-yellow-300/60 hover:text-yellow-200 sm:text-sm"
            >
              ✨ {f.name} ({f.relation})
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
