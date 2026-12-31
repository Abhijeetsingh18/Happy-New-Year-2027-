import { useMemo, useState } from 'react';
import { ExternalLink, FolderOpen, Music2, Pause, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { SONG_ARTIST_FILTERS, SONGS } from '../data/songs';
import { useMusic } from '../hooks/useMusicPlayer';

export function PlaylistSection({ playSfx }) {
  const { currentSongId, isPlaying, playSong } = useMusic();
  const [artistFilter, setArtistFilter] = useState('All');

  const visibleSongs = useMemo(() => {
    if (artistFilter === 'All') return SONGS;
    return SONGS.filter((song) => song.artistGroup === artistFilter);
  }, [artistFilter]);

  return (
    <section
      id="playlist"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-purple-200 uppercase">
          <Music2 className="h-3.5 w-3.5" />
          Hindi Friends & 2027 Soundtrack
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight neon-heading sm:text-4xl lg:text-5xl">
          Dedicated Hindi Playlist
        </h2>
        <p className="mt-3 text-base text-slate-300 sm:text-lg">
          Hit <strong>Play</strong> to stream all 16 songs right inside the app — featuring{' '}
          <strong>Arijit Singh</strong>, <strong>Vishal Pandey</strong>, <strong>Banjaare</strong>,{' '}
          <strong>Roni</strong>, <strong>Afsr</strong>, and classic Hindi friendship hits!
        </p>
      </motion.div>

      {/* Artist filter pills */}
      <div
        role="group"
        aria-label="Filter songs by artist"
        className="mt-8 flex flex-wrap justify-center gap-2"
      >
        {SONG_ARTIST_FILTERS.map((group) => {
          const active = artistFilter === group;
          return (
            <button
              key={group}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setArtistFilter(group);
                playSfx?.('pop');
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-yellow-300/70 bg-gradient-to-r from-purple-600/65 to-pink-600/65 text-white shadow-[0_0_20px_rgba(236,72,153,0.35)]'
                  : 'border-white/12 bg-white/5 text-slate-300 hover:border-purple-400/45 hover:text-white'
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {visibleSongs.map((song, idx) => {
          const isCurrent = currentSongId === song.id;
          const isThisPlaying = isCurrent && isPlaying;
          return (
            <motion.article
              key={song.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.32, delay: (idx % 4) * 0.04 }}
              className={`glass-card flex items-center gap-3.5 rounded-2xl p-4 transition sm:gap-4 ${
                isCurrent
                  ? 'border-cyan-400/65 shadow-[0_0_28px_rgba(34,211,238,0.2)]'
                  : 'hover:border-purple-400/50'
              }`}
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 text-2xl"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${song.accent}55, rgba(12,12,34,0.92))`,
                }}
              >
                <span aria-hidden="true">{song.emoji}</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-bold text-white">
                  {song.title}
                </p>
                <p className="truncate text-xs text-purple-200/85">
                  {song.artist}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-cyan-200/75">
                  {song.mood} • <code className="text-cyan-200">{song.file.split('/').pop()}</code>
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {song.searchUrl && (
                  <a
                    href={song.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Search ${song.title} by ${song.artist} on YouTube`}
                    className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 text-[11px] font-semibold text-slate-200 transition hover:border-yellow-300/60 hover:text-yellow-200"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Official</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    playSfx?.('pop');
                    playSong(song.id, { toggleIfCurrent: true });
                  }}
                  aria-label={
                    isThisPlaying
                      ? `Pause ${song.title} by ${song.artist}`
                      : `Play ${song.title} by ${song.artist}`
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                    isThisPlaying
                      ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.55)]'
                      : 'bg-purple-500/35 text-white hover:bg-purple-500/60'
                  }`}
                >
                  {isThisPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-[1px]" />
                  )}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Clear honest setup note */}
      <div className="glass-panel mt-8 flex flex-col gap-3 rounded-2xl border-amber-300/30 p-5 sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-yellow-300">
          <FolderOpen className="h-5 w-5" />
        </div>
        <div className="text-xs leading-relaxed text-slate-200 sm:text-sm">
          <p className="font-bold text-yellow-200">Dual-Mode Music Player Active</p>
          <p className="mt-0.5 text-slate-300">
            Every song plays as audio directly inside the bottom music bar with zero video popup. If you prefer offline playback,
            drop matching MP3 files inside{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">public/music/</code>{' '}
            and the player will automatically switch to your local MP3!
          </p>
        </div>
      </div>
    </section>
  );
}
