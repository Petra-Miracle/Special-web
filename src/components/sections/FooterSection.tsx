import { Heart, Calendar } from 'lucide-react';
import { triggerConfetti } from '../../utils/confetti';

export const FooterSection = () => {
  return (
    <footer className="relative pt-32 md:pt-64 pb-24 md:pb-48 px-4 md:px-8 text-center bg-[#FAF9F6] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-16 md:space-y-32">
        {/* Title Section */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-[6rem] md:text-[10rem] lg:text-[25rem] font-black tracking-tightest leading-none text-[#4A3728] opacity-[0.03] select-none whitespace-nowrap">
              FOREVER
            </h2>
          </div>
          <div className="space-y-4 relative z-10">
            <span className="text-[14px] font-black tracking-[1.5em] text-[#C5A059] uppercase block mb-6 md:mb-12">
              THE ENDLESS ECLIPSE
            </span>
            <h2 className="text-[4rem] md:text-[8rem] lg:text-[14rem] font-black tracking-tightest leading-none text-[#4A3728] text-center">
              I Love <span className="text-[#C5A059] italic font-serif">You</span> More.
            </h2>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-8 md:gap-16 relative z-10">
          <button
            onClick={triggerConfetti}
            className="group flex flex-col items-center gap-6"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-[#4A3728]/10 flex items-center justify-center group-hover:border-[#4A3728] group-hover:bg-[#4A3728] transition-all duration-200 shadow-xl">
              <Heart
                className="text-[#4A3728] group-hover:text-[#FAF9F6] group-hover:fill-[#FAF9F6] transition-colors w-7 h-7 md:w-9 md:h-9"
              />
            </div>
            <span className="text-[11px] font-black uppercase tracking-[0.8em] text-[#4A3728]/40 group-hover:text-[#C5A059] transition-colors text-center">
              CLOSE SEQUENCE
            </span>
          </button>

          <div className="flex items-center gap-6 md:gap-12 text-[#4A3728]/20 flex-wrap justify-center">
            <div className="w-12 md:w-20 h-px bg-current" />
            <Calendar className="w-4 h-4" />
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase">
              Built with purpose · 2026
            </span>
            <div className="w-20 h-px bg-current" />
          </div>
        </div>
      </div>
    </footer>
  );
};
