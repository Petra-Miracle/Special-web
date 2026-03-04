import { forwardRef } from 'react';
import { MessageCircleHeart, Quote } from 'lucide-react';

export const HeartLetterSection = forwardRef<HTMLElement>((_props, ref) => {
  return (
      <section ref={ref} className="transition-all duration-300 ease-out opacity-0 translate-y-6">
      <div className="bg-[#4A3728] rounded-[2rem] md:rounded-[5rem] p-8 md:p-20 lg:p-40 text-center relative overflow-hidden group shadow-luxury">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[#C5A059]/10 blur-[150px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-white/5 blur-[100px] rounded-full" />

        <div className="relative z-10 space-y-8 md:space-y-16 max-w-4xl mx-auto">
          {/* Icon */}
          <div className="inline-block">
            <MessageCircleHeart className="text-[#C5A059] mx-auto w-16 h-16 md:w-24 md:h-24 lg:w-[100px] lg:h-[100px]" strokeWidth={1} />
          </div>

          {/* Content */}
          <div className="space-y-6 md:space-y-12">
            <Quote className="text-[#C5A059]/20 mx-auto w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
            <p className="text-2xl md:text-4xl lg:text-7xl font-serif italic leading-[1.1] text-[#FAF9F6] selection:bg-[#C5A059]">
              "I often wonder what I did right in life to deserve a soul as{' '}
              <span className="text-[#C5A059]">luminous</span> as yours. You are the rhythm to my silence."
            </p>
            <div className="h-px w-20 md:w-32 bg-[#C5A059]/40 mx-auto" />
            <p className="text-lg md:text-2xl lg:text-3xl text-[#FAF9F6]/60 font-light max-w-3xl mx-auto leading-relaxed italic">
              Watching you grow, dream, and achieve is the greatest privilege of my life. My promise to you is simple:{' '}
              <span className="text-[#C5A059]">Always.</span>
            </p>
          </div>

          {/* Signature */}
          <div className="pt-8 md:pt-16 flex flex-col items-center gap-4 md:gap-8">
            <div className="flex gap-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-[#C5A059]"
                  style={{ opacity: 1 - i * 0.3 }}
                />
              ))}
            </div>
            <span className="text-xl md:text-2xl lg:text-3xl font-black italic tracking-tighter text-[#FAF9F6]">
              Yours, Unconditionally.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
});

HeartLetterSection.displayName = 'HeartLetterSection';
