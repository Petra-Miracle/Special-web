import { Image } from "@heroui/react";
import { Gem } from 'lucide-react';

interface PortraitSectionProps {
  imageSrc: string;
  imageAlt?: string;
}

export const PortraitSection = ({ imageSrc, imageAlt = "Portrait" }: PortraitSectionProps) => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center transition-all duration-700 ease-out opacity-0 translate-y-6 will-change-transform">
      {/* Image Section */}
      <div className="relative group h-full">
        <div className="absolute -inset-10 bg-[#E8DCC4] rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
        <div className="relative aspect-4/5 rounded-[3.5rem] overflow-hidden border border-[#4A3728]/10 shadow-luxury bg-[#4A3728]/5">
          <div className="w-full h-full">
            <Image
              alt={imageAlt}
              className="object-cover w-full h-full scale-110 group-hover:scale-100 transition-transform duration-[3s] ease-out"
              src={imageSrc}
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-[#4A3728]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        </div>
      </div>

      {/* Content Section */}
      <div className="space-y-16 text-center lg:text-left relative">
        {/* Rarity Badge */}
        <div className="bg-[#4A3728] w-fit p-6 rounded-4xl flex items-center gap-6 mx-auto lg:mx-0 shadow-xl">
          <Gem size={32} className="text-[#C5A059]" />
          <div>
            <p className="text-[10px] font-black tracking-widest uppercase text-[#FAF9F6]/50">
              RARITY INDEX
            </p>
            <span className="text-xl font-serif italic text-[#FAF9F6]">
              One in eight billion.
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-8">
          <h2 className="text-7xl md:text-[9rem] font-black tracking-tighter leading-[0.85] text-[#4A3728]">
            Simply <br />
            <span className="text-[#C5A059] italic font-serif">radiant.</span>
          </h2>
          <p className="text-xl md:text-2xl text-[#4A3728]/70 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
            Some people just exist, but you{' '}
            <span className="text-[#4A3728] font-bold underline underline-offset-8 decoration-[#C5A059]/40">
              transcend
            </span>
            . Your presence is like a soft melody in a world full of noise, a vibrant bloom in an urban desert.
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-center lg:justify-start gap-12 pt-8">
          <div className="flex flex-col">
            <span className="text-5xl font-black text-[#4A3728]">100%</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40">
              Beauty
            </span>
          </div>
          <div className="w-px h-14 bg-[#4A3728]/10" />
          <div className="flex flex-col">
            <span className="text-5xl font-black text-[#4A3728]">∞</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40">
              Elegance
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
