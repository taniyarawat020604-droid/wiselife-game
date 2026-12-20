import { useCallback, useEffect, useRef, useState } from "react";
import type { PoseLandmarker } from "@mediapipe/tasks-vision";
import { loadPoseLandmarker } from "@/lib/mediapipe";
import type { Landmark } from "@/types/pose";

export type ModelStatus = "idle" | "loading" | "ready" | "error";

interface UsePoseDetectionOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  active: boolean;
  onFrame: (landmarks: Landmark[] | null) => void;
}

export function usePoseDetection({ videoRef, active, onFrame }: UsePoseDetectionOptions) {
  const [modelStatus, setModelStatus] = useState<ModelStatus>("loading");
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef(-1);
  const onFrameRef = useRef(onFrame);
  useEffect(() => {
    onFrameRef.current = onFrame;
  });

  useEffect(() => {
    let cancelled = false;
    loadPoseLandmarker()
      .then((landmarker) => {
        if (cancelled) return;
        landmarkerRef.current = landmarker;
        setModelStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setModelStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tick = useCallback(
    function loop() {
      const video = videoRef.current;
      const landmarker = landmarkerRef.current;
      if (video && landmarker && video.readyState >= 2 && video.currentTime !== lastVideoTimeRef.current) {
        lastVideoTimeRef.current = video.currentTime;
        const result = landmarker.detectForVideo(video, performance.now());
        const lm = result.landmarks?.[0] ?? null;
        onFrameRef.current(lm as Landmark[] | null);
      }
      rafRef.current = requestAnimationFrame(loop);
    },
    [videoRef]
  );

  useEffect(() => {
    if (!active || modelStatus !== "ready") return;
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [active, modelStatus, tick]);

  return { modelStatus };
}
