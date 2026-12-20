"use client";

import { motion } from "framer-motion";
import { YOGA_POSES } from "@/data/yogaPoses";
import { PoseIllustration } from "@/components/shared/PoseIllustration";
import { Divider } from "@/components/shared/Botanical";

export function PosesPreview() {
  return (
    <section id="challenge" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase">
            60 Seconds. 5 Poses.
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-forest-dark text-balance">
            Five Poses. One Challenge.
          </h2>
          <Divider />
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            From grounded stillness to radiant extension — each pose tests a
            different kind of balance, strength and flexibility.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {YOGA_POSES.map((pose, i) => (
            <motion.div
              key={pose.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group rounded-3xl bg-white/70 border border-forest/10 p-5 sm:p-6 text-center hover:bg-white hover:shadow-[0_18px_40px_-20px_rgba(41,75,56,0.35)] transition-all duration-300"
            >
              <div className="mx-auto mb-3 flex h-24 w-full items-center justify-center">
                <PoseIllustration
                  poseId={pose.id}
                  stroke="#294B38"
                  className="h-full w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="font-serif text-base text-forest-dark">{pose.name}</p>
              <p className="text-[11px] tracking-wide text-olive uppercase mt-0.5">
                {pose.sanskritName}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
