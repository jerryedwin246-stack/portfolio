"use client";

import { useEffect, useRef, useState } from "react";

// Counts from 0 up to `value` the first time it scrolls into view.
export default function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const [number, setNumber] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setNumber(value);
      return;
    }

    let frame;
    const run = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setNumber(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="count" data-target={value}>
      {number}
      {suffix}
    </span>
  );
}
