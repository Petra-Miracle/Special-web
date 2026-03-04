import { Heart, Star, Sparkles, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
    onOpen: () => void;
}

export default function LandingPage({ onOpen }: LandingPageProps) {
    const [isHovered, setIsHovered] = useState(false);
    

    return (
        <div
            className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F6] flex flex-col items-center justify-center font-sans selection:bg-[#4A3728] selection:text-[#FAF9F6]"
        >
            {/* Cinematic Grain Overlay */}
            <div className="absolute inset-0 noise z-[1] opacity-10 pointer-events-none mix-blend-multiply" />

            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-[#E8DCC4] rounded-full blur-[180px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[80%] h-[80%] bg-[#D2B48C]/20 rounded-full blur-[200px]" />
            </div>

            {/* Content Container */}
            <div
                className="relative z-10 w-full max-w-5xl px-4 md:px-8 py-12 md:py-20 flex flex-col items-center justify-center"
            >

                {/* Minimalist Top Reveal */}
                <div
                    className="mb-8 md:mb-12 lg:mb-20 flex flex-wrap items-center justify-center gap-3 md:gap-6"
                >
                    <div className="h-px w-6 md:w-8 lg:w-12 bg-[#4A3728]/20" />
                    <div className="flex items-center gap-2 md:gap-3">
                        <Star className="text-[#C5A059] animate-pulse w-3 h-3 md:w-3.5 md:h-3.5" />
                        <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#4A3728]/50">🚨 Peringatan: Kadar Manis Berlebih 🚨</span>
                        <Star className="text-[#C5A059] animate-pulse w-3 h-3 md:w-3.5 md:h-3.5" />
                    </div>
                    <div className="h-px w-6 md:w-8 lg:w-12 bg-[#4A3728]/20" />
                </div>

                {/* Split Text Animation for Name */}
                <div className="text-center mb-8 md:mb-12 lg:mb-16 relative">
                    <div
                        className="text-[#C5A059] font-serif italic text-xl md:text-2xl lg:text-5xl mb-4 md:mb-6 lg:mb-8 flex flex-col items-center gap-2"
                    >
                        <span className="text-[10px] md:text-[12px] font-bold tracking-[0.6em] md:tracking-[0.8em] uppercase not-italic text-[#4A3728]/40 mb-2 md:mb-4">Wih, Siapa nih?</span>
                        <div>
                            <Sparkles className="text-[#C5A059]/40 mb-2 w-6 h-6 md:w-8 md:h-8" strokeWidth={1} />
                        </div>
                    </div>

                    <h1 className="flex justify-center overflow-hidden py-2 md:py-4">
                        <span className="text-[4rem] sm:text-[6rem] md:text-[10rem] lg:text-[18rem] font-black tracking-[-0.05em] leading-[0.8] text-[#4A3728] uppercase inline-block">
                            ENIA
                        </span>
                    </h1>
                </div>

                {/* Floating Quote */}
                <div
                    className="relative max-w-2xl text-center mb-8 md:mb-12 lg:mb-20"
                >
                    <p className="text-[#4A3728]/80 text-base md:text-lg lg:text-3xl font-light font-serif italic leading-relaxed px-4">
                        "Cieee yang makin tua... eh makin <span className="text-[#C5A059] font-bold">cantik</span> maksudnya! Siap buat liat kejutan paling epik abad ini?"
                    </p>

                    {/* Decorative line */}
                    <div className="h-px bg-[#C5A059]/30 mx-auto w-16 md:w-24" />
                </div>

                {/* Ultimate Reveal Button */}
                <div>
                    <button
                        onClick={onOpen}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className="group relative flex items-center justify-center"
                    >
                        {/* Magnetic Aura Effect */}
                        <div className="absolute inset-0 bg-[#4A3728] rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />

                        <div className="relative px-8 md:px-12 lg:px-16 py-5 md:py-6 lg:py-8 bg-[#4A3728] rounded-full overflow-hidden transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(74,55,40,0.3)] border border-white/10 flex items-center gap-3 md:gap-4">
                            <span className="text-[#FAF9F6] font-black tracking-[0.3em] md:tracking-[0.4em] text-xs md:text-sm uppercase">Pencet Ini Kalo Berani!</span>
                            <div className="relative">
                                <Heart
                                    className={`transition-all duration-200 w-4 h-4 md:w-4.5 md:h-4.5 ${isHovered ? 'fill-[#C5A059] text-[#C5A059] scale-125' : 'text-[#FAF9F6]/50'}`}
                                />
                                {isHovered && (
                                    <div className="absolute -top-3 md:-top-4 -right-3 md:-right-4">
                                        <Sparkles className="text-[#C5A059] w-3 h-3 md:w-4 md:h-4" />
                                    </div>
                                )}
                            </div>

                            {/* Inner Shimmer */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </button>
                </div>
            </div>

            {/* Bottom Status / Scroll Indicator */}
            <div
                className="absolute bottom-8 md:bottom-12 flex flex-col items-center gap-3 md:gap-4 group cursor-pointer"
                onClick={onOpen}
            >
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#4A3728]/40 group-hover:text-[#C5A059] transition-colors">February 14, 2026</span>
                <div>
                    <ChevronDown className="text-[#4A3728]/20 group-hover:text-[#C5A059]/60 transition-colors w-5 h-5 md:w-5 md:h-5" />
                </div>
            </div>

            {/* Decorative Stardust (Static but subtle) */}
            <div className="absolute inset-0 pointer-events-none z-[1]">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-[1px] h-[1px] bg-[#4A3728]/10 rounded-full"
                        style={{
                            top: `${(i * 37) % 100}%`,
                            left: `${(i * 53) % 100}%`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
