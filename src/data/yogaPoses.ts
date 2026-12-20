import type { Landmark, PoseCheck, YogaPoseConfig } from "@/types/pose";
import {
  LM,
  angleAt,
  angleFromVertical,
  distance,
  midY,
  scoreAgainstTarget,
  scoreAtLeast,
  scoreAtMost,
} from "@/lib/poseGeometry";

type Side = "left" | "right";

function sideIdx(side: Side) {
  return side === "left"
    ? { shoulder: LM.leftShoulder, elbow: LM.leftElbow, wrist: LM.leftWrist, hip: LM.leftHip, knee: LM.leftKnee, ankle: LM.leftAnkle }
    : { shoulder: LM.rightShoulder, elbow: LM.rightElbow, wrist: LM.rightWrist, hip: LM.rightHip, knee: LM.rightKnee, ankle: LM.rightAnkle };
}

function kneeAngle(lm: Landmark[], side: Side) {
  const s = sideIdx(side);
  return angleAt(lm, s.hip, s.knee, s.ankle);
}

function check(id: string, kind: PoseCheck["kind"], weight: number, label: string, evaluate: PoseCheck["evaluate"]): PoseCheck {
  return { id, kind, weight, label, evaluate };
}

// ---------- 1. Mountain Pose ----------
const mountainChecks: PoseCheck[] = [
  check("spine", "alignment", 1, "Spine aligned", (lm) => {
    const left = Math.abs(angleFromVertical(lm, LM.leftHip, LM.leftShoulder));
    const right = Math.abs(angleFromVertical(lm, LM.rightHip, LM.rightShoulder));
    const avg = (left + right) / 2;
    return { score: scoreAgainstTarget(avg, 0, 10), feedback: "Stand tall — lengthen your spine straight up" };
  }),
  check("legsStraight", "angle", 1, "Legs straight", (lm) => {
    const avg = (kneeAngle(lm, "left") + kneeAngle(lm, "right")) / 2;
    return { score: scoreAgainstTarget(avg, 176, 14), feedback: "Straighten both knees" };
  }),
  check("armsStraight", "angle", 0.7, "Arms relaxed", (lm) => {
    const l = angleAt(lm, LM.leftShoulder, LM.leftElbow, LM.leftWrist);
    const r = angleAt(lm, LM.rightShoulder, LM.rightElbow, LM.rightWrist);
    return { score: scoreAgainstTarget((l + r) / 2, 172, 20), feedback: "Relax your arms straight by your sides" };
  }),
  check("armsByBody", "alignment", 0.8, "Arms by sides", (lm) => {
    const l = angleAt(lm, LM.leftElbow, LM.leftShoulder, LM.leftHip);
    const r = angleAt(lm, LM.rightElbow, LM.rightShoulder, LM.rightHip);
    return { score: scoreAgainstTarget((l + r) / 2, 8, 16), feedback: "Bring your arms in close beside your body" };
  }),
  check("shouldersLevel", "alignment", 0.6, "Shoulders level", (lm) => {
    const diff = Math.abs(lm[LM.leftShoulder].y - lm[LM.rightShoulder].y);
    const scale = distance(lm, LM.leftShoulder, LM.rightShoulder) || 0.2;
    return { score: scoreAtMost(diff / scale, 0.12, 0.3), feedback: "Level your shoulders" };
  }),
];

// ---------- 2. Tree Pose ----------
function standingSide(lm: Landmark[]): Side {
  return lm[LM.leftAnkle].y > lm[LM.rightAnkle].y ? "left" : "right";
}

