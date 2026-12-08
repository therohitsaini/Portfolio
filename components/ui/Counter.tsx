'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

/** Counts up to `value` the first time it scrolls into view. */
export function Counter({ value, decimals = 0, suffix = '', className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduceMotion) {
      el.textContent = value.toFixed(decimals);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, decimals]);

  return (
    <span className={className}>
      {/* The final value is server-rendered so it is correct without JS. */}
      <span ref={ref} className="tabular-nums">
        {value.toFixed(decimals)}
      </span>
      {suffix}
    </span>
  );
}
