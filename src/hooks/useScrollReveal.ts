import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for scroll reveal animation using Intersection Observer
 * Optimized for mobile and production environments
 */
export const useScrollReveal = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementsRef = useRef<Set<HTMLElement>>(new Set());

  useEffect(() => {
    // Check if IntersectionObserver is supported
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Fallback: just show all elements immediately
      elementsRef.current.forEach((el) => {
        el.classList.add('opacity-100', 'translate-y-0');
        el.classList.remove('opacity-0', 'translate-y-6');
      });
      return;
    }

    // Create observer with mobile-optimized settings
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add visible classes
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
            
            // Stop observing this element
            if (observerRef.current) {
              observerRef.current.unobserve(entry.target);
            }
            
            // Remove from tracking
            elementsRef.current.delete(entry.target as HTMLElement);
          }
        });
      },
      { 
        threshold: 0.05, // Lower threshold for mobile
        rootMargin: '0px 0px -10px 0px' // Less aggressive margin
      }
    );

    // Observe all tracked elements
    elementsRef.current.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const setRevealRef = useCallback((el: HTMLElement | null) => {
    if (!el) return;

    // Add to tracking set
    elementsRef.current.add(el);

    // If observer is ready, observe immediately
    if (observerRef.current) {
      observerRef.current.observe(el);
    } else {
      // Fallback: show element after delay if observer not ready
      setTimeout(() => {
        if (!observerRef.current) {
          el.classList.add('opacity-100', 'translate-y-0');
          el.classList.remove('opacity-0', 'translate-y-6');
        }
      }, 100);
    }
  }, []);

  return { setRevealRef };
};
