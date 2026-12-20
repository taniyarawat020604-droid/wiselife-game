export interface PoseAttemptResult {
  poseId: string;
  poseName: string;
  completed: boolean;
  bestAccuracy: number; // 0..1
  alignmentPoints: number; // 0..50
  anglePoints: number; // 0..25
  holdPoints: number; // 0..15
  speedPoints: number; // 0..10
  totalPoints: number; // 0..100
  timeSpentMs: number;
}

export interface GameResult {
  poses: PoseAttemptResult[];
  totalPoints: number; // 0..500
  percentScore: number; // 0..100
  completedCount: number;
  totalTimeMs: number;
  bestPoseId: string | null;
  category: ScoreCategory;
  playedAt: number;
}

export type ScoreCategory =
  | "The Yoga Explorer"
  | "The Mindful Beginner"
  | "The Balance Seeker"
  | "The Flexible Explorer"
  | "The Zen Master";

export function categoryForScore(score: number): ScoreCategory {
  if (score <= 30) return "The Yoga Explorer";
  if (score <= 50) return "The Mindful Beginner";
  if (score <= 70) return "The Balance Seeker";
  if (score <= 85) return "The Flexible Explorer";
  return "The Zen Master";
}
