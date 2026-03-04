import { Card as HeroUICard, Button } from "@heroui/react";
import { Crown, Infinity as InfinityIcon } from 'lucide-react';
import { triggerConfetti } from '../../utils/confetti';

export const WishVaultSection = () => {
  return (
    <section className="transition-all duration-700 ease-out opacity-0 translate-y-6 will-change-transform">
      <HeroUICard
        onPress={triggerConfetti}
        className="bg-white border border-[#4A3728]/5 rounded-[4rem] p-16 md:p-32 overflow-hidden hover:scale-[1.02] transition-all duration-[1.5s] cursor-pointer group shadow-luxury"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-24">
          {/* Left Content */}
          <div className="space-y-10 flex-1 text-center md:text-left">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <Crown size={24} className="text-[#C5A059]" />
              <span className="text-[12px] font-black uppercase tracking-[0.5em] text-[#4A3728]/40">
                THE FINALE
              </span>
            </div>

            <h5 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] text-[#4A3728]">
              The Wish
              <br />
              <span className="text-[#C5A059]">Vault</span>
            </h5>

            <p className="text-[#4A3728]/60 text-2xl font-light italic max-w-md">
              Every spark is a promise. Tap the vault to ignite a universe of celebration for your special day.
            </p>

            <Button
              className="h-24 px-16 rounded-full bg-[#4A3728] text-[#FAF9F6] font-black text-xl uppercase tracking-widest shadow-2xl hover:bg-[#5C4535] transition-colors"
              onClick={triggerConfetti}
            >
              IGNITE MAGIC
            </Button>
          </div>

          {/* Right Infinity Symbol */}
          <div className="relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute inset-0 border-[2px] border-dashed border-[#4A3728]/10 rounded-full" />
              <div className="absolute inset-8 border border-[#C5A059]/20 rounded-full" />
              <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 bg-[#FAF9F6] border border-[#4A3728]/10 rounded-full flex items-center justify-center shadow-2xl group-hover:border-[#C5A059]/50 transition-colors">
                <InfinityIcon size={120} className="text-[#C5A059]" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </HeroUICard>
    </section>
  );
};
