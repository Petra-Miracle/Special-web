import { forwardRef } from 'react';
import { Card as HeroUICard, Button } from "@heroui/react";
import { Crown, Infinity as InfinityIcon } from 'lucide-react';
import { triggerConfetti } from '../../utils/confetti';

export const WishVaultSection = forwardRef<HTMLElement>((_props, ref) => {
  return (
      <section ref={ref} className="transition-all duration-300 ease-out opacity-0 translate-y-6">
      <HeroUICard
        onPress={triggerConfetti}
        className="bg-white border border-[#4A3728]/5 rounded-[2rem] md:rounded-[4rem] p-8 md:p-16 lg:p-32 overflow-hidden hover:scale-[1.02] transition-all duration-200 cursor-pointer group shadow-luxury"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-10 flex-1 text-center md:text-left">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <Crown className="text-[#C5A059] w-5 h-5 md:w-6 md:h-6" />
              <span className="text-[12px] font-black uppercase tracking-[0.5em] text-[#4A3728]/40">
                THE FINALE
              </span>
            </div>

            <h5 className="text-5xl md:text-7xl lg:text-[10rem] font-black tracking-tighter leading-[0.8] text-[#4A3728]">
              The Wish
              <br />
              <span className="text-[#C5A059]">Vault</span>
            </h5>

            <p className="text-[#4A3728]/60 text-base md:text-xl lg:text-2xl font-light italic max-w-md">
              Every spark is a promise. Tap the vault to ignite a universe of celebration for your special day.
            </p>

            <Button
              className="h-16 md:h-24 px-8 md:px-16 rounded-full bg-[#4A3728] text-[#FAF9F6] font-black text-base md:text-xl uppercase tracking-widest shadow-2xl hover:bg-[#5C4535] transition-colors"
              onClick={triggerConfetti}
            >
              IGNITE MAGIC
            </Button>
          </div>

          {/* Right Infinity Symbol */}
          <div className="relative">
            <div className="relative w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-dashed border-[#4A3728]/10 rounded-full" />
              <div className="absolute inset-8 border border-[#C5A059]/20 rounded-full" />
              <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 bg-[#FAF9F6] border border-[#4A3728]/10 rounded-full flex items-center justify-center shadow-2xl group-hover:border-[#C5A059]/50 transition-colors">
                <InfinityIcon className="text-[#C5A059] w-16 h-16 md:w-24 md:h-24 lg:w-[120px] lg:h-[120px]" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </HeroUICard>
    </section>
  );
});

WishVaultSection.displayName = 'WishVaultSection';
