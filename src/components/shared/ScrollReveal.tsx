'use client';

import { useEffect } from 'react';

const SELECTOR = 'main > section[aria-labelledby] h2, #about figure';

export function ScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    // Keep the initially visible content and native hash navigation readable.
    // Only elements below the fold receive the optional entrance treatment.
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR),
    ).filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    );

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('scroll-reveal-pending');
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.12)}px 0px`,
        threshold: 0.05,
      },
    );

    for (const element of targets) {
      element.classList.add('scroll-reveal', 'scroll-reveal-pending');
      observer.observe(element);
    }

    // A preference change settles every pending element and releases observers.
    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        observer.disconnect();
        for (const element of targets) {
          element.classList.remove('scroll-reveal', 'scroll-reveal-pending');
        }
      }
    };
    reducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', handleMotionPreference);
      for (const element of targets) {
        element.classList.remove('scroll-reveal', 'scroll-reveal-pending');
      }
    };
  }, []);

  return null;
}
