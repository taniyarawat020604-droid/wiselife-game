import { useCallback, useEffect, useRef, useState } from "react";

export function useGameTimer(durationS: number, onExpire: () => void) {
  const [remainingMs, setRemainingMs] = useState(durationS * 1000);
  const [running, setRunning] = useState(false);
  const endTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  const tick = useCallback(function loop() {
    if (endTimeRef.current === null) return;
    const left = Math.max(0, endTimeRef.current - Date.now());
    setRemainingMs(left);
    if (left <= 0) {
      setRunning(false);
      onExpireRef.current();
      return;
    }
    rafRef.current = requestAnimationFrame(loop);
  }, []);

  const start = useCallback(() => {
    endTimeRef.current = Date.now() + durationS * 1000;
    setRemainingMs(durationS * 1000);
    setRunning(true);
  }, [durationS]);

  const stop = useCallback(() => {
    setRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (!running) return;
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [running, tick]);

  return { remainingMs, running, start, stop, secondsLeft: Math.ceil(remainingMs / 1000) };
}
