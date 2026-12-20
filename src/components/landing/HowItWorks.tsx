"use client";

import { motion } from "framer-motion";
import { Camera, Sparkles, Trophy } from "lucide-react";
import { Divider } from "@/components/shared/Botanical";

const STEPS = [
  {
    icon: Camera,
    title: "Get Ready",
    body: "Turn on your camera and find your space. Everything runs privately, right in your browser.",
  },
  {
    icon: Sparkles,
    title: "Strike a Pose",
    body: "Match five yoga poses in sixty seconds, guided by real-time feedback on your alignment.",
  },
  {
    icon: Trophy,
    title: "Get Your Score",
    body: "Discover your personalised Yoga Score, then download and challenge your friends to beat it.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 bg-beige/50">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase">
            The Experience
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-forest-dark text-balance">
            How Does It Work?
          </h2>
          <Divider />
        </div>

        <div className="grid sm:grid-cols-3 gap-8 lg:gap-10">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative rounded-3xl bg-white/70 border border-forest/10 p-8 text-center"
            >
              <span className="absolute top-5 right-6 font-serif italic text-2xl text-sage">
                0{i + 1}
              </span>
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-forest">
                <step.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-forest-dark mb-2">{step.title}</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
