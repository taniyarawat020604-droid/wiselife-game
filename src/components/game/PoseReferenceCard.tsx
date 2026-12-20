"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { YogaPoseConfig } from "@/types/pose";
import { PoseIllustration } from "@/components/shared/PoseIllustration";

export function PoseReferenceCard({ pose }: { pose: YogaPoseConfig }) {
  return (
    <div className="rounded-3xl bg-white/80 border border-forest/10 p-6 sm:p-8 h-full flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={pose.id}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col flex-1"
        >
          <div className="flex items-center justify-center rounded-2xl bg-cream/80 py-6 mb-6">
            <PoseIllustration poseId={pose.id} stroke="#294B38" className="h-40 sm:h-48 w-auto" />
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl text-forest-dark">{pose.name}</h2>
          <p className="text-xs tracking-[0.2em] text-olive uppercase mt-1 mb-4">{pose.sanskritName}</p>
          <p className="text-sm text-charcoal/70 leading-relaxed mb-5">{pose.description}</p>

          <ul className="space-y-2.5 mt-auto">
            {pose.instructions.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-sm text-charcoal/75">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sage shrink-0" />
                {line}
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
