"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, EyeOff } from "lucide-react";

const POINTS = [
  { icon: Cpu, text: "Pose detection runs entirely on your device, powered by Google's MediaPipe." },
  { icon: EyeOff, text: "Nothing is recorded. Your camera feed is never uploaded or stored anywhere." },
  { icon: ShieldCheck, text: "No account needed. Play as a guest, or save your score to the leaderboard." },
];

export function PrivacyNote() {
  return (
    <section className="py-20 sm:py-28 bg-forest-dark text-cream">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.25em] text-sage uppercase">
          Private By Design
        </p>
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-balance">
          Real AI, right in your browser.
        </h2>
        <p className="mt-4 text-cream/70 max-w-xl mx-auto leading-relaxed">
          The Challenge uses on-device computer vision to read your body&apos;s
          landmarks and calculate real pose-matching accuracy — no server,
          no cloud, no footage leaving your screen.
        </p>

        <div className="mt-14 grid sm:grid-cols-3 gap-8">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage">
                <p.icon size={24} strokeWidth={1.5} />
              </div>
              <p className="text-sm text-cream/80 leading-relaxed max-w-[220px]">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
