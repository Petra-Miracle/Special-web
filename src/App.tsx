import { useState } from 'react';
import LandingPage from './components/LandingPage';
import BirthdayContent from './components/BirthdayContent';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="overflow-x-hidden min-h-screen">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="landing"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-10"
          >
            <LandingPage onOpen={() => setIsOpened(true)} />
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
