import type { Landmark } from "@/types/pose";
import { LM } from "./poseGeometry";

export type ReadinessStatus = "no-body" | "too-close" | "move-back" | "ready";

export interface Readiness {
  status: ReadinessStatus;
  message: string;
}

const REQUIRED = [
  LM.leftShoulder,
  LM.rightShoulder,
  LM.leftHip,
  LM.rightHip,
  LM.leftKnee,
  LM.rightKnee,
  LM.leftAnkle,
  LM.rightAnkle,
];

const EDGE_MARGIN = 0.05;

export function checkReadiness(lm: Landmark[] | null): Readiness {
  if (!lm) {
    return { status: "no-body", message: "Make sure your full body is visible." };
  }

  const visible = REQUIRED.every((i) => (lm[i]?.visibility ?? 0) >= 0.45);
  if (!visible) {
    return { status: "no-body", message: "Make sure your full body is visible in the frame." };
  }

  const nearEdge = REQUIRED.some((i) => {
    const p = lm[i];
    return p.x < EDGE_MARGIN || p.x > 1 - EDGE_MARGIN || p.y < EDGE_MARGIN || p.y > 1 - EDGE_MARGIN;
  });
  if (nearEdge) {
    return { status: "move-back", message: "Move a little farther from your camera." };
  }

  const shoulderWidth = Math.abs(lm[LM.leftShoulder].x - lm[LM.rightShoulder].x);
  if (shoulderWidth > 0.55) {
    return { status: "too-close", message: "You're a bit too close — step back for a full view." };
  }

  return { status: "ready", message: "Great! You're ready." };
}
