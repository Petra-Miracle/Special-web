import { Badge, Cake } from 'lucide-react';
import { Badge as HeroUIBadge } from "@heroui/react";
import { BIRTHDAY_DATE } from '../../constants/theme';
import { triggerConfetti } from '../../utils/confetti';

export const HeroSection = () => {
  return (
    <header className="relative h-screen flex flex-col items-center justify-center z-10 overflow-hidden">
      <div className="text-center relative pt-20">
        <div className="relative inline-block mb-12">
          <HeroUIBadge
            content={BIRTHDAY_DATE}
            className="bg-[#C5A059] text-[#4A3728] border-none text-xs font-black px-3 py-1.5 shadow-xl"
            placement="top-right"
          >
            <div
              onClick={triggerConfetti}
              className="w-32 h-32 md:w-44 md:h-44 bg-[#FAF9F6] border border-[#4A3728]/10 rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-700 cursor-pointer shadow-2xl relative z-10"
            >
              <Cake className="text-[#4A3728]" size={80} strokeWidth={1} />
            </div>
          </HeroUIBadge>
        </div>

        <h1 className="relative space-y-10 mt-16">
          <span className="block text-[12px] font-black tracking-[1.2em] text-[#C5A059] uppercase ml-4">
            HAPPY BIRTHDAY
          </span>
          <span className="block text-[10rem] md:text-[15rem] font-black leading-none tracking-tighter text-[#4A3728] uppercase">
            SAYANGKU
          </span>
        </h1>

        <div className="mt-24 space-y-6">
          <p className="text-xl md:text-4xl font-serif italic text-[#4A3728]/60">
            "A celestial masterpiece, defined by grace."
          </p>
        </div>
      </div>
    </header>
  );
};
