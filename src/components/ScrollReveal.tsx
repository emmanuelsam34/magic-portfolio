"use client";

import { useEffect, useRef, useState } from "react";
import { RevealFx } from "@once-ui-system/core";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down";
  className?: string;
}

export function ScrollReveal({ children, delay = 0, direction = "up", className }: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.8s ease-out, transform 0.8s ease-out" }}>
      <RevealFx translateY={direction === "up" ? "8" : "0"} delay={delay}>
        {children}
      </RevealFx>
    </div>
  );
}

