import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for scroll reveal animation using Intersection Observer
 * @param threshold - Percentage of element visibility to trigger animation (default: 0.1)
 */
export const useScrollReveal = (threshold = 0.1) => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    return () => {
      observerRef.current?.disconnect();
    };
  }, [threshold]);

  const setRevealRef = useCallback((el: HTMLElement | null) => {
    if (el && observerRef.current) {
      observerRef.current.observe(el);
    }
  }, []);

  return { setRevealRef };
};
