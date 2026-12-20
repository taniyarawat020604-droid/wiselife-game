"use client";

import { motion } from "framer-motion";
import { Camera, Cpu, EyeOff, AlertTriangle } from "lucide-react";
import { Button } from "@/components/shared/Button";
import type { CameraStatus } from "@/hooks/useCamera";

const POINTS = [
  { icon: Camera, text: "Your front camera detects your body's movement in real time." },
  { icon: Cpu, text: "All pose detection happens locally, right in your browser." },
  { icon: EyeOff, text: "Your video is never recorded, stored, or sent anywhere." },
];

export function IntroCard({
  status,
  error,
  onEnable,
}: {
  status: CameraStatus;
  error: string | null;
  onEnable: () => void;
}) {
  const isBusy = status === "requesting";
  const failed = status === "denied" || status === "error";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white/80 border border-forest/10 p-8 sm:p-10 h-full flex flex-col justify-center"
    >
      <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase mb-3">
        Before We Begin
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl text-forest-dark mb-6 text-balance">
        Let&apos;s set up your camera.
      </h1>

      <div className="flex flex-col gap-5 mb-8">
        {POINTS.map((p) => (
          <div key={p.text} className="flex items-start gap-4">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
              <p.icon size={18} strokeWidth={1.5} />
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed pt-1.5">{p.text}</p>
          </div>
        ))}
      </div>

      {failed && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 p-4">
          <AlertTriangle size={18} className="text-red-500 mt-0.5 shrink-0" />
          <div className="text-sm text-red-700">
            <p className="font-medium">{error ?? "Camera access was denied."}</p>
            <p className="mt-1 text-red-600/80">
              Please allow camera access in your browser settings, then try again.
            </p>
          </div>
        </div>
      )}

      <Button size="lg" onClick={onEnable} disabled={isBusy} className="self-start">
        {isBusy ? "Requesting access…" : failed ? "Try Again" : "Enable Camera"}
      </Button>
    </motion.div>
  );
}
