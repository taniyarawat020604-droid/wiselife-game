"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useCamera } from "@/hooks/useCamera";
import { usePoseDetection } from "@/hooks/usePoseDetection";
import { drawSkeleton } from "@/lib/drawSkeleton";
import { checkReadiness, type Readiness } from "@/lib/bodyReadiness";
import type { Landmark } from "@/types/pose";
import type { CameraStatus } from "@/hooks/useCamera";

export interface CameraStageHandle {
  stop: () => void;
  start: () => void;
}

interface CameraStageProps {
  phase: "intro" | "setup" | "playing";
  shouldStream: boolean;
  onCameraStatus?: (status: CameraStatus, error: string | null) => void;
  onModelStatus?: (status: "idle" | "loading" | "ready" | "error") => void;
  onReadiness?: (r: Readiness) => void;
  onFrame?: (lm: Landmark[] | null) => void;
  skeletonColor?: string;
}

export const CameraStage = forwardRef<CameraStageHandle, CameraStageProps>(function CameraStage(
  { phase, shouldStream, onCameraStatus, onModelStatus, onReadiness, onFrame, skeletonColor = "#A8B99A" },
  ref
) {
  const { videoRef, status, error, start, stop } = useCamera();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastReadinessTick = useRef(0);

  useImperativeHandle(ref, () => ({ stop, start }), [stop, start]);

  useEffect(() => {
    onCameraStatus?.(status, error);
  }, [status, error, onCameraStatus]);

  useEffect(() => {
    if (shouldStream && status === "idle") start();
  }, [shouldStream, status, start]);

  useEffect(() => {
    if (!shouldStream) stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStream]);

  const resizeCanvas = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const rect = video.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.addEventListener("loadedmetadata", resizeCanvas);
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(video);
    resizeCanvas();
    return () => {
      video.removeEventListener("loadedmetadata", resizeCanvas);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const { modelStatus } = usePoseDetection({
    videoRef,
    active: status === "ready",
    onFrame: (lm) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          if (lm) drawSkeleton(ctx, lm, canvas.width, canvas.height, skeletonColor);
        }
      }

      if (phase === "setup") {
        const now = performance.now();
        if (now - lastReadinessTick.current > 120) {
          lastReadinessTick.current = now;
          onReadiness?.(checkReadiness(lm));
        }
      }
      onFrame?.(lm);
    },
  });

  useEffect(() => {
    onModelStatus?.(modelStatus);
  }, [modelStatus, onModelStatus]);

  return (
    <div className="relative h-full w-full min-w-0 overflow-hidden bg-forest-dark">
      <video
        ref={videoRef}
        playsInline
        muted
        className="h-full w-full object-cover [transform:scaleX(-1)]"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full [transform:scaleX(-1)]" />
    </div>
  );
});
