import { Heart, Calendar } from 'lucide-react';
import { triggerConfetti } from '../../utils/confetti';

export const FooterSection = () => {
  return (
    <footer className="relative pt-64 pb-48 px-8 text-center bg-[#FAF9F6] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-32">
        {/* Title Section */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-[10rem] md:text-[25rem] font-black tracking-tightest leading-none text-[#4A3728] opacity-[0.03] select-none whitespace-nowrap">
              FOREVER
            </h2>
          </div>
          <div className="space-y-4 relative z-10">
            <span className="text-[14px] font-black tracking-[1.5em] text-[#C5A059] uppercase block mb-12">
              THE ENDLESS ECLIPSE
            </span>
            <h2 className="text-[8rem] md:text-[14rem] font-black tracking-tightest leading-none text-[#4A3728] text-center">
              I Love <span className="text-[#C5A059] italic font-serif">You</span> More.
            </h2>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-16 relative z-10">
          <button
            onClick={triggerConfetti}
            className="group flex flex-col items-center gap-6"
          >
            <div className="w-24 h-24 rounded-full border border-[#4A3728]/10 flex items-center justify-center group-hover:border-[#4A3728] group-hover:bg-[#4A3728] transition-all duration-700 shadow-xl">
              <Heart
                size={36}
                className="text-[#4A3728] group-hover:text-[#FAF9F6] group-hover:fill-[#FAF9F6] transition-colors"
              />
            </div>
            <span className="text-[11px] font-black uppercase tracking-[0.8em] text-[#4A3728]/40 group-hover:text-[#C5A059] transition-colors text-center">
              CLOSE SEQUENCE
            </span>
          </button>

          <div className="flex items-center gap-12 text-[#4A3728]/20">
            <div className="w-20 h-px bg-current" />
            <Calendar size={16} />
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
