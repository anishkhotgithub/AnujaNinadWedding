"use client";

import { m } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/gate";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Fades content up once as it scrolls into view. Content starts visible, and
 * only the observer itself can hide it, so it is never lost if a script fails.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false);
          observer.disconnect();
        } else if (entry.boundingClientRect.top > 0) {
          setHidden(true);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <m.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y: 26 } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.8, delay, ease: [0.22, 0.7, 0.24, 1] }}
    >
      {children}
    </m.div>
  );
}
