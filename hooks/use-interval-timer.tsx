import { Duration } from "dayjs/plugin/duration";
import { useEffect, useRef, useCallback, useState } from "react";

interface UseIntervalTimerProps {
  intervalMs: number;
  onTick: () => void;
  isActive: boolean;
}

const useIntervalTimer = ({
  intervalMs = 1000,
  onTick,
  isActive,
}: UseIntervalTimerProps) => {
  const rafId = useRef<number | null>(null);
  const lastTimestamp = useRef<number | null>(null);

  const tick = useCallback(
    (timestamp: number) => {
      if (!lastTimestamp.current) lastTimestamp.current = timestamp;

      const elapsed = timestamp - lastTimestamp.current;

      if (elapsed >= intervalMs) {
        lastTimestamp.current = timestamp; 
        onTick();
      }

      if (isActive) {
        rafId.current = requestAnimationFrame(tick);
      }
    },
    [intervalMs, onTick, isActive]
  );

  useEffect(() => {
    if (isActive) {
      rafId.current = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [isActive, tick]);
};

export default useIntervalTimer;
