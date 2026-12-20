"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function SuccessFlash() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-forest-dark/55 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sage text-forest-dark shadow-lg">
          <Check size={40} strokeWidth={2.5} />
        </div>
        <p className="font-serif italic text-2xl text-cream">Beautiful!</p>
      </motion.div>
    </motion.div>
  );
}
