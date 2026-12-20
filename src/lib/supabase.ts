import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(SUPABASE_URL as string, SUPABASE_ANON_KEY as string);
  }
  return client;
}

export interface LeaderboardEntry {
  id: string;
  player_name: string;
  score: number;
  poses_completed: number;
  created_at: string;
}

const DEMO_KEY = "wiselife_demo_leaderboard";

function readDemoBoard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DEMO_KEY);
    return raw ? (JSON.parse(raw) as LeaderboardEntry[]) : [];
  } catch {
    return [];
  }
}

function writeDemoBoard(entries: LeaderboardEntry[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DEMO_KEY, JSON.stringify(entries));
}

export async function submitScore(playerName: string, score: number, posesCompleted: number): Promise<void> {
  const clean = playerName.trim().slice(0, 24) || "Anonymous Yogi";
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));
  const safePoses = Math.max(0, Math.min(5, Math.round(posesCompleted)));

  const supabase = getSupabase();
  if (!supabase) {
    const board = readDemoBoard();
    board.push({
      id: crypto.randomUUID(),
      player_name: clean,
      score: safeScore,
      poses_completed: safePoses,
      created_at: new Date().toISOString(),
    });
    writeDemoBoard(board);
    return;
  }

  const { error } = await supabase.from("leaderboard").insert({
    player_name: clean,
    score: safeScore,
    poses_completed: safePoses,
  });
  if (error) throw error;
}

export async function fetchLeaderboard(scope: "today" | "all"): Promise<LeaderboardEntry[]> {
  const supabase = getSupabase();
  if (!supabase) {
    const board = readDemoBoard();
    const filtered =
      scope === "today"
        ? board.filter((e) => new Date(e.created_at).toDateString() === new Date().toDateString())
        : board;
    return filtered.sort((a, b) => b.score - a.score).slice(0, 50);
  }

  let query = supabase.from("leaderboard").select("*").order("score", { ascending: false }).limit(50);
  if (scope === "today") {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    query = query.gte("created_at", startOfDay.toISOString());
  }
  const { data, error } = await query;
  if (error) throw error;
  return data as LeaderboardEntry[];
}
