import type { Landmark } from "@/types/pose";

// BlazePose / MediaPipe Pose Landmarker indices
export const LM = {
  nose: 0,
  leftShoulder: 11,
  rightShoulder: 12,
  leftElbow: 13,
  rightElbow: 14,
  leftWrist: 15,
  rightWrist: 16,
  leftHip: 23,
  rightHip: 24,
  leftKnee: 25,
  rightKnee: 26,
  leftAnkle: 27,
  rightAnkle: 28,
  leftFootIndex: 31,
  rightFootIndex: 32,
} as const;

const MIN_VISIBILITY = 0.4;

export function isVisible(lm: Landmark[], ...indices: number[]): boolean {
  return indices.every((i) => {
    const p = lm[i];
    return p && (p.visibility === undefined || p.visibility >= MIN_VISIBILITY);
  });
}

/** Angle ABC in degrees, at vertex B, in the 2D (x,y) plane. */
export function angleAt(lm: Landmark[], a: number, b: number, c: number): number {
  const A = lm[a];
  const B = lm[b];
  const C = lm[c];
  const v1 = { x: A.x - B.x, y: A.y - B.y };
  const v2 = { x: C.x - B.x, y: C.y - B.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const mag1 = Math.hypot(v1.x, v1.y);
  const mag2 = Math.hypot(v2.x, v2.y);
  if (mag1 === 0 || mag2 === 0) return 0;
  const cos = Math.min(1, Math.max(-1, dot / (mag1 * mag2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/** Angle of the vector A->B from vertical (0deg = straight up), in degrees, signed. */
export function angleFromVertical(lm: Landmark[], a: number, b: number): number {
  const A = lm[a];
  const B = lm[b];
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return deg;
}

export function distance(lm: Landmark[], a: number, b: number): number {
  const A = lm[a];
  const B = lm[b];
  return Math.hypot(A.x - B.x, A.y - B.y);
}

export function midY(lm: Landmark[], a: number, b: number): number {
  return (lm[a].y + lm[b].y) / 2;
}

export function midX(lm: Landmark[], a: number, b: number): number {
  return (lm[a].x + lm[b].x) / 2;
}

/** 1.0 when value is within [target-tolerance, target+tolerance], falling off linearly to 0 at 2x tolerance away. */
export function scoreAgainstTarget(value: number, target: number, tolerance: number): number {
  const diff = Math.abs(value - target);
  if (diff <= tolerance) return 1;
  const falloff = tolerance * 1.5;
  const score = 1 - (diff - tolerance) / falloff;
  return Math.max(0, Math.min(1, score));
}

/** 1.0 when value >= min, falling off linearly below min across `softness`. */
export function scoreAtLeast(value: number, min: number, softness: number): number {
  if (value >= min) return 1;
  const score = 1 - (min - value) / softness;
  return Math.max(0, Math.min(1, score));
}

/** 1.0 when value <= max, falling off linearly above max across `softness`. */
export function scoreAtMost(value: number, max: number, softness: number): number {
  if (value <= max) return 1;
  const score = 1 - (value - max) / softness;
  return Math.max(0, Math.min(1, score));
}
