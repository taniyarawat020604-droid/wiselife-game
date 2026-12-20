"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/landing/Header";
import { Button } from "@/components/shared/Button";
import { Divider } from "@/components/shared/Botanical";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { fetchLeaderboard, type LeaderboardEntry } from "@/lib/supabase";

type Scope = "today" | "all";

export default function LeaderboardPage() {
  const [scope, setScope] = useState<Scope>("today");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loadedScope, setLoadedScope] = useState<Scope | null>(null);
  const loading = loadedScope !== scope;

  useEffect(() => {
    let cancelled = false;
    fetchLeaderboard(scope)
      .then((data) => {
        if (cancelled) return;
        setEntries(data);
        setLoadedScope(scope);
      })
      .catch(() => {
        if (cancelled) return;
        setEntries([]);
        setLoadedScope(scope);
      });
    return () => {
      cancelled = true;
    };
  }, [scope]);

  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <div className="mx-auto max-w-2xl px-5 sm:px-8 pt-32 pb-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-charcoal/60 hover:text-forest mb-8">
          <ArrowLeft size={16} />
          Back home
        </Link>

        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.25em] text-olive uppercase">Hall of Flexibility</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-forest-dark">Leaderboard</h1>
          <Divider />
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full bg-beige p-1">
            {(["today", "all"] as Scope[]).map((s) => (
              <button
                key={s}
                onClick={() => setScope(s)}
                className={clsx(
                  "px-5 py-2 rounded-full text-sm font-medium transition-colors",
                  scope === s ? "bg-forest text-cream" : "text-charcoal/60 hover:text-forest"
                )}
              >
                {s === "today" ? "Today" : "All Time"}
              </button>
            ))}
          </div>
        </div>

        <LeaderboardTable entries={entries} loading={loading} />

        <div className="flex justify-center mt-10">
          <Link href="/game">
            <Button size="lg">Take the Challenge</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
