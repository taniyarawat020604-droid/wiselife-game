"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { CameraStage, type CameraStageHandle } from "@/components/game/CameraStage";
import { IntroCard } from "@/components/game/IntroCard";
import { PositioningCard } from "@/components/game/PositioningCard";
import { PoseReferenceCard } from "@/components/game/PoseReferenceCard";
import { GameTopBar } from "@/components/game/GameTopBar";
import { AccuracyHud } from "@/components/game/AccuracyHud";
import { SuccessFlash } from "@/components/game/SuccessFlash";
import { useYogaGame } from "@/hooks/useYogaGame";
import type { CameraStatus } from "@/hooks/useCamera";
import type { Readiness } from "@/lib/bodyReadiness";

type Phase = "intro" | "setup" | "playing";

export default function GamePage() {
  const router = useRouter();
  const game = useYogaGame();
  const stageRef = useRef<CameraStageHandle>(null);

  const [cameraRequested, setCameraRequested] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>("idle");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [modelStatus, setModelStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [readiness, setReadiness] = useState<Readiness | null>(null);
  const [showFlash, setShowFlash] = useState(false);

  const phase: Phase =
    game.phase === "playing" || game.phase === "finished"
      ? "playing"
      : cameraStatus === "ready"
        ? "setup"
        : "intro";

  const prevPoseIndex = useRef(0);

  useEffect(() => {
    if (game.phase === "finished" && game.finalResult) {
      stageRef.current?.stop();
      sessionStorage.setItem("wiselife_result", JSON.stringify(game.finalResult));
      router.push("/results");
    }
  }, [game.phase, game.finalResult, router]);

  useEffect(() => {
    if (game.poseIndex !== prevPoseIndex.current && game.phase === "playing") {
      const completedPrev = game.results[prevPoseIndex.current]?.completed;
      prevPoseIndex.current = game.poseIndex;
      if (completedPrev) {
        setShowFlash(true);
        const t = setTimeout(() => setShowFlash(false), 850);
        return () => clearTimeout(t);
      }
    }
  }, [game.poseIndex, game.phase, game.results]);

  const handleEnableCamera = useCallback(() => setCameraRequested(true), []);

  const handleContinueToGame = useCallback(() => {
    prevPoseIndex.current = 0;
    game.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleExit = useCallback(() => {
    stageRef.current?.stop();
    router.push("/");
  }, [router]);

  return (
    <main className="min-h-screen bg-cream flex flex-col">
      <GameTopBar
        secondsLeft={game.secondsLeft}
        poseIndex={game.poseIndex}
        totalPoses={game.totalPoses}
        onExit={handleExit}
        showProgress={phase === "playing"}
      />

      <div className="flex-1 px-4 sm:px-8 pb-6 sm:pb-10">
        <div className="mx-auto max-w-6xl h-full grid lg:grid-cols-2 gap-5 sm:gap-8 min-w-0">
          <div className="order-2 lg:order-1 min-h-[360px] min-w-0">
            {phase === "intro" && (
              <IntroCard status={cameraStatus} error={cameraError} onEnable={handleEnableCamera} />
            )}
            {phase === "setup" && (
              <PositioningCard
                modelLoading={modelStatus !== "ready"}
                readiness={readiness}
                onContinue={handleContinueToGame}
              />
            )}
            {phase === "playing" && <PoseReferenceCard pose={game.currentPose} />}
          </div>

          <div className="order-1 lg:order-2 relative w-full rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] min-w-0 shadow-[0_24px_60px_-20px_rgba(41,75,56,0.35)]">
            <CameraStage
              ref={stageRef}
              phase={phase}
              shouldStream={cameraRequested}
              onCameraStatus={(s, e) => {
                setCameraStatus(s);
                setCameraError(e);
              }}
              onModelStatus={setModelStatus}
              onReadiness={setReadiness}
              onFrame={phase === "playing" ? game.handleFrame : undefined}
              skeletonColor={phase === "playing" ? "#C9A24B" : "#A8B99A"}
            />

            {!cameraRequested && (
              <div className="absolute inset-0 flex items-center justify-center bg-forest-dark">
                <p className="text-cream/50 text-sm">Camera preview will appear here</p>
              </div>
            )}

            {phase === "playing" && (
              <AccuracyHud
                accuracy={game.live.accuracy}
                holdProgress={game.live.holdProgress}
                feedback={game.live.feedback}
                visible={game.live.visible}
              />
            )}

            <AnimatePresence>{showFlash && <SuccessFlash key="flash" />}</AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
