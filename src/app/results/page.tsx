"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { RotateCcw, Trophy, Clock, Sparkles } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/shared/Button";
import { LeafShape } from "@/components/shared/Botanical";
import { ScoreCircle } from "@/components/results/ScoreCircle";
import { PoseBreakdown } from "@/components/results/PoseBreakdown";
import { ShareButtons } from "@/components/results/ShareButtons";
import { submitScore, isSupabaseConfigured } from "@/lib/supabase";
import type { GameResult } from "@/types/game";

const STORAGE_KEY = "wiselife_result";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<GameResult | null>(null);
  const [checked, setChecked] = useState(false);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Reads a client-only session value that cannot be known during SSR;
    // both server and first client render intentionally show nothing yet.
    const raw = sessionStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- unavoidable: syncing from sessionStorage, which doesn't exist during SSR
    setResult(raw ? (JSON.parse(raw) as GameResult) : null);
    setChecked(true);
  }, []);

  useEffect(() => {
    if (checked && !result) router.replace("/");
  }, [checked, result, router]);

  if (!result) return null;

  const bestPose = result.poses.find((p) => p.poseId === result.bestPoseId);

  async function handleSaveScore() {
    if (!result) return;
    setSaving(true);
    try {
      await submitScore(name, result.percentScore, result.completedCount);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-cream relative overflow-hidden">
      <LeafShape className="pointer-events-none absolute -left-10 top-20 w-28 opacity-25 animate-float-slow" color="#A8B99A" />
      <LeafShape className="pointer-events-none absolute -right-12 bottom-24 w-36 opacity-20 animate-float" color="#294B38" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="flex justify-center mb-10">
          <Logo />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase mb-3">
            Challenge Complete
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-forest-dark italic">You Did It!</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-6"
        >
          <ScoreCircle score={Math.round(result.percentScore)} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2 mb-6">
            <Sparkles size={16} />
            <span className="text-sm font-medium tracking-wide">{result.category}</span>
          </div>

          <div className="flex items-center justify-center gap-8 text-center">
            <div>
              <p className="font-serif text-2xl text-forest-dark">{result.completedCount}/5</p>
              <p className="text-xs text-charcoal/55 mt-0.5">Poses completed</p>
            </div>
            <div className="h-8 w-px bg-charcoal/10" />
            <div>
              <p className="font-serif text-2xl text-forest-dark flex items-center gap-1.5 justify-center">
                <Clock size={16} className="text-olive" />
                {(result.totalTimeMs / 1000).toFixed(0)}s
              </p>
              <p className="text-xs text-charcoal/55 mt-0.5">Time taken</p>
            </div>
            {bestPose && (
              <>
                <div className="h-8 w-px bg-charcoal/10" />
                <div>
                  <p className="font-serif text-2xl text-forest-dark flex items-center gap-1.5 justify-center">
                    <Trophy size={16} className="text-gold" />
                    {Math.round(bestPose.totalPoints)}
                  </p>
                  <p className="text-xs text-charcoal/55 mt-0.5">{bestPose.poseName}</p>
                </div>
              </>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="mb-6">
          <PoseBreakdown poses={result.poses} bestPoseId={result.bestPoseId} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.48 }} className="mb-6">
          <ShareButtons result={result} playerName={name} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="rounded-3xl bg-white/80 border border-forest/10 p-6 sm:p-8 mb-8"
        >
          <h3 className="font-serif text-xl text-forest-dark mb-1">Join the Leaderboard</h3>
          <p className="text-sm text-charcoal/60 mb-4">
            {isSupabaseConfigured ? "Add your name to see how you rank." : "Demo mode — scores are saved on this device only."}
          </p>
          {saved ? (
            <p className="text-sm font-medium text-forest">Your score has been saved. Nicely done!</p>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={24}
                placeholder="Your name (optional)"
                className="flex-1 rounded-full border border-forest/20 bg-cream px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
              <Button onClick={handleSaveScore} disabled={saving}>
                {saving ? "Saving…" : "Save Score"}
              </Button>
            </div>
          )}
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/game">
            <Button size="lg" variant="secondary">
              <RotateCcw size={18} />
              Play Again
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button size="lg" variant="ghost">
              View Leaderboard
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
