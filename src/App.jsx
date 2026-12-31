import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MusicProvider } from './hooks/useMusicPlayer';
import { useSoundEffects } from './hooks/useSoundEffects';
import { FireworksCanvas } from './components/FireworksCanvas';
import { Navbar } from './components/Navbar';
import { GlobalMusicPlayer } from './components/GlobalMusicPlayer';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { HomePage } from './pages/HomePage';
import { WishPage } from './pages/WishPage';

function AnimatedRoutes({ playSfx }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage playSfx={playSfx} />} />
          <Route path="/wish/:slug" element={<WishPage playSfx={playSfx} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const { sfxMuted, toggleSfxMute, playSfx } = useSoundEffects();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <MusicProvider>
        <div className="relative min-h-dvh w-full overflow-x-clip text-slate-100">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <LoadingScreen visible={loading} />
          <FireworksCanvas intensity={1} />

          <div className="relative z-10 flex min-h-dvh flex-col">
            <Navbar sfxMuted={sfxMuted} onToggleSfx={toggleSfxMute} />
            <div className="flex-1">
              <AnimatedRoutes playSfx={playSfx} />
            </div>
            <Footer />
          </div>

          <GlobalMusicPlayer />
        </div>
      </MusicProvider>
    </BrowserRouter>
  );
}
