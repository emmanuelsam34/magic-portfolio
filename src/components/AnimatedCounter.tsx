"use client";

import { useEffect, useState, useRef } from "react";
import { Text } from "@once-ui-system/core";
import React from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  variant?: React.ComponentProps<typeof Text>["variant"];
  onBackground?: React.ComponentProps<typeof Text>["onBackground"];
  align?: React.ComponentProps<typeof Text>["align"];
}

export function AnimatedCounter({ 
  value, 
  suffix = "", 
  duration = 2000, 
  variant = "heading-strong-l",
  onBackground = "brand-strong",
  align = "center"
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounter();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounter = () => {
    const start = 0;
    const end = value;
    const steps = 60;
    const increment = (end - start) / steps;
    const stepDuration = duration / steps;
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);
  };

  return (
    <div ref={ref}>
      <Text variant={variant} onBackground={onBackground} align={align}>
        {count}{suffix}
      </Text>
    </div>
  );
}

