import { motion } from 'framer-motion';

const floatingHearts = [
  { size: 10, x: -60, delay: 0 },
  { size: 14, x: 30, delay: 0.3 },
  { size: 8,  x: -30, delay: 0.6 },
  { size: 12, x: 55,  delay: 0.15 },
  { size: 9,  x: -10, delay: 0.45 },
  { size: 11, x: 15,  delay: 0.75 },
];

export default function HeartSpinner() {
  return (
    <motion.div
      key="heart-spinner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF9F6]"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#E8DCC4] rounded-full blur-[100px] opacity-60" />

      <div className="relative flex flex-col items-center gap-8">
        {/* Floating mini hearts */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-0 h-0">
          {floatingHearts.map((h, i) => (
            <motion.span
              key={i}
              className="absolute text-[#C5A059]"
              style={{ fontSize: h.size, left: h.x }}
              initial={{ y: 0, opacity: 0.8 }}
              animate={{ y: -80, opacity: 0 }}
              transition={{
                duration: 1.8,
                delay: h.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            >
              ♥
            </motion.span>
          ))}
        </div>

        {/* Main pulsing heart */}
        <motion.div
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <svg
            viewBox="0 0 100 90"
            className="w-24 h-24 md:w-32 md:h-32 drop-shadow-xl"
            fill="none"
          >
            <motion.path
              d="M50 85 C50 85 5 55 5 28 C5 14 16 5 28 5 C37 5 45 10 50 18 C55 10 63 5 72 5 C84 5 95 14 95 28 C95 55 50 85 50 85Z"
              fill="#C5A059"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Inner shine */}
            <path
              d="M28 15 C22 15 17 20 16 26"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              opacity={0.35}
            />
          </svg>

          {/* Ring pulse */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#C5A059]/30"
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
          />
        </motion.div>

        {/* Dots loader */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-[#C5A059]"
              animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
            />
          ))}
        </div>

        {/* Text */}
        <motion.p
          className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4A3728]/40"
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          Memuat Kejutan...
        </motion.p>
      </div>
    </motion.div>
  );
}
