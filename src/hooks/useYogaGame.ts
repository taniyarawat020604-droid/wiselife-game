import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GAME_DURATION_S, YOGA_POSES } from "@/data/yogaPoses";
import { evaluatePose } from "@/lib/poseScoring";
import type { Landmark } from "@/types/pose";
import type { GameResult, PoseAttemptResult } from "@/types/game";
import { categoryForScore } from "@/types/game";
import { useGameTimer } from "./useGameTimer";

const POSE_TIME_BUDGET_MS = (GAME_DURATION_S * 1000) / YOGA_POSES.length;

export type GamePhase = "idle" | "playing" | "finished";

interface LiveState {
  accuracy: number; // 0..100
  feedback: string[];
  holdProgress: number; // 0..1
  visible: boolean;
}

function emptyAttempt(poseIndex: number): PoseAttemptResult {
  const pose = YOGA_POSES[poseIndex];
  return {
    poseId: pose.id,
    poseName: pose.name,
    completed: false,
    bestAccuracy: 0,
    alignmentPoints: 0,
    anglePoints: 0,
    holdPoints: 0,
    speedPoints: 0,
    totalPoints: 0,
    timeSpentMs: 0,
  };
}

export function useYogaGame() {
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [poseIndex, setPoseIndex] = useState(0);
  const [live, setLive] = useState<LiveState>({ accuracy: 0, feedback: [], holdProgress: 0, visible: false });
  const [results, setResults] = useState<PoseAttemptResult[]>(() => YOGA_POSES.map((_, i) => emptyAttempt(i)));
  const [finalResult, setFinalResult] = useState<GameResult | null>(null);

  const poseIndexRef = useRef(0);
  const bestRef = useRef({ accuracy: 0, alignment: 0, angle: 0 });
  const holdStartRef = useRef<number | null>(null);
  const poseStartRef = useRef<number>(0);
  const resultsRef = useRef<PoseAttemptResult[]>(results);
  const completedThisRunRef = useRef<Set<number>>(new Set());
  const phaseRef = useRef(phase);
  useEffect(() => {
    phaseRef.current = phase;
  });

  const finishGame = useCallback((timeUsedMs: number) => {
    setPhase("finished");
    const finalResults = resultsRef.current;
    const totalPoints = finalResults.reduce((s, r) => s + r.totalPoints, 0);
    const completedCount = finalResults.filter((r) => r.completed).length;
    const best = finalResults.reduce((a, b) => (b.totalPoints > a.totalPoints ? b : a), finalResults[0]);
    const percentScore = (totalPoints / (finalResults.length * 100)) * 100;
    const result: GameResult = {
      poses: finalResults,
      totalPoints,
      percentScore,
      completedCount,
      totalTimeMs: timeUsedMs,
      bestPoseId: best && best.totalPoints > 0 ? best.poseId : null,
      category: categoryForScore(percentScore),
      playedAt: Date.now(),
    };
    setFinalResult(result);
  }, []);

  const timer = useGameTimer(GAME_DURATION_S, () => {
    finalizeCurrentPose(false);
    finishGame(GAME_DURATION_S * 1000);
  });

  const resetPoseTracking = useCallback(() => {
    bestRef.current = { accuracy: 0, alignment: 0, angle: 0 };
    holdStartRef.current = null;
    poseStartRef.current = Date.now();
  }, []);

  function finalizeCurrentPose(success: boolean) {
    const idx = poseIndexRef.current;
    if (completedThisRunRef.current.has(idx)) return;
    const pose = YOGA_POSES[idx];
    const timeSpentMs = Date.now() - poseStartRef.current;
    const alignmentPoints = bestRef.current.alignment * 50;
    const anglePoints = bestRef.current.angle * 25;
    const holdPoints = success ? 15 : 0;
    const speedPoints = success ? Math.max(0, Math.min(10, 10 * (1 - timeSpentMs / (POSE_TIME_BUDGET_MS * 1.6)))) : 0;
    const totalPoints = Math.min(100, alignmentPoints + anglePoints + holdPoints + speedPoints);

    const attempt: PoseAttemptResult = {
      poseId: pose.id,
      poseName: pose.name,
      completed: success,
      bestAccuracy: bestRef.current.accuracy,
      alignmentPoints,
      anglePoints,
      holdPoints,
      speedPoints,
      totalPoints,
      timeSpentMs,
    };
    const next = [...resultsRef.current];
    next[idx] = attempt;
    resultsRef.current = next;
    setResults(next);
    completedThisRunRef.current.add(idx);
  }

  const advanceToNextPose = useCallback(() => {
    const idx = poseIndexRef.current;
    if (idx >= YOGA_POSES.length - 1) {
      finishGame(GAME_DURATION_S * 1000 - timer.remainingMs);
      timer.stop();
      return;
    }
    poseIndexRef.current = idx + 1;
    setPoseIndex(idx + 1);
    resetPoseTracking();
    setLive({ accuracy: 0, feedback: [], holdProgress: 0, visible: false });
  }, [finishGame, resetPoseTracking, timer]);

  const start = useCallback(() => {
    poseIndexRef.current = 0;
    completedThisRunRef.current = new Set();
    const fresh = YOGA_POSES.map((_, i) => emptyAttempt(i));
    resultsRef.current = fresh;
    setResults(fresh);
    setPoseIndex(0);
    setFinalResult(null);
    resetPoseTracking();
    setLive({ accuracy: 0, feedback: [], holdProgress: 0, visible: false });
    setPhase("playing");
    timer.start();
  }, [resetPoseTracking, timer]);

  const handleFrame = useCallback(
    (landmarks: Landmark[] | null) => {
      if (phaseRef.current !== "playing") return;
      const pose = YOGA_POSES[poseIndexRef.current];
      const evaluation = evaluatePose(pose, landmarks);

      if (evaluation.accuracy > bestRef.current.accuracy) {
        bestRef.current = {
          accuracy: evaluation.accuracy,
          alignment: evaluation.alignmentScore,
          angle: evaluation.angleScore,
        };
      }

      let holdProgress = 0;
      if (evaluation.visible && evaluation.accuracy >= pose.accuracyThreshold) {
        if (holdStartRef.current === null) holdStartRef.current = Date.now();
        const elapsed = Date.now() - holdStartRef.current;
        holdProgress = Math.min(1, elapsed / pose.holdDurationMs);
        if (elapsed >= pose.holdDurationMs) {
          finalizeCurrentPose(true);
          advanceToNextPose();
          return;
        }
      } else {
        holdStartRef.current = null;
      }

      setLive({
        accuracy: Math.round(evaluation.accuracy * 100),
        feedback: evaluation.feedback,
        holdProgress,
        visible: evaluation.visible,
      });
    },
    [advanceToNextPose]
  );

  const skipPose = useCallback(() => {
    finalizeCurrentPose(false);
    advanceToNextPose();
  }, [advanceToNextPose]);

  const currentPose = useMemo(() => YOGA_POSES[poseIndex], [poseIndex]);

  return {
    phase,
    poseIndex,
    currentPose,
    totalPoses: YOGA_POSES.length,
    live,
    results,
    finalResult,
    secondsLeft: timer.secondsLeft,
    remainingMs: timer.remainingMs,
    start,
    handleFrame,
    skipPose,
  };
}
