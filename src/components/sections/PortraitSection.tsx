import { forwardRef } from 'react';
import { Gem, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface PortraitSectionProps {
  imageSrc: string;
  imageAlt?: string;
}

const stats = [
  { value: '100%', label: 'Beauty' },
  { value: '∞',    label: 'Elegance' },
  { value: '♡',    label: 'Grace' },
];

export const PortraitSection = forwardRef<HTMLElement, PortraitSectionProps>(
  ({ imageSrc, imageAlt = "Portrait" }, ref) => {
    return (
      <section
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 lg:gap-36 items-center transition-all duration-300 ease-out opacity-0 translate-y-6"
      >

        {/* ── Image Column ── */}
        <div className="relative group">

          {/* Corner decorations */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#C5A059]/40 rounded-tl-xl z-10" />
          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#C5A059]/40 rounded-tr-xl z-10" />
          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#C5A059]/40 rounded-bl-xl z-10" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#C5A059]/40 rounded-br-xl z-10" />

          {/* Soft background glow */}
          <div className="absolute -inset-6 md:-inset-12 bg-gradient-to-br from-[#E8DCC4]/60 via-[#D2B48C]/20 to-transparent rounded-[3rem] md:rounded-[5rem] opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl" />

          {/* Floating label top-left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -top-3 md:-top-5 left-4 md:left-6 z-20 flex items-center gap-2 bg-[#FAF9F6] border border-[#C5A059]/25 rounded-full px-3 py-1.5 shadow-md"
          >
            <Star className="text-[#C5A059] w-2.5 h-2.5 fill-[#C5A059]" />
            <span className="text-[8px] md:text-[9px] font-black tracking-[0.4em] text-[#4A3728]/50 uppercase">Celestial</span>
          </motion.div>

          {/* Main image card */}
          <div className="relative aspect-4/5 rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-[0_40px_80px_rgba(74,55,40,0.2)] border border-[#4A3728]/8">

            {/* Image */}
            <img
              alt={imageAlt}
              className="object-cover w-full h-full scale-110 group-hover:scale-100 transition-transform duration-700 ease-out"
              src="/img/Aniaa.jpeg"
              loading="eager"
            />

            {/* Bottom overlay on hover */}
            <div className="absolute inset-0 bg-linear-to-t from-[#4A3728]/70 via-[#4A3728]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Bottom label inside image */}
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <p className="text-[#FAF9F6]/80 text-xs md:text-sm font-serif italic leading-relaxed">
                "Simply the most radiant soul in any room."
              </p>
            </div>
          </div>

          {/* Floating badge bottom-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5, type: 'spring' }}
            className="absolute -bottom-5 md:-bottom-7 -right-3 md:-right-5 z-20 bg-[#C5A059] rounded-2xl md:rounded-3xl px-4 md:px-5 py-2 md:py-3 shadow-xl flex items-center gap-2"
          >
            <Sparkles className="text-[#4A3728] w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="text-[9px] md:text-[10px] font-black tracking-widest text-[#4A3728] uppercase">One of a Kind</span>
          </motion.div>
        </div>

        {/* ── Content Column ── */}
        <div className="space-y-8 md:space-y-12 text-center lg:text-left relative">

          {/* Rarity badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 md:gap-5 bg-[#4A3728] rounded-2xl md:rounded-3xl px-5 md:px-7 py-3 md:py-5 shadow-[0_12px_40px_rgba(74,55,40,0.25)] mx-auto lg:mx-0"
          >
            <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-[#C5A059]/15 flex items-center justify-center flex-shrink-0">
              <Gem className="text-[#C5A059] w-4 h-4 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black tracking-[0.4em] uppercase text-[#FAF9F6]/40 mb-0.5">
                RARITY INDEX
              </p>
              <span className="text-sm md:text-lg font-serif italic text-[#FAF9F6]">
                One in eight billion.
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-3 md:space-y-5"
          >
            <h2 className="text-5xl md:text-7xl lg:text-[8.5rem] font-black tracking-tighter leading-[0.85] text-[#4A3728]">
              Simply
              <br />
              <span className="text-[#C5A059] italic font-serif">radiant.</span>
            </h2>

            {/* Divider */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="h-px w-10 md:w-16 bg-gradient-to-r from-[#C5A059]/50 to-transparent" />
              <div className="w-1 h-1 rounded-full bg-[#C5A059]/50" />
              <div className="h-px w-6 md:w-10 bg-[#C5A059]/20" />
            </div>

            <p className="text-sm md:text-lg lg:text-xl text-[#4A3728]/65 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
              Some people just exist, but you{' '}
              <span className="relative text-[#4A3728] font-semibold">
                transcend
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C5A059]/60 to-transparent rounded-full" />
              </span>
              . Your presence is like a soft melody in a world full of noise — a vibrant bloom in an urban desert.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex justify-center lg:justify-start gap-0"
          >
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-stretch">
                <div className="flex flex-col items-center lg:items-start px-6 md:px-8 first:pl-0">
                  <span className="text-3xl md:text-4xl font-black text-[#4A3728] leading-none mb-1">
                    {s.value}
                  </span>
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.35em] text-[#4A3728]/35">
                    {s.label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <div className="w-px self-stretch bg-gradient-to-b from-transparent via-[#4A3728]/15 to-transparent" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Quote pill */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex items-center gap-3 justify-center lg:justify-start"
          >
            <div className="h-px w-6 bg-[#C5A059]/30" />
            <span className="text-[10px] md:text-xs font-serif italic text-[#4A3728]/40 tracking-wide">
              "Grace is her natural state."
            </span>
            <div className="h-px w-6 bg-[#C5A059]/30" />
          </motion.div>

        </div>
      </section>
    );
  }
);

PortraitSection.displayName = 'PortraitSection';
