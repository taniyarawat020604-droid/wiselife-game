"use client";

import { motion } from "framer-motion";
import { Medal } from "lucide-react";
import type { LeaderboardEntry } from "@/lib/supabase";

const MEDAL_COLORS = ["#C9A24B", "#A8B99A", "#B08968"];

export function LeaderboardTable({ entries, loading }: { entries: LeaderboardEntry[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="rounded-3xl bg-white/70 border border-forest/10 p-10 text-center text-sm text-charcoal/50">
        Loading scores…
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="rounded-3xl bg-white/70 border border-forest/10 p-10 text-center text-sm text-charcoal/50">
        No scores yet — be the first to take the challenge.
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white/70 border border-forest/10 overflow-hidden">
      {entries.map((entry, i) => (
        <motion.div
          key={entry.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: Math.min(i, 10) * 0.04 }}
          className="flex items-center gap-4 px-5 sm:px-7 py-4 border-b border-charcoal/6 last:border-0"
        >
          <div className="w-8 flex items-center justify-center">
            {i < 3 ? (
              <Medal size={20} color={MEDAL_COLORS[i]} fill={MEDAL_COLORS[i]} fillOpacity={0.25} />
            ) : (
              <span className="text-sm text-charcoal/40 font-medium">{i + 1}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-forest-dark truncate">{entry.player_name}</p>
            <p className="text-xs text-charcoal/50">{entry.poses_completed}/5 poses completed</p>
          </div>
          <span className="font-serif text-xl text-forest-dark tabular-nums">{entry.score}</span>
        </motion.div>
      ))}
    </div>
  );
}
