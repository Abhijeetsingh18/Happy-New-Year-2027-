import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Gift,
  Heart,
  Music2,
  Pause,
  Play,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { FRIENDS, getCharacterById } from '../data/friends';
import { getSongById } from '../data/songs';
import { useMusic } from '../hooks/useMusicPlayer';
import { useDialogModal } from '../hooks/useDialogModal';
import { fireGiftExplosion } from '../utils/confettiBurst';
import { triggerFireworksShow } from './FireworksCanvas';

const RELATIONS = ['All', 'Best Friend', 'College Friend', 'Childhood Friend', 'Special Friend', 'Crazy Friend', 'All Friends'];

export function FriendsSection({ playSfx }) {
  const [filter, setFilter] = useState('All');
  const [copiedSlug, setCopiedSlug] = useState('');
  const [secretFriend, setSecretFriend] = useState(null);
  const dialogRef = useRef(null);
  const { currentSongId, isPlaying, playSong } = useMusic();

  useDialogModal(dialogRef, Boolean(secretFriend), () => setSecretFriend(null));

  const filteredFriends = useMemo(() => {
    if (filter === 'All') return FRIENDS;
    return FRIENDS.filter((f) => f.relation === filter);
  }, [filter]);

  const buildShareUrl = (slug) => {
    if (typeof window === 'undefined') return `/wish/${slug}`;
    return `${window.location.origin}/wish/${slug}`;
  };

  const handleCopy = async (friend) => {
    const url = buildShareUrl(friend.slug);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(friend.slug);
      playSfx?.('sparkle');
      setTimeout(() => setCopiedSlug(''), 2200);
    } catch {
      window.prompt('Copy personalized link:', url);
    }
  };

  const handleWhatsAppShare = (friend) => {
    const url = buildShareUrl(friend.slug);
    const text = `Happy New Year 2027 ${friend.name}! 🎉✨ I made a special 3D anime wish page just for you (with your song & surprise gift!). Open it here: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="friends"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-cyan-200 uppercase">
          <Users className="h-3.5 w-3.5" />
          Personalized Friendship Cards
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight neon-heading sm:text-4xl lg:text-5xl">
          Dedicated Wishes For Every Legend
        </h2>
        <p className="mt-3 text-base text-slate-300 sm:text-lg">
          Each friend gets their own character, custom song, inside joke, surprise popup, and shareable WhatsApp link like{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-yellow-200">/wish/rahul</code>.
        </p>
      </motion.div>

      {/* Filter pills */}
      <div
        role="group"
        aria-label="Filter friends by relation"
        className="mt-9 flex flex-wrap justify-center gap-2"
      >
        {RELATIONS.map((rel) => {
          const active = filter === rel;
          return (
            <button
              key={rel}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(rel);
                playSfx?.('pop');
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-yellow-300/70 bg-gradient-to-r from-purple-600/60 to-pink-600/60 text-white shadow-[0_0_20px_rgba(236,72,153,0.35)]'
                  : 'border-white/12 bg-white/5 text-slate-300 hover:border-purple-400/45 hover:text-white'
              }`}
            >
              {rel}
            </button>
          );
        })}
      </div>

      {/* Cards grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredFriends.map((friend, idx) => {
          const char = getCharacterById(friend.characterId);
          const song = getSongById(friend.songId);
          const isTrackPlaying = currentSongId === song.id && isPlaying;
          const isCopied = copiedSlug === friend.slug;

          return (
            <motion.article
              key={friend.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              className="glass-card flex flex-col overflow-hidden rounded-3xl p-5 hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.22)]"
            >
              {/* Header with avatar */}
              <div className="flex items-center gap-4">
                <div
                  className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br p-[2px] ${friend.badgeColor}`}
                >
                  <img
                    src={char.image}
                    alt={`${char.name} representing ${friend.name}`}
                    loading="lazy"
                    className="h-full w-full rounded-[14px] object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-block rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-slate-950 uppercase ${friend.badgeColor}`}
                    >
                      {friend.relation}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-xl font-extrabold text-white">
                    {friend.name}
                  </h3>
                  <p className="truncate text-xs text-purple-200/80">
                    “{friend.nickname}” • {char.fallbackEmoji} {char.name}
                  </p>
                </div>
              </div>

              {/* Wish message */}
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-200">
                {friend.message}
              </p>

              {/* Funny joke box */}
              <div className="mt-3.5 rounded-2xl border border-yellow-300/20 bg-amber-500/8 px-3.5 py-2.5 text-xs leading-relaxed text-yellow-100">
                <span className="font-bold text-yellow-300">😂 Inside Joke: </span>
                {friend.joke}
              </div>

              {/* Song bar */}
              <div className="mt-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Music2 className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span className="truncate text-xs font-medium text-slate-200">{song.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx?.('pop');
                    playSong(song.id, { toggleIfCurrent: true });
                  }}
                  aria-label={
                    isTrackPlaying
                      ? `Pause ${friend.name}'s song ${song.title}`
                      : `Play ${friend.name}'s song ${song.title}`
                  }
                  className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-bold transition ${
                    isTrackPlaying
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-purple-500/35 text-purple-100 hover:bg-purple-500/55'
                  }`}
                >
                  {isTrackPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {isTrackPlaying ? 'Playing' : 'Play'}
                </button>
              </div>

              {/* Footer buttons */}
              <footer className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setSecretFriend(friend);
                    playSfx?.('gift');
                    fireGiftExplosion();
                    triggerFireworksShow(4);
                  }}
                  className="btn-neon-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  <Gift className="h-3.5 w-3.5" />
                  Surprise
                </button>

                <Link
                  to={`/wish/${friend.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  <Heart className="h-3.5 w-3.5" />
                  Open Page
                </Link>

                <button
                  type="button"
                  onClick={() => handleWhatsAppShare(friend)}
                  aria-label={`Share ${friend.name}'s 2027 wish on WhatsApp`}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 transition hover:bg-emerald-500/30"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(friend)}
                  aria-label={`Copy shareable link for ${friend.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15"
                >
                  {isCopied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </footer>
            </motion.article>
          );
        })}
      </div>

      {/* Surprise Wish Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="friend-surprise-title"
        className="app-dialog"
      >
        {secretFriend && (
          <div className="glass-panel relative overflow-hidden rounded-3xl border-yellow-300/45 p-6 text-center sm:p-8">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close surprise wish dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-300 via-pink-500 to-purple-600 text-4xl shadow-[0_0_40px_rgba(250,204,21,0.5)]">
              🎁
            </div>
            <p className="text-xs font-bold tracking-[0.2em] text-yellow-300 uppercase">
              Secret Friendship Note
            </p>
            <h3
              id="friend-surprise-title"
              className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl"
            >
              For {secretFriend.name} ({secretFriend.nickname})
            </h3>
            <p className="mx-auto mt-4 max-w-lg rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-100 sm:text-base">
              {secretFriend.secretWish}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to={`/wish/${secretFriend.slug}`}
                onClick={() => dialogRef.current?.close()}
                className="btn-neon-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
              >
                Open Full Greeting Page
              </Link>
              <button
                type="button"
                onClick={() => handleWhatsAppShare(secretFriend)}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-5 py-2.5 text-sm font-bold text-emerald-100 transition hover:bg-emerald-500/30"
              >
                <Share2 className="h-4 w-4" />
                Share on WhatsApp
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
