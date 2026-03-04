import { forwardRef } from 'react';
import { STORY_CHAPTERS } from '../../constants/storyData';
import { ChapterCard } from '../cards/ChapterCard';

export const ChronicleSection = forwardRef<HTMLElement>((_props, ref) => {
  return (
      <section ref={ref} className="relative transition-all duration-300 ease-out opacity-0 translate-y-6">
      {/* Title */}
      <div className="text-center mb-16 md:mb-32 relative">
        <div className="absolute -top-20 md:-top-40 lg:-top-32 left-1/2 -translate-x-1/2 text-[6rem] md:text-[10rem] lg:text-[15rem] font-black text-[#4A3728]/10 opacity-10 select-none pointer-events-none z-0">
          LEGACY
        </div>
        <h3 className="relative z-10 text-[11px] font-black tracking-[0.8em] text-[#C5A059] uppercase mb-6">
          THE CHRONICLE
        </h3>
      </div>

      {/* Chapter Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {STORY_CHAPTERS.map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </section>
  );
});

ChronicleSection.displayName = 'ChronicleSection';
