import { Card as HeroUICard } from "@heroui/react";
import type { StoryChapter } from '../../constants/storyData';

interface ChapterCardProps {
  chapter: StoryChapter;
}

export const ChapterCard = ({ chapter }: ChapterCardProps) => {
  const IconComponent = chapter.icon;

  return (
    <div className="h-full group">
      <HeroUICard className="h-full bg-white/60 border border-[#4A3728]/5 backdrop-blur-2xl rounded-[2rem] md:rounded-[3.5rem] p-6 md:p-12 flex flex-col items-center hover:border-[#C5A059]/30 transition-all duration-200 shadow-luxury">
        {/* Icon */}
        <div
          className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-200"
          style={{ backgroundColor: chapter.accent }}
        >
          <IconComponent className="text-[#FAF9F6] w-5 h-5 md:w-7 md:h-7" />
        </div>

        {/* Label */}
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4A3728]/30 mb-4">
          {chapter.label}
        </span>

        {/* Title */}
        <h5 className="text-2xl md:text-4xl font-black mb-4 md:mb-6 tracking-tight text-[#4A3728]">
          {chapter.title}
        </h5>

        {/* Description */}
        <p className="text-[#4A3728]/60 text-sm md:text-lg leading-relaxed mb-6 md:mb-10 font-light italic">
          {chapter.description}
        </p>

        {/* Image */}
        <div className="w-full aspect-4/3 rounded-3xl md:rounded-4xl overflow-hidden grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
          <img
            src={chapter.image}
            alt={chapter.title}
            className="object-cover w-full h-full scale-110 group-hover:scale-100 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Date */}
        <div className="mt-4 md:mt-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">
            {chapter.date}
          </span>
        </div>
      </HeroUICard>
    </div>
  );
};