const treeChecks: PoseCheck[] = [
  check("standingLeg", "angle", 1, "Standing leg straight", (lm) => {
    const stand = standingSide(lm);
    return { score: scoreAgainstTarget(kneeAngle(lm, stand), 175, 15), feedback: "Straighten your standing leg" };
  }),
  check("liftedFoot", "alignment", 1, "Foot lifted", (lm) => {
    const stand = standingSide(lm);
    const lift = stand === "left" ? "right" : "left";
    const standIdx = sideIdx(stand);
    const liftIdx = sideIdx(lift);
    const legLength = distance(lm, standIdx.hip, standIdx.knee) + distance(lm, standIdx.knee, standIdx.ankle);
    const liftedAboveKnee = standIdx ? lm[standIdx.knee].y - lm[liftIdx.ankle].y : 0;
    return {
      score: scoreAtLeast(liftedAboveKnee / (legLength || 0.3), -0.05, 0.6),
      feedback: "Lift your foot up to rest against your standing leg",
    };
  }),
  check("liftedKneeBent", "angle", 0.8, "Knee turned out", (lm) => {
    const stand = standingSide(lm);
    const lift = stand === "left" ? "right" : "left";
    return { score: scoreAgainstTarget(kneeAngle(lm, lift), 75, 30), feedback: "Bend your lifted knee and open it out to the side" };
  }),
  check("handsCenter", "alignment", 0.9, "Hands together", (lm) => {
    const shoulderWidth = distance(lm, LM.leftShoulder, LM.rightShoulder) || 0.2;
    const wristGap = distance(lm, LM.leftWrist, LM.rightWrist);
    return { score: scoreAtMost(wristGap / shoulderWidth, 0.5, 0.9), feedback: "Bring your palms together in front of your chest" };
  }),
  check("hipsLevel", "alignment", 0.5, "Hips level", (lm) => {
    const diff = Math.abs(lm[LM.leftHip].y - lm[LM.rightHip].y);
    const scale = distance(lm, LM.leftHip, LM.rightHip) || 0.15;
    return { score: scoreAtMost(diff / scale, 0.25, 0.5), feedback: "Keep your hips level and square" };
  }),
];

// ---------- shared wide-stance helpers ----------
function frontSide(lm: Landmark[]): Side {
  return kneeAngle(lm, "left") < kneeAngle(lm, "right") ? "left" : "right";
}

function stanceRatio(lm: Landmark[]): number {
  const ankleGap = distance(lm, LM.leftAnkle, LM.rightAnkle);
  const hipGap = distance(lm, LM.leftHip, LM.rightHip) || 0.15;
  return ankleGap / hipGap;
}

// ---------- 3. Warrior II ----------
const warriorIIChecks: PoseCheck[] = [
  check("stance", "alignment", 1, "Wide stance", (lm) => ({
    score: scoreAgainstTarget(stanceRatio(lm), 3.0, 1.0),
    feedback: "Step your feet wider apart",
  })),
  check("frontKnee", "angle", 1, "Front knee bent", (lm) => {
    const front = frontSide(lm);
    return { score: scoreAgainstTarget(kneeAngle(lm, front), 100, 25), feedback: "Bend your front knee to a right angle" };
  }),
  check("backLeg", "angle", 0.8, "Back leg straight", (lm) => {
    const front = frontSide(lm);
    const back = front === "left" ? "right" : "left";
    return { score: scoreAgainstTarget(kneeAngle(lm, back), 172, 16), feedback: "Straighten your back leg" };
  }),
  check("armsHeight", "alignment", 0.8, "Arms at shoulder height", (lm) => {
    const shoulderY = midY(lm, LM.leftShoulder, LM.rightShoulder);
    const wristY = midY(lm, LM.leftWrist, LM.rightWrist);
    const scale = distance(lm, LM.leftShoulder, LM.leftHip) || 0.25;
    return { score: scoreAtMost(Math.abs(wristY - shoulderY) / scale, 0.25, 0.6), feedback: "Raise your arms to shoulder height" };
  }),
  check("armsWide", "angle", 0.9, "Arms extended wide", (lm) => {
    const l = angleAt(lm, LM.leftElbow, LM.leftShoulder, LM.leftHip);
    const r = angleAt(lm, LM.rightElbow, LM.rightShoulder, LM.rightHip);
    return { score: scoreAgainstTarget((l + r) / 2, 90, 25), feedback: "Stretch your arms straight out to each side" };
  }),
  check("armsStraight", "angle", 0.6, "Arms straight", (lm) => {
    const l = angleAt(lm, LM.leftShoulder, LM.leftElbow, LM.leftWrist);
    const r = angleAt(lm, LM.rightShoulder, LM.rightElbow, LM.rightWrist);
    return { score: scoreAgainstTarget((l + r) / 2, 172, 20), feedback: "Keep both arms straight" };
  }),
];

