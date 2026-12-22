"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  duration?: number;
}

export default function AnimatedNumber({
  value,
  suffix = "",
  duration = 1.8,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const counter = { current: 0 };
    let tween: gsap.core.Tween | undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const format = (number: number) =>
      Math.round(number).toString() + suffix;

    const observer = new IntersectionObserver(
      ([entry]) => {
        tween?.kill();

        if (entry.isIntersecting) {
          counter.current = 0;

          if (reducedMotion) {
            element.textContent = format(value);
            return;
          }

          element.textContent = format(0);

          tween = gsap.to(counter, {
            current: value,
            duration,
            ease: "power3.out",
            onUpdate: () => {
              element.textContent = format(counter.current);
            },
          });
        } else {
          counter.current = 0;
          element.textContent = format(0);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [value, suffix, duration]);

  return (
    <strong
      ref={ref}
      aria-label={`${value}${suffix}`}
      style={{
        fontVariantNumeric: "tabular-nums",
        whiteSpace: "nowrap",
      }}
    >
      {value}{suffix}
    </strong>
  );
}
