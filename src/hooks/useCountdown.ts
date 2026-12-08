import { useCallback, useEffect, useRef, useState } from 'react';

export type CountdownState = {
  secondsLeft: number;
  running: boolean;
  started: boolean;
  expired: boolean;
  start: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
};

/**
 * Deadline-based countdown so the remaining time stays accurate even when the
 * browser throttles timers in a background tab.
 */
export function useCountdown(durationSeconds: number, onExpire?: () => void): CountdownState {
  const durationMs = durationSeconds * 1000;
  const [remainingMs, setRemainingMs] = useState(durationMs);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);

  const remainingRef = useRef(durationMs);
  const deadlineRef = useRef<number | null>(null);
  const firedRef = useRef(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const applyRemaining = useCallback((value: number) => {
    const next = Math.max(0, value);
    remainingRef.current = next;
    setRemainingMs(next);
  }, []);

  useEffect(() => {
    if (!running) {
      return;
    }

    const interval = window.setInterval(() => {
      const deadline = deadlineRef.current;
      if (deadline === null) {
        return;
      }

      const left = Math.max(0, deadline - Date.now());
      applyRemaining(left);

      if (left <= 0) {
        setRunning(false);
        if (!firedRef.current) {
          firedRef.current = true;
          onExpireRef.current?.();
        }
      }
    }, 200);

    return () => window.clearInterval(interval);
  }, [applyRemaining, running]);

  const start = useCallback(() => {
    const base = remainingRef.current > 0 ? remainingRef.current : durationMs;
    deadlineRef.current = Date.now() + base;
    firedRef.current = false;
    applyRemaining(base);
    setStarted(true);
    setRunning(true);
  }, [applyRemaining, durationMs]);

  const pause = useCallback(() => {
    if (deadlineRef.current !== null) {
      applyRemaining(deadlineRef.current - Date.now());
    }
    setRunning(false);
  }, [applyRemaining]);

  const toggle = useCallback(() => {
    if (running) {
      pause();
      return;
    }
    start();
  }, [pause, running, start]);

  const reset = useCallback(() => {
    deadlineRef.current = null;
    firedRef.current = false;
    applyRemaining(durationMs);
    setStarted(false);
    setRunning(false);
  }, [applyRemaining, durationMs]);

  return {
    secondsLeft: Math.ceil(remainingMs / 1000),
    running,
    started,
    expired: started && remainingMs <= 0,
    start,
    pause,
    toggle,
    reset,
  };
}