// ---------- 4. Goddess Pose ----------
const goddessChecks: PoseCheck[] = [
  check("stance", "alignment", 1, "Wide squat stance", (lm) => ({
    score: scoreAgainstTarget(stanceRatio(lm), 2.3, 1.0),
    feedback: "Step your feet out wider, toes turned out",
  })),
  check("kneesBent", "angle", 1, "Knees bent", (lm) => {
    const avg = (kneeAngle(lm, "left") + kneeAngle(lm, "right")) / 2;
    return { score: scoreAgainstTarget(avg, 112, 25), feedback: "Bend both knees and sink into a squat" };
  }),
  check("torsoUpright", "alignment", 0.8, "Torso upright", (lm) => {
    const l = Math.abs(angleFromVertical(lm, LM.leftHip, LM.leftShoulder));
    const r = Math.abs(angleFromVertical(lm, LM.rightHip, LM.rightShoulder));
    return { score: scoreAgainstTarget((l + r) / 2, 0, 14), feedback: "Keep your chest lifted and spine tall" };
  }),
  check("cactusArms", "angle", 0.9, "Elbows at 90 degrees", (lm) => {
    const l = angleAt(lm, LM.leftShoulder, LM.leftElbow, LM.leftWrist);
    const r = angleAt(lm, LM.rightShoulder, LM.rightElbow, LM.rightWrist);
    return { score: scoreAgainstTarget((l + r) / 2, 90, 28), feedback: "Bend your elbows to about 90 degrees" };
  }),
  check("elbowsHeight", "alignment", 0.7, "Elbows at shoulder height", (lm) => {
    const scale = distance(lm, LM.leftShoulder, LM.leftHip) || 0.25;
    const l = Math.abs(lm[LM.leftElbow].y - lm[LM.leftShoulder].y);
    const r = Math.abs(lm[LM.rightElbow].y - lm[LM.rightShoulder].y);
    return { score: scoreAtMost((l + r) / 2 / scale, 0.3, 0.6), feedback: "Raise your elbows to shoulder height" };
  }),
  check("forearmsUp", "alignment", 0.6, "Forearms raised", (lm) => {
    const l = lm[LM.leftWrist].y - lm[LM.leftElbow].y;
    const r = lm[LM.rightWrist].y - lm[LM.rightElbow].y;
    const scale = distance(lm, LM.leftElbow, LM.leftWrist) || 0.15;
    return { score: scoreAtMost((l + r) / 2 / scale, 0.1, 0.8), feedback: "Point your fingertips up toward the sky" };
  }),
];

