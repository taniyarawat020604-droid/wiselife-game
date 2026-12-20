"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, ScanLine } from "lucide-react";
import { Button } from "@/components/shared/Button";
import type { Readiness } from "@/lib/bodyReadiness";

export function PositioningCard({
  modelLoading,
  readiness,
  onContinue,
}: {
  modelLoading: boolean;
  readiness: Readiness | null;
  onContinue: () => void;
}) {
  const ready = readiness?.status === "ready";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white/80 border border-forest/10 p-8 sm:p-10 h-full flex flex-col justify-center"
    >
      <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase mb-3">
        Position Yourself
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl text-forest-dark mb-5 text-balance">
        Step back until we can see your whole body.
      </h1>
      <p className="text-sm text-charcoal/70 leading-relaxed mb-8 max-w-sm">
        Stand a few steps away from your camera, with your head and feet both
        visible in the frame.
      </p>

      <div className="rounded-2xl bg-cream border border-forest/10 px-5 py-4 mb-8 min-h-[64px] flex items-center gap-3">
        <AnimatePresence mode="wait">
          {modelLoading ? (
            <motion.div key="loading" className="flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Loader2 size={20} className="animate-spin text-olive" />
              <span className="text-sm text-charcoal/70">Loading pose detection model…</span>
            </motion.div>
          ) : (
            <motion.div
              key={readiness?.status ?? "none"}
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
            >
              {ready ? (
                <CheckCircle2 size={20} className="text-forest shrink-0" />
              ) : (
                <ScanLine size={20} className="text-olive shrink-0" />
              )}
              <span className={ready ? "text-sm font-medium text-forest" : "text-sm text-charcoal/70"}>
                {readiness?.message ?? "Make sure your full body is visible."}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Button size="lg" onClick={onContinue} disabled={!ready} className="self-start">
        Let&apos;s Go
      </Button>
    </motion.div>
  );
}
