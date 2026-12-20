"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { BlobShape, LeafShape } from "@/components/shared/Botanical";
import { PoseIllustration } from "@/components/shared/PoseIllustration";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: EASE_OUT },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <BlobShape className="absolute -right-32 -top-20 w-[520px] opacity-60" color="#E9E2D5" />
        <LeafShape className="absolute left-4 bottom-10 w-14 rotate-12 opacity-50 animate-float-slow" color="#A8B99A" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="text-xs font-semibold tracking-[0.25em] text-olive uppercase mb-6"
          >
            WiseLife Presents · New Year 2027
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-serif text-balance text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-forest-dark"
          >
            Find Your Balance.
            <br />
            <span className="italic text-forest">Challenge Your Limits.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 text-lg text-charcoal/75 max-w-md leading-relaxed"
          >
            Five yoga poses. Sixty seconds. One chance to discover your inner
            yogi. Are you ready?
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/game">
              <Button size="lg">Start the Challenge</Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="lg" variant="secondary">
                How It Works
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-white/70 border border-forest/15 px-4 py-2"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-forest animate-pulse-ring" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-forest" />
            </span>
            <Timer size={14} className="text-forest" />
            <span className="text-xs font-medium tracking-wide text-forest-dark">
              60 SECOND CHALLENGE
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-sage/40 via-beige to-sage-light/30" />
          <div className="absolute inset-0 rounded-[3rem] border border-forest/10" />
          <PoseIllustration
            poseId="tree"
            stroke="#294B38"
            className="absolute inset-0 m-auto h-3/4 w-3/4 drop-shadow-sm"
          />
          <LeafShape className="absolute -right-6 top-10 w-10 rotate-45 opacity-80" color="#77866A" />
          <LeafShape className="absolute -left-5 bottom-16 w-8 -rotate-12 opacity-70" color="#A8B99A" />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-white/85 backdrop-blur px-5 py-3 text-center shadow-sm">
            <p className="font-serif italic text-forest text-sm">Tree Pose</p>
            <p className="text-[11px] tracking-wide text-olive uppercase">Vrikshasana</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
