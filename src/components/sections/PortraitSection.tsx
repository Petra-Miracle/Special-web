import { forwardRef } from 'react';
import { Image } from "@heroui/react";
import { Gem } from 'lucide-react';

interface PortraitSectionProps {
  imageSrc: string;
  imageAlt?: string;
}

export const PortraitSection = forwardRef<HTMLElement, PortraitSectionProps>(
  ({ imageSrc, imageAlt = "Portrait" }, ref) => {
    return (
      <section ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 lg:gap-32 items-center transition-all duration-300 ease-out opacity-0 translate-y-6">
      {/* Image Section */}
      <div className="relative group h-full">
        <div className="absolute -inset-4 md:-inset-10 bg-[#E8DCC4] rounded-[2rem] md:rounded-[4rem] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        <div className="relative aspect-4/5 rounded-[2rem] md:rounded-[3.5rem] overflow-hidden border border-[#4A3728]/10 shadow-luxury bg-[#4A3728]/5">
          <div className="w-full h-full">
            <Image
              alt={imageAlt}
              className="object-cover w-full h-full scale-110 group-hover:scale-100 transition-transform duration-300 ease-out"
              src={imageSrc}
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-[#4A3728]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Content Section */}
      <div className="space-y-8 md:space-y-16 text-center lg:text-left relative">
        {/* Rarity Badge */}
        <div className="bg-[#4A3728] w-fit p-4 md:p-6 rounded-3xl md:rounded-4xl flex items-center gap-3 md:gap-6 mx-auto lg:mx-0 shadow-xl">
          <Gem className="text-[#C5A059] w-6 h-6 md:w-8 md:h-8" />
          <div>
            <p className="text-[10px] font-black tracking-widest uppercase text-[#FAF9F6]/50">
              RARITY INDEX
            </p>
            <span className="text-base md:text-xl font-serif italic text-[#FAF9F6]">
              One in eight billion.
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-4 md:space-y-8">
          <h2 className="text-5xl md:text-7xl lg:text-[9rem] font-black tracking-tighter leading-[0.85] text-[#4A3728]">
            Simply <br />
            <span className="text-[#C5A059] italic font-serif">radiant.</span>
          </h2>
          <p className="text-base md:text-xl lg:text-2xl text-[#4A3728]/70 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
            Some people just exist, but you{' '}
            <span className="text-[#4A3728] font-bold underline underline-offset-8 decoration-[#C5A059]/40">
              transcend
            </span>
            . Your presence is like a soft melody in a world full of noise, a vibrant bloom in an urban desert.
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-center lg:justify-start gap-8 md:gap-12 pt-4 md:pt-8">
          <div className="flex flex-col">
            <span className="text-3xl md:text-5xl font-black text-[#4A3728]">100%</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40">
              Beauty
            </span>
          </div>
          <div className="w-px h-10 md:h-14 bg-[#4A3728]/10" />
          <div className="flex flex-col">
            <span className="text-3xl md:text-5xl font-black text-[#4A3728]">∞</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40">
              Elegance
            </span>
          </div>
        </div>
      </div>
    </section>
  );
});

PortraitSection.displayName = 'PortraitSection';
