import { useEffect, useRef } from 'react';

/**
 * Custom hook for scroll reveal animation using Intersection Observer
 * @param threshold - Percentage of element visibility to trigger animation (default: 0.15)
 */
export const useScrollReveal = (threshold = 0.15) => {
  const revealRefs = useRef<HTMLElement[]>([]);

  const setRevealRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    revealRefs.current.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [threshold]);

  return { setRevealRef };
};
