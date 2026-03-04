import { Cake, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { BIRTHDAY_DATE } from '../../constants/theme';
import { triggerConfetti } from '../../utils/confetti';

const bokeh = [
  { w: 320, h: 320, top: '8%',  left: '5%',  color: '#E8DCC4', blur: 120, opacity: 0.55 },
  { w: 440, h: 440, top: '55%', left: '65%', color: '#D2B48C', blur: 160, opacity: 0.35 },
  { w: 260, h: 260, top: '30%', left: '80%', color: '#C5A059', blur: 100, opacity: 0.18 },
  { w: 200, h: 200, top: '70%', left: '10%', color: '#E8DCC4', blur: 90,  opacity: 0.3 },
];

const floatingDots = Array.from({ length: 28 }, (_, i) => ({
  top:  `${(i * 37 + 5) % 96}%`,
  left: `${(i * 53 + 7) % 96}%`,
  size: i % 3 === 0 ? 2 : 1,
  delay: (i * 0.18) % 2.4,
  dur:   2.4 + (i % 5) * 0.4,
}));

export const HeroSection = () => {
  return (
    <header className="relative h-screen flex flex-col items-center justify-center z-10 overflow-hidden px-4 select-none">

      {/* ── Layered bokeh background ── */}
      {bokeh.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: b.w, height: b.h,
            top: b.top, left: b.left,
            background: b.color,
            filter: `blur(${b.blur}px)`,
            opacity: b.opacity,
          }}
        />
      ))}

      {/* ── Grain overlay ── */}
      <div className="absolute inset-0 noise z-[1] opacity-[0.07] pointer-events-none mix-blend-multiply" />

      {/* ── Subtle grid lines ── */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#4A3728 1px, transparent 1px), linear-gradient(90deg, #4A3728 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* ── Floating sparkle dots ── */}
      <div className="absolute inset-0 pointer-events-none z-[2]">
        {floatingDots.map((d, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#C5A059]"
            style={{ top: d.top, left: d.left, width: d.size, height: d.size }}
            animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.5, 1] }}
            transition={{ duration: d.dur, delay: d.delay, repeat: Infinity }}
          />
        ))}
      </div>

      {/* ── Vertical side labels ── */}
      <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 vertical-text text-[9px] font-black tracking-[0.5em] text-[#4A3728]/20 uppercase hidden lg:block z-[3]">
        Est. 14 February
      </div>
      <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 vertical-text text-[9px] font-black tracking-[0.5em] text-[#4A3728]/20 uppercase hidden lg:block z-[3]" style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}>
        A Celestial Masterpiece
      </div>

      {/* ── Main content ── */}
      <div className="relative z-[4] text-center flex flex-col items-center">

        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-4 mb-5 md:mb-7"
        >
          <div className="h-px w-8 md:w-14 bg-[#C5A059]/40" />
          <Star className="text-[#C5A059] w-2.5 h-2.5 fill-[#C5A059]" />
          <span className="text-[9px] md:text-[11px] font-black tracking-[0.55em] text-[#4A3728]/40 uppercase">
            Sebuah Perayaan Agung
          </span>
          <Star className="text-[#C5A059] w-2.5 h-2.5 fill-[#C5A059]" />
          <div className="h-px w-8 md:w-14 bg-[#C5A059]/40" />
        </motion.div>

        {/* Cake icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 180 }}
          className="relative mb-5 md:mb-8 cursor-pointer group"
          onClick={triggerConfetti}
        >
          {/* Outer glow ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-[#C5A059]/15 blur-xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          {/* Spinning dashed ring */}
          <motion.div
            className="absolute -inset-3 md:-inset-4 rounded-full border border-dashed border-[#C5A059]/25"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          {/* Static ring */}
          <div className="absolute -inset-1.5 md:-inset-2 rounded-full border border-[#4A3728]/8" />

          {/* Icon container */}
          <div className="relative w-20 h-20 md:w-28 md:h-28 lg:w-36 lg:h-36 bg-[#FAF9F6] border border-[#4A3728]/10 rounded-full flex items-center justify-center shadow-[0_20px_60px_rgba(74,55,40,0.18)] group-hover:scale-105 transition-transform duration-300">
            <Cake className="text-[#4A3728] w-9 h-9 md:w-13 md:h-13 lg:w-16 lg:h-16 group-hover:text-[#C5A059] transition-colors duration-300" strokeWidth={1} />
          </div>

          {/* Date badge */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#C5A059] text-[#4A3728] text-[10px] md:text-xs font-black px-3 md:px-4 py-1 rounded-full shadow-lg whitespace-nowrap tracking-widest"
          >
            {BIRTHDAY_DATE}
          </motion.div>
        </motion.div>

        {/* HAPPY BIRTHDAY label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center gap-3 md:gap-5 mb-2 md:mb-3"
        >
          <div className="h-px w-5 md:w-10 bg-[#C5A059]/30" />
          <Sparkles className="text-[#C5A059]/50 w-3 h-3" />
          <span className="text-[10px] md:text-[13px] font-black tracking-[0.7em] md:tracking-[1em] text-[#C5A059] uppercase ml-1">
            Happy Birthday
          </span>
          <Sparkles className="text-[#C5A059]/50 w-3 h-3" />
          <div className="h-px w-5 md:w-10 bg-[#C5A059]/30" />
        </motion.div>

        {/* Hero name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="relative text-[5.5rem] md:text-[9rem] lg:text-[14rem] font-black leading-none tracking-tighter uppercase">
            <span className="text-[#4A3728]">ANI</span><span className="text-[#C5A059]">AAA</span>
          </h1>
        </motion.div>

      </div>

      {/* ── Quote — absolute at bottom, above scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-3 w-full px-6"
      >
        <div className="flex items-center gap-3 md:gap-5">
          <div className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent to-[#C5A059]/30" />
          <div className="h-px w-8 md:w-16 bg-gradient-to-l from-transparent to-[#C5A059]/30" />
        </div>
        {/* Scroll hint */}
        <motion.div
          className="flex flex-col items-center gap-1.5 mt-1"
        />
      </motion.div>

      {/* ── Bottom fade into next section ── */}
      <div className="absolute bottom-0 left-0 right-0 h-48 md:h-64 bg-linear-to-t from-[#FAF9F6] via-[#FAF9F6]/60 to-transparent pointer-events-none z-5" />

    </header>
  );
};
