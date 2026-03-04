import { useState, useRef } from 'react';
import LandingPage from './components/LandingPage';
import BirthdayContent from './components/BirthdayContent';
import HeartSpinner from './components/HeartSpinner';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpen = () => {
    // Start music on user interaction (required by browsers)
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }

    // Show heart loading spinner briefly
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsOpened(true);
    }, 2000);
  };

  return (
    <div className="overflow-x-hidden min-h-screen">
      {/* Persistent background audio — survives page transitions */}
      <audio
        ref={audioRef}
        src="/audio/Monolog - Pamungkas (Official Music Video Lyric).mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <HeartSpinner key="spinner" />
        ) : !isOpened ? (
          <motion.div
            key="landing"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-10"
          >
            <LandingPage onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="relative z-0"
          >
            <BirthdayContent />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
