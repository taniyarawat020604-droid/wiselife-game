"use client";

import { X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/shared/Logo";

export function GameTopBar({
  secondsLeft,
  poseIndex,
  totalPoses,
  onExit,
  showProgress,
}: {
  secondsLeft: number;
  poseIndex: number;
  totalPoses: number;
  onExit: () => void;
  showProgress: boolean;
}) {
  const urgent = secondsLeft <= 10 && showProgress;

  return (
    <div className="flex items-center justify-between px-5 sm:px-8 py-4">
      <Logo />

      {showProgress && (
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPoses }).map((_, i) => (
              <span
                key={i}
                className={clsx(
                  "h-1.5 w-6 rounded-full transition-colors",
                  i < poseIndex ? "bg-forest" : i === poseIndex ? "bg-sage" : "bg-charcoal/15"
                )}
              />
            ))}
          </div>
          <span className="text-xs font-medium tracking-wide text-charcoal/60">
            {Math.min(poseIndex + 1, totalPoses)}/{totalPoses}
          </span>
          <div
            className={clsx(
              "font-serif text-xl tabular-nums rounded-full px-3 py-1 transition-colors",
              urgent ? "bg-red-500/10 text-red-600 animate-pulse" : "text-forest-dark"
            )}
          >
            0:{secondsLeft.toString().padStart(2, "0")}
          </div>
        </div>
      )}

      <button
        onClick={onExit}
        className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/50 hover:text-forest hover:bg-forest/5 transition-colors"
        aria-label="Exit challenge"
      >
        <X size={20} />
      </button>
    </div>
  );
}
