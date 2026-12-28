import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  duration?: number;
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true,
    delay = 150,
    duration = 600

  } = options;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce && elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  const animationClasses = `transition-[opacity,translate] ease-out motion-reduce:transition-none ${
    isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-24'
  }`;
  // Tailwind only makes classes it can read in the source, so `delay-${delay}` never existed. These have to be real styles.
  const animationStyle = { transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` };

  return { elementRef, isVisible, animationClasses, animationStyle };
};
