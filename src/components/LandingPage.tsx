import { Heart, Star, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface LandingPageProps {
    onOpen: () => void;
}

const orbs = [
  { w: 600, h: 600, top: '-15%', left: '-10%',  color: '#E8DCC4', blur: 160, opacity: 0.6 },
  { w: 500, h: 500, top: '50%',  left: '60%',   color: '#D2B48C', blur: 180, opacity: 0.35 },
  { w: 300, h: 300, top: '10%',  left: '70%',   color: '#C5A059', blur: 120, opacity: 0.15 },
  { w: 350, h: 350, top: '65%',  left: '-5%',   color: '#E8DCC4', blur: 140, opacity: 0.3 },
];

const sparkles = Array.from({ length: 24 }, (_, i) => ({
  top:   `${(i * 41 + 3) % 95}%`,
  left:  `${(i * 67 + 9) % 95}%`,
  size:  i % 4 === 0 ? 2 : 1,
  delay: (i * 0.22) % 3,
  dur:   2.5 + (i % 6) * 0.3,
}));

export default function LandingPage({ onOpen }: LandingPageProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F6] flex flex-col items-center justify-center font-sans selection:bg-[#4A3728] selection:text-[#FAF9F6]">

            {/* Bokeh orbs */}
            {orbs.map((o, i) => (
                <div key={i} className="absolute rounded-full pointer-events-none"
                    style={{ width: o.w, height: o.h, top: o.top, left: o.left, background: o.color, filter: `blur(${o.blur}px)`, opacity: o.opacity }} />
            ))}

            {/* Grain */}
            <div className="absolute inset-0 noise z-[1] opacity-[0.06] pointer-events-none mix-blend-multiply" />

            {/* Grid */}
            <div className="absolute inset-0 pointer-events-none z-[1] opacity-[0.025]"
                style={{ backgroundImage: 'linear-gradient(#4A3728 1px,transparent 1px),linear-gradient(90deg,#4A3728 1px,transparent 1px)', backgroundSize: '100px 100px' }} />

            {/* Floating dots */}
            <div className="absolute inset-0 pointer-events-none z-[2]">
                {sparkles.map((s, i) => (
                    <motion.div key={i} className="absolute rounded-full bg-[#C5A059]"
                        style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
                        animate={{ opacity: [0.05, 0.5, 0.05], scale: [1, 1.8, 1] }}
                        transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }} />
                ))}
            </div>

            {/* Vertical side text */}
            <div className="absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-[3]">
                <div className="h-16 w-px bg-gradient-to-b from-transparent to-[#C5A059]/30" />
                <span className="vertical-text text-[8px] font-black tracking-[0.5em] text-[#4A3728]/20 uppercase">Special Surprise</span>
                <div className="h-16 w-px bg-gradient-to-t from-transparent to-[#C5A059]/30" />
            </div>
            <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-[3]">
                <div className="h-16 w-px bg-gradient-to-b from-transparent to-[#C5A059]/30" />
                <span className="vertical-text text-[8px] font-black tracking-[0.5em] text-[#4A3728]/20 uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>14 February</span>
                <div className="h-16 w-px bg-gradient-to-t from-transparent to-[#C5A059]/30" />
            </div>

            {/* ── Main content ── */}
            <div className="relative z-10 w-full max-w-5xl px-4 md:px-8 flex flex-col items-center justify-center text-center">

                {/* Top badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="mb-6 md:mb-10 flex items-center gap-3 md:gap-5"
                >
                    <div className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent to-[#C5A059]/40" />
                    <div className="flex items-center gap-2 bg-[#4A3728]/5 border border-[#4A3728]/8 rounded-full px-4 py-2 backdrop-blur-sm">
                        <Star className="text-[#C5A059] w-2.5 h-2.5 fill-[#C5A059]" />
                        <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] text-[#4A3728]/50">Peringatan: Kadar Manis Berlebih</span>
                        <Star className="text-[#C5A059] w-2.5 h-2.5 fill-[#C5A059]" />
                    </div>
                    <div className="h-px w-8 md:w-16 bg-gradient-to-l from-transparent to-[#C5A059]/40" />
                </motion.div>

                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="flex flex-col items-center gap-2 mb-4 md:mb-6"
                >
                    <span className="text-[10px] md:text-[12px] font-black tracking-[0.7em] uppercase text-[#4A3728]/35">
                        Wih, Siapa nih?
                    </span>
                    <Sparkles className="text-[#C5A059]/35 w-5 h-5 md:w-6 md:h-6" strokeWidth={1} />
                </motion.div>

                {/* Name */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="relative mb-6 md:mb-10"
                >
                    {/* Glow behind name */}
                    <div className="absolute inset-0 blur-[60px] opacity-[0.12] text-[5rem] sm:text-[7rem] md:text-[12rem] lg:text-[18rem] font-black text-[#C5A059] select-none">ENIA</div>
                    <h1 className="relative text-[5rem] sm:text-[7rem] md:text-[12rem] lg:text-[18rem] font-black tracking-[-0.05em] leading-[0.85] text-[#4A3728] uppercase">
                        EN<span className="text-[#C5A059]">IA</span>
                    </h1>
                    {/* Underline accent */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="mx-auto mt-1 md:mt-2 h-[3px] md:h-1 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#C5A059] to-transparent origin-center"
                    />
                </motion.div>

                {/* Quote card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.55 }}
                    className="relative max-w-xs sm:max-w-lg md:max-w-2xl mb-10 md:mb-14"
                >
                    {/* Decorative quotation mark */}
                    <span className="absolute -top-6 md:-top-8 left-0 text-6xl md:text-8xl font-serif text-[#C5A059]/10 leading-none select-none">"</span>
                    <div className="relative bg-white/30 border border-[#4A3728]/6 rounded-2xl md:rounded-3xl px-6 md:px-10 py-5 md:py-7 backdrop-blur-sm shadow-[0_8px_32px_rgba(74,55,40,0.06)]">
                        <p className="text-sm md:text-lg lg:text-2xl font-light font-serif italic leading-relaxed text-[#4A3728]/75">
                            "Cieee yang makin tua... eh makin{' '}
                            <span className="text-[#C5A059] font-bold not-italic">cantik</span>
                            {' '}maksudnya! Siap buat liat kejutan paling epik abad ini?"
                        </p>
                        {/* Inner decorative line */}
                        <div className="flex items-center gap-3 mt-4 md:mt-5 justify-center">
                            <div className="h-px flex-1 bg-[#C5A059]/15" />
                            <Heart className="text-[#C5A059]/30 w-3 h-3 fill-[#C5A059]/30" />
                            <div className="h-px flex-1 bg-[#C5A059]/15" />
                        </div>
                    </div>
                    <span className="absolute -bottom-4 md:-bottom-6 right-0 text-6xl md:text-8xl font-serif text-[#C5A059]/10 leading-none select-none">"</span>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.7, type: 'spring', stiffness: 200 }}
                >
                    <button
                        onClick={onOpen}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className="group relative flex items-center justify-center"
                    >
                        {/* Outer pulse ring */}
                        <motion.div
                            className="absolute inset-0 rounded-full bg-[#C5A059]/20 blur-xl"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        {/* Second ring */}
                        <motion.div
                            className="absolute -inset-2 rounded-full border border-[#C5A059]/20"
                            animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                        />

                        <div className="relative px-10 md:px-14 lg:px-20 py-5 md:py-6 lg:py-7 bg-[#4A3728] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_24px_60px_rgba(74,55,40,0.35)] border border-white/10 flex items-center gap-3 md:gap-4">
                            {/* Shimmer sweep */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent skew-x-12"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
                            />
                            <span className="relative text-[#FAF9F6] font-black tracking-[0.35em] md:tracking-[0.45em] text-xs md:text-sm uppercase">
                                Pencet Ini Kalo Berani!
                            </span>
                            <div className="relative">
                                <motion.div animate={isHovered ? { scale: 1.35 } : { scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>
                                    <Heart className={`w-4 h-4 md:w-5 md:h-5 transition-colors duration-200 ${isHovered ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#FAF9F6]/50'}`} />
                                </motion.div>
                                {isHovered && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="absolute -top-4 -right-4"
                                    >
                                        <Sparkles className="text-[#C5A059] w-3.5 h-3.5" />
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </button>
                </motion.div>

            </div>

            {/* Bottom date */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-8 md:bottom-10 flex flex-col items-center gap-2 cursor-pointer group z-10"
                onClick={onOpen}
            >
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] text-[#4A3728]/30 group-hover:text-[#C5A059]/70 transition-colors duration-300">
                    February 14, 2026
                </span>
                <motion.div
                    className="w-px h-6 md:h-8 bg-gradient-to-b from-[#C5A059]/40 to-transparent"
                    animate={{ scaleY: [0, 1, 0], originY: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                />
            </motion.div>

        </div>
    );
}