// ---------- 5. Extended Side Angle ----------
const sideAngleChecks: PoseCheck[] = [
  check("stance", "alignment", 1, "Wide stance", (lm) => ({
    score: scoreAgainstTarget(stanceRatio(lm), 3.0, 1.1),
    feedback: "Step your feet wider apart",
  })),
  check("frontKnee", "angle", 1, "Front knee bent", (lm) => {
    const front = frontSide(lm);
    return { score: scoreAgainstTarget(kneeAngle(lm, front), 100, 25), feedback: "Bend your front knee deeply" };
  }),
  check("backLeg", "angle", 0.7, "Back leg straight", (lm) => {
    const front = frontSide(lm);
    const back = front === "left" ? "right" : "left";
    return { score: scoreAgainstTarget(kneeAngle(lm, back), 170, 16), feedback: "Straighten your back leg" };
  }),
  check("torsoLean", "alignment", 0.9, "Torso leaning over front leg", (lm) => {
    const front = frontSide(lm);
    const idx = sideIdx(front);
    const lean = Math.abs(angleFromVertical(lm, idx.hip, idx.shoulder));
    return { score: scoreAgainstTarget(lean, 38, 22), feedback: "Lean your torso down over your front knee" };
  }),
  check("topArmExtended", "angle", 0.8, "Top arm reaching overhead", (lm) => {
    const front = frontSide(lm);
    const topSide: Side = front === "left" ? "right" : "left";
    const idx = sideIdx(topSide);
    return { score: scoreAgainstTarget(angleAt(lm, idx.shoulder, idx.elbow, idx.wrist), 170, 22), feedback: "Reach your top arm straight overhead" };
  }),
  check("armInLine", "alignment", 0.7, "Arm in line with torso", (lm) => {
    const front = frontSide(lm);
    const topSide: Side = front === "left" ? "right" : "left";
    const frontIdx = sideIdx(front);
    const topIdx = sideIdx(topSide);
    const torsoAngle = angleFromVertical(lm, frontIdx.hip, frontIdx.shoulder);
    const armAngle = angleFromVertical(lm, topIdx.shoulder, topIdx.wrist);
    return { score: scoreAgainstTarget(Math.abs(torsoAngle - armAngle), 0, 22), feedback: "Extend your top arm in one long line from your foot" };
  }),
];

export const YOGA_POSES: YogaPoseConfig[] = [
  {
    id: "mountain",
    name: "Mountain Pose",
    sanskritName: "Tadasana",
    emoji: "🧍",
    description: "The foundation of every standing pose — rooted, tall, and still.",
    instructions: [
      "Stand with feet hip-width apart",
      "Lengthen your spine straight up",
      "Let your arms rest gently by your sides",
      "Relax your shoulders down and back",
    ],
    holdDurationMs: 2000,
    accuracyThreshold: 0.72,
    checks: mountainChecks,
  },
  {
    id: "tree",
    name: "Tree Pose",
    sanskritName: "Vrikshasana",
    emoji: "🌳",
    description: "Find your balance, rooted through one leg like a tree.",
    instructions: [
      "Shift your weight onto one leg",
      "Place the other foot against your inner thigh or calf",
      "Bring your palms together at your chest",
      "Fix your gaze on a steady point",
    ],
    holdDurationMs: 2000,
    accuracyThreshold: 0.68,
    checks: treeChecks,
  },
  {
    id: "warrior2",
    name: "Warrior II",
    sanskritName: "Virabhadrasana II",
    emoji: "⚔️",
    description: "Strength and focus — a powerful wide-legged stance.",
    instructions: [
      "Step your feet wide apart",
      "Bend your front knee to a right angle",
      "Straighten your back leg",
      "Stretch both arms out to shoulder height",
    ],
    holdDurationMs: 2000,
    accuracyThreshold: 0.68,
    checks: warriorIIChecks,
  },
  {
    id: "goddess",
    name: "Goddess Pose",
    sanskritName: "Utkata Konasana",
    emoji: "👑",
    description: "A grounded squat that builds heat and inner power.",
    instructions: [
      "Step your feet wide, toes turned out",
      "Bend both knees into a squat",
      "Raise your elbows to shoulder height, forearms up",
      "Keep your chest lifted",
    ],
    holdDurationMs: 2000,
    accuracyThreshold: 0.66,
    checks: goddessChecks,
  },
  {
    id: "side-angle",
    name: "Extended Side Angle",
    sanskritName: "Utthita Parsvakonasana",
    emoji: "🏹",
    description: "One long, radiant line of energy from heel to fingertips.",
    instructions: [
      "Step your feet wide apart, front knee bent deeply",
      "Lean your torso down over your front leg",
      "Reach your top arm straight overhead",
      "Form one long line from your back foot to your fingertips",
    ],
    holdDurationMs: 2000,
    accuracyThreshold: 0.62,
    checks: sideAngleChecks,
  },
];

export const POSE_HOLD_MS = 2000;
export const GAME_DURATION_S = 60;
