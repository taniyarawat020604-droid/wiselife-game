"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

export function AccuracyHud({
  accuracy,
  holdProgress,
  feedback,
  visible,
}: {
  accuracy: number;
  holdProgress: number;
  feedback: string[];
  visible: boolean;
}) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const ringColor = holdProgress > 0 ? "#C9A24B" : accuracy >= 70 ? "#A8B99A" : "#F7F5EE";

  return (
    <>
      <div className="absolute top-4 right-4 flex items-center gap-3 rounded-full bg-black/35 backdrop-blur-sm pl-3 pr-4 py-1.5">
        <svg width="56" height="56" viewBox="0 0 80 80" className="-rotate-90">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (circumference * (holdProgress > 0 ? holdProgress : accuracy / 100))}
            style={{ transition: "stroke-dashoffset 0.15s linear" }}
          />
        </svg>
        <div className="text-cream">
          <p className="font-serif text-lg leading-none tabular-nums">{visible ? `${accuracy}%` : "—"}</p>
          <p className="text-[10px] tracking-wide uppercase text-cream/70">Match</p>
        </div>
      </div>

      <AnimatePresence>
        {visible && feedback.length > 0 && holdProgress < 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2"
          >
            {feedback.map((f) => (
              <span
                key={f}
                className={clsx(
                  "rounded-full bg-black/45 backdrop-blur-sm text-cream text-xs sm:text-sm px-3.5 py-1.5"
                )}
              >
                {f}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!visible && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <span className="rounded-full bg-black/50 text-cream text-sm px-4 py-2">
            Step back into frame
          </span>
        </div>
      )}
    </>
  );
}
