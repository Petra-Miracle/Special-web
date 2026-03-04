import { Card as HeroUICard, Image } from "@heroui/react";
import type { StoryChapter } from '../../constants/storyData';

interface ChapterCardProps {
  chapter: StoryChapter;
}

export const ChapterCard = ({ chapter }: ChapterCardProps) => {
  const IconComponent = chapter.icon;

  return (
    <div className="h-full group">
      <HeroUICard className="h-full bg-white/60 border border-[#4A3728]/5 backdrop-blur-2xl rounded-[3.5rem] p-12 flex flex-col items-center hover:border-[#C5A059]/30 transition-all duration-700 shadow-luxury">
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-3xl flex items-center justify-center mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-700"
          style={{ backgroundColor: chapter.accent }}
        >
          <IconComponent className="text-[#FAF9F6]" size={28} />
        </div>

        {/* Label */}
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4A3728]/30 mb-4">
          {chapter.label}
        </span>

        {/* Title */}
        <h5 className="text-4xl font-black mb-6 tracking-tight text-[#4A3728]">
          {chapter.title}
        </h5>

        {/* Description */}
        <p className="text-[#4A3728]/60 text-lg leading-relaxed mb-10 font-light italic">
          {chapter.description}
        </p>

        {/* Image */}
        <div className="w-full aspect-4/3 rounded-4xl overflow-hidden grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 shadow-xl">
          <Image
            src={chapter.image}
            alt={chapter.title}
            className="object-cover w-full h-full scale-110 group-hover:scale-100 transition-transform duration-1000"
          />
        </div>

        {/* Date */}
        <div className="mt-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">
            {chapter.date}
          </span>
        </div>
      </HeroUICard>
    </div>
  );
};
