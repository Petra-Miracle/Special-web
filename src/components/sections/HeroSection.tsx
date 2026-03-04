import { Cake } from 'lucide-react';
import { Badge as HeroUIBadge } from "@heroui/react";
import { BIRTHDAY_DATE } from '../../constants/theme';
import { triggerConfetti } from '../../utils/confetti';

export const HeroSection = () => {
  return (
    <header className="relative h-screen flex flex-col items-center justify-center z-10 overflow-hidden px-4">
      <div className="text-center relative pt-12 md:pt-20">
        <div className="relative inline-block mb-8 md:mb-12">
          <HeroUIBadge
            content={BIRTHDAY_DATE}
            className="bg-[#C5A059] text-[#4A3728] border-none text-xs font-black px-3 py-1.5 shadow-xl"
            placement="top-right"
          >
            <div
              onClick={triggerConfetti}
              className="w-24 h-24 md:w-32 md:h-32 lg:w-44 lg:h-44 bg-[#FAF9F6] border border-[#4A3728]/10 rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-200 cursor-pointer shadow-2xl relative z-10"
            >
              <Cake className="text-[#4A3728] w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20" strokeWidth={1} />
            </div>
          </HeroUIBadge>
        </div>

        <h1 className="relative space-y-6 md:space-y-10 mt-8 md:mt-16">
          <span className="block text-[12px] font-black tracking-[1.2em] text-[#C5A059] uppercase ml-4">
            HAPPY BIRTHDAY
          </span>
          <span className="block text-[6rem] md:text-[10rem] lg:text-[15rem] font-black leading-none tracking-tighter text-[#4A3728] uppercase">
            ANIAAA
          </span>
        </h1>

        <div className="mt-12 md:mt-24 space-y-4 md:space-y-6 px-4">
          <p className="text-lg md:text-xl lg:text-4xl font-serif italic text-[#4A3728]/60">
            "A celestial masterpiece, defined by grace."
          </p>
        </div>
      </div>
    </header>
  );
};
