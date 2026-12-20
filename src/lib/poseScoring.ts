import type { Landmark, PoseEvaluation, YogaPoseConfig } from "@/types/pose";
import { isVisible, LM } from "./poseGeometry";

const CORE_LANDMARKS = [
  LM.leftShoulder,
  LM.rightShoulder,
  LM.leftHip,
  LM.rightHip,
];

export function evaluatePose(pose: YogaPoseConfig, lm: Landmark[] | null): PoseEvaluation {
  if (!lm || !isVisible(lm, ...CORE_LANDMARKS)) {
    return { accuracy: 0, alignmentScore: 0, angleScore: 0, feedback: ["Make sure your full body is visible"], visible: false };
  }

  const results = pose.checks.map((check) => ({ check, result: check.evaluate(lm) }));

  const byKind = (kind: "alignment" | "angle") => results.filter((r) => r.check.kind === kind);

  const weighted = (items: typeof results) => {
    const totalWeight = items.reduce((s, r) => s + r.check.weight, 0);
    if (totalWeight === 0) return 1;
    const sum = items.reduce((s, r) => s + r.check.weight * r.result.score, 0);
    return sum / totalWeight;
  };

  const alignmentScore = weighted(byKind("alignment"));
  const angleScore = weighted(byKind("angle"));

  const totalWeight = pose.checks.reduce((s, c) => s + c.weight, 0);
  const accuracy = totalWeight === 0 ? 0 : results.reduce((s, r) => s + r.check.weight * r.result.score, 0) / totalWeight;

  const feedback = results
    .filter((r) => r.result.score < 0.6 && r.result.feedback)
    .sort((a, b) => a.result.score - b.result.score)
    .slice(0, 2)
    .map((r) => r.result.feedback as string);

  return { accuracy, alignmentScore, angleScore, feedback, visible: true };
}
