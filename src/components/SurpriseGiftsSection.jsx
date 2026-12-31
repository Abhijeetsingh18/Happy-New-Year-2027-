import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, Star, X } from 'lucide-react';
import { SURPRISE_GIFTS } from '../data/dialogues';
import { getCharacterById } from '../data/friends';
import { useDialogModal } from '../hooks/useDialogModal';
import { fireGiftExplosion } from '../utils/confettiBurst';
import { triggerFireworksShow } from './FireworksCanvas';

export function SurpriseGiftsSection({ playSfx }) {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);
  const dialogRef = useRef(null);

  useDialogModal(dialogRef, Boolean(activeGift), () => setActiveGift(null));

  const openGift = (gift) => {
    if (!openedIds.includes(gift.id)) {
      setOpenedIds((prev) => [...prev, gift.id]);
    }
    setActiveGift(gift);
    playSfx?.('gift');
    fireGiftExplosion();
    triggerFireworksShow(5);
  };

  const activeChar = activeGift ? getCharacterById(activeGift.characterId) : null;

  return (
    <section
      id="gifts"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-yellow-200 uppercase">
          <Gift className="h-3.5 w-3.5" />
          Interactive Surprise Vault
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight neon-heading sm:text-4xl lg:text-5xl">
          Unwrap Your 2027 Surprises
        </h2>
        <p className="mt-3 text-base text-slate-300 sm:text-lg">
          Click any glowing gift box for confetti explosions, fireworks, and a secret friendship reward.
          Don’t miss the golden Best Friend VIP Box!
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SURPRISE_GIFTS.map((gift, idx) => {
          const opened = openedIds.includes(gift.id);
          return (
            <motion.button
              key={gift.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openGift(gift)}
              className={`glass-card group relative flex cursor-pointer flex-col items-center rounded-3xl p-6 text-center focus-visible:outline-2 focus-visible:outline-yellow-300 ${
                gift.featured
                  ? 'border-yellow-300/50 shadow-[0_0_40px_rgba(250,204,21,0.22)]'
                  : 'hover:border-pink-400/55'
              }`}
            >
              {gift.featured && (
                <span className="absolute -top-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 px-3 py-0.5 text-[11px] font-extrabold tracking-wide text-slate-950 uppercase shadow-lg">
                  <Star className="h-3 w-3 fill-current" /> Best Friend Special
                </span>
              )}

              {/* Animated CSS 3D Gift Box */}
              <div className="relative my-6 flex h-32 w-32 flex-col items-center justify-end">
                {/* Glow underneath */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-8 rounded-full bg-gradient-to-r ${gift.color} opacity-55 blur-xl transition duration-300 group-hover:opacity-90`}
                />

                {/* Lid */}
                <motion.div
                  animate={
                    opened
                      ? { y: -36, rotate: -18, x: -10 }
                      : { y: 0, rotate: 0, x: 0 }
                  }
                  transition={{ type: 'spring', stiffness: 210, damping: 14 }}
                  className={`relative z-20 flex h-8 w-28 items-center justify-center rounded-xl bg-gradient-to-r ${gift.lidColor} shadow-lg`}
                >
                  {/* Bow loops */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-4 left-7 h-5 w-7 -rotate-12 rounded-full border-4"
                    style={{ borderColor: gift.ribbonColor }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-4 right-7 h-5 w-7 rotate-12 rounded-full border-4"
                    style={{ borderColor: gift.ribbonColor }}
                  />
                  <div
                    aria-hidden="true"
                    className="h-full w-4 rounded-sm"
                    style={{ backgroundColor: gift.ribbonColor }}
                  />
                </motion.div>

                {/* Popping emoji when opened */}
                {opened && (
                  <motion.span
                    initial={{ scale: 0, y: 12 }}
                    animate={{ scale: 1.25, y: -22 }}
                    className="absolute top-2 z-10 text-3xl"
                    aria-hidden="true"
                  >
                    {gift.emoji}
                  </motion.span>
                )}

                {/* Box body */}
                <div
                  className={`relative z-10 -mt-1 flex h-20 w-24 items-center justify-center rounded-b-2xl bg-gradient-to-br ${gift.color} shadow-[0_14px_30px_rgba(0,0,0,0.45)]`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 w-4"
                    style={{ backgroundColor: gift.ribbonColor }}
                  />
                  <Sparkles className="relative z-10 h-6 w-6 text-white/90 drop-shadow" />
                </div>
              </div>

              <h3 className="font-display text-lg font-extrabold text-white">{gift.label}</h3>
              <p className="mt-1 text-xs text-purple-200/80">{gift.subtitle}</p>
              <span
                className={`mt-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                  opened
                    ? 'bg-emerald-500/20 text-emerald-200'
                    : 'bg-white/10 text-yellow-200 group-hover:bg-yellow-300/20'
                }`}
              >
                {opened ? 'Opened • View Again' : 'Tap to Unwrap ✨'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Surprise Reveal Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="gift-reveal-title"
        className="app-dialog"
      >
        {activeGift && (
          <div className="glass-panel relative overflow-hidden rounded-3xl border-yellow-300/45 p-6 text-center sm:p-8">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close surprise box reveal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex items-center justify-center gap-4">
              {activeChar && (
                <img
                  src={activeChar.image}
                  alt={activeChar.name}
                  className="h-20 w-20 rounded-2xl border-2 border-yellow-300/60 object-cover shadow-lg"
                />
              )}
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 via-pink-500 to-purple-600 text-4xl shadow-[0_0_35px_rgba(250,204,21,0.45)]">
                {activeGift.emoji}
              </div>
            </div>

            <p className="mt-4 text-xs font-bold tracking-[0.22em] text-yellow-300 uppercase">
              {activeGift.subtitle}
            </p>
            <h3
              id="gift-reveal-title"
              className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl"
            >
              {activeGift.headline}
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
              {activeGift.message}
            </p>

            <div className="mx-auto mt-4 max-w-lg rounded-2xl border border-cyan-400/35 bg-cyan-500/12 px-4 py-3 text-xs font-semibold text-cyan-100 sm:text-sm">
              {activeGift.bonus}
            </div>

            <button
              type="button"
              onClick={() => {
                playSfx?.('sparkle');
                fireGiftExplosion();
                triggerFireworksShow(5);
              }}
              className="btn-neon-primary mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white"
            >
              <Sparkles className="h-4 w-4" />
              Fire More Fireworks!
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
