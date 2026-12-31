import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Flame,
  MessageSquareQuote,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  ANIME_DIALOGUES,
  CRAZY_QUIZ_QUESTIONS,
  FUNNY_WISHES,
  getCrazyResult,
} from '../data/dialogues';
import { fireCelebrationBurst, fireGoldStarShower } from '../utils/confettiBurst';
import { triggerFireworksShow } from './FireworksCanvas';

const FLOAT_EMOJIS = ['🎉', '✨', '🥳', '🔥', '😂', '💖', '🎆', '👑', '🐼'];

export function InteractivePlayground({ playSfx }) {
  const [wishIdx, setWishIdx] = useState(0);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [wishText, setWishText] = useState('');
  const [wishesSent, setWishesSent] = useState([
    'Unlimited biryani & zero Monday alarms in 2027! 🍛',
  ]);
  const [burstEmojis, setBurstEmojis] = useState([]);

  // Crazy quiz state
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const spawnEmojiPop = () => {
    const id = Date.now() + Math.random();
    const emoji = FLOAT_EMOJIS[Math.floor(Math.random() * FLOAT_EMOJIS.length)];
    const left = 18 + Math.random() * 64;
    setBurstEmojis((prev) => [...prev.slice(-8), { id, emoji, left }]);
    setTimeout(() => {
      setBurstEmojis((prev) => prev.filter((item) => item.id !== id));
    }, 1250);
  };

  const nextWish = () => {
    setWishIdx((prev) => {
      let next = Math.floor(Math.random() * FUNNY_WISHES.length);
      if (next === prev) next = (prev + 1) % FUNNY_WISHES.length;
      return next;
    });
    playSfx?.('sparkle');
    spawnEmojiPop();
    fireCelebrationBurst({ x: 0.35, y: 0.55 });
  };

  const nextDialogue = () => {
    setDialogueIdx((prev) => {
      let next = Math.floor(Math.random() * ANIME_DIALOGUES.length);
      if (next === prev) next = (prev + 1) % ANIME_DIALOGUES.length;
      return next;
    });
    playSfx?.('boing');
    spawnEmojiPop();
  };

  const handleWishSubmit = (e) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed) {
      playSfx?.('pop');
      return;
    }
    setWishesSent((prev) => [trimmed, ...prev.slice(0, 4)]);
    setWishText('');
    playSfx?.('levelup');
    fireGoldStarShower();
    triggerFireworksShow(4);
    spawnEmojiPop();
  };

  const handleQuizAnswer = (points) => {
    const updatedScore = quizScore + points;
    playSfx?.('pop');
    if (quizStep + 1 < CRAZY_QUIZ_QUESTIONS.length) {
      setQuizScore(updatedScore);
      setQuizStep((s) => s + 1);
    } else {
      setQuizScore(updatedScore);
      setQuizDone(true);
      playSfx?.('levelup');
      fireCelebrationBurst({ x: 0.5, y: 0.5 });
      triggerFireworksShow(3);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizDone(false);
    playSfx?.('pop');
  };

  const quizResult = getCrazyResult(quizScore);

  return (
    <section
      id="playground"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24"
    >
      {/* Floating emoji reactions */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-24 z-50">
        <AnimatePresence>
          {burstEmojis.map((item) => (
            <motion.span
              key={item.id}
              initial={{ opacity: 1, y: 0, scale: 0.7 }}
              animate={{ opacity: 0, y: -180, scale: 1.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: 'easeOut' }}
              className="absolute text-3xl sm:text-4xl"
              style={{ left: `${item.left}%` }}
            >
              {item.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/35 bg-pink-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-pink-200 uppercase">
          <Flame className="h-3.5 w-3.5 text-yellow-300" />
          Funny Anime Playground
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight neon-heading sm:text-4xl lg:text-5xl">
          Chaos, Wishes & Vibes Lab
        </h2>
        <p className="mt-3 text-base text-slate-300 sm:text-lg">
          Spin random funny wishes, unlock iconic anime dialogues, launch a wish into the sky, and test your 2027 craziness level!
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Random Wish Generator */}
        <article className="glass-card flex flex-col justify-between rounded-3xl p-6 hover:border-yellow-300/45">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-yellow-300">
                <Wand2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Random Funny Wish Generator
                </h3>
                <p className="text-xs text-purple-200/80">Instant comedy blessing for 2027</p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={wishIdx}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-5 min-h-[96px] rounded-2xl border border-yellow-300/25 bg-gradient-to-br from-purple-950/70 via-indigo-950/70 to-amber-950/35 p-4 text-base font-medium leading-relaxed text-yellow-50"
              >
                {FUNNY_WISHES[wishIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={nextWish}
            className="btn-neon-primary mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
          >
            <Shuffle className="h-4 w-4" />
            Generate Funny Wish
          </button>
        </article>

        {/* Random Anime Dialogue Generator */}
        <article className="glass-card flex flex-col justify-between rounded-3xl p-6 hover:border-cyan-400/45">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                <MessageSquareQuote className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Random Anime Dialogue Generator
                </h3>
                <p className="text-xs text-purple-200/80">Certified group-chat classics</p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={dialogueIdx}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="mt-5 flex min-h-[96px] items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/60 via-indigo-950/70 to-purple-950/60 p-4 text-center font-fun text-lg font-semibold leading-snug text-cyan-100 sm:text-xl"
              >
                “{ANIME_DIALOGUES[dialogueIdx]}”
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={nextDialogue}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/20 px-5 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-500/30 hover:text-white"
          >
            <Sparkles className="h-4 w-4" />
            Drop Next Dialogue
          </button>
        </article>

        {/* Make a New Year Wish */}
        <article className="glass-card rounded-3xl p-6 hover:border-pink-400/45">
          <h3 className="font-display text-xl font-bold text-white">
            Make a New Year 2027 Wish ✨
          </h3>
          <p className="mt-1 text-xs text-purple-200/80">
            Launch your wish into the neon sky with fireworks!
          </p>

          <form onSubmit={handleWishSubmit} className="mt-4 space-y-3">
            <label htmlFor="ny-wish-input" className="sr-only">
              Write your New Year 2027 wish
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                id="ny-wish-input"
                type="text"
                maxLength={120}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Example: Clear all exams, travel & buy a PS6!"
                className="flex-1 rounded-xl border border-white/15 bg-[#0a0b26]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-pink-400/70 focus:outline-none"
              />
              <button
                type="submit"
                className="btn-neon-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
              >
                <Send className="h-4 w-4" />
                Make a Wish
              </button>
            </div>
          </form>

          <ul className="mt-4 space-y-2">
            {wishesSent.map((w, i) => (
              <li
                key={`${w}-${i}`}
                className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-slate-200 sm:text-sm"
              >
                <span aria-hidden="true">🏮</span>
                <span className="flex-1">{w}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* How Crazy Are You in 2027 Mini Quiz */}
        <article className="glass-card flex flex-col justify-between rounded-3xl p-6 hover:border-purple-400/50">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                How Crazy Are You in 2027?
              </h3>
              <p className="mt-1 text-xs text-purple-200/80">
                3 quick questions • scientifically inaccurate!
              </p>
            </div>
            {quizDone && (
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry
              </button>
            )}
          </div>

          {!quizDone ? (
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between text-xs font-semibold text-cyan-200">
                <span>
                  Question {quizStep + 1} of {CRAZY_QUIZ_QUESTIONS.length}
                </span>
                <span>{Math.round(((quizStep) / CRAZY_QUIZ_QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-300 transition-all duration-300"
                  style={{ width: `${((quizStep + 1) / CRAZY_QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <p className="text-sm font-semibold text-white sm:text-base">
                {CRAZY_QUIZ_QUESTIONS[quizStep].question}
              </p>

              <div className="mt-3.5 grid gap-2">
                {CRAZY_QUIZ_QUESTIONS[quizStep].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleQuizAnswer(opt.points)}
                    className="rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-left text-xs font-medium text-slate-100 transition hover:border-yellow-300/60 hover:bg-purple-500/20 sm:text-sm"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-2xl border border-yellow-300/40 bg-gradient-to-br from-purple-950/80 via-pink-950/55 to-indigo-950/80 p-5 text-center"
            >
              <span className="text-4xl" aria-hidden="true">
                {quizResult.emoji}
              </span>
              <p
                className={`mt-2 bg-gradient-to-r bg-clip-text font-display text-2xl font-extrabold text-transparent ${quizResult.color}`}
              >
                {quizResult.title}
              </p>
              <p className="mt-1 text-xs font-bold tracking-widest text-yellow-200 uppercase">
                Chaos Meter: {quizResult.percent}%
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">{quizResult.verdict}</p>
            </motion.div>
          )}
        </article>
      </div>
    </section>
  );
}
