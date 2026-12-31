import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050514] px-6 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
            className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-purple-500/30 border-t-yellow-300 border-r-pink-500 shadow-[0_0_40px_rgba(236,72,153,0.45)]"
          >
            <Sparkles className="h-8 w-8 text-yellow-300" />
          </motion.div>
          <p className="font-display text-3xl font-extrabold tracking-tight neon-text-2027 sm:text-4xl">
            2027
          </p>
          <p className="mt-2 text-sm font-medium tracking-[0.22em] text-purple-200/80 uppercase">
            Charging Friendship Fireworks...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
