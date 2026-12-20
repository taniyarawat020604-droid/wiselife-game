"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import type { PoseAttemptResult } from "@/types/game";
import { PoseIllustration } from "@/components/shared/PoseIllustration";

export function PoseBreakdown({ poses, bestPoseId }: { poses: PoseAttemptResult[]; bestPoseId: string | null }) {
  return (
    <div className="rounded-3xl bg-white/80 border border-forest/10 p-6 sm:p-8">
      <h3 className="font-serif text-xl text-forest-dark mb-5">Pose by Pose</h3>
      <div className="flex flex-col divide-y divide-charcoal/8">
        {poses.map((p, i) => (
          <motion.div
            key={p.poseId}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-center gap-4 py-3.5"
          >
            <PoseIllustration poseId={p.poseId} stroke="#77866A" className="h-10 w-10 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-forest-dark truncate">
                {p.poseName}
                {bestPoseId === p.poseId && (
                  <span className="ml-2 text-[10px] uppercase tracking-wide text-gold">Best</span>
                )}
              </p>
              <div className="mt-1.5 h-1.5 rounded-full bg-beige overflow-hidden">
                <div
                  className="h-full rounded-full bg-sage"
                  style={{ width: `${Math.round(p.totalPoints)}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-serif text-lg text-forest-dark tabular-nums w-10 text-right">
                {Math.round(p.totalPoints)}
              </span>
              {p.completed ? (
                <CheckCircle2 size={18} className="text-forest" />
              ) : (
                <Circle size={18} className="text-charcoal/20" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
