"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScoreCircle({ score }: { score: number }) {
  const [display, setDisplay] = useState(0);
  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * score));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  return (
    <div className="relative mx-auto h-56 w-56 sm:h-64 sm:w-64">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="#E9E2D5" strokeWidth="12" />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#294B38"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (circumference * score) / 100 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-6xl sm:text-7xl text-forest-dark tabular-nums">{display}</span>
        <span className="text-xs tracking-[0.2em] text-olive uppercase mt-1">Yoga Score / 100</span>
      </div>
    </div>
  );
}
