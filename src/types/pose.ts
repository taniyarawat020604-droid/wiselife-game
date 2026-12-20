export interface Landmark {
  x: number;
  y: number;
  z: number;
  visibility?: number;
}

export type CheckKind = "alignment" | "angle";

export interface CheckResult {
  score: number; // 0..1
  feedback?: string;
}

export interface PoseCheck {
  id: string;
  kind: CheckKind;
  weight: number;
  label: string;
  evaluate: (lm: Landmark[]) => CheckResult;
}

export interface PoseEvaluation {
  accuracy: number; // 0..1 overall
  alignmentScore: number; // 0..1
  angleScore: number; // 0..1
  feedback: string[];
  visible: boolean;
}

export interface YogaPoseConfig {
  id: string;
  name: string;
  sanskritName: string;
  emoji: string;
  description: string;
  instructions: string[];
  holdDurationMs: number;
  accuracyThreshold: number; // 0..1
  checks: PoseCheck[];
}
