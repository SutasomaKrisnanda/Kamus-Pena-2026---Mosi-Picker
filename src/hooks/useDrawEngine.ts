import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ALL_MOTION_IDS,
  MAX_MOTION_LENGTH,
  TOTAL_MOTIONS,
  createDefaultDrawData,
  createDefaultMotions,
} from '../data/defaultMotions';
import type { DrawData, Motion, Phase, RevealStage } from '../types';
import { soundEngine } from '../utils/audio';
import { secureRandomInt } from '../utils/rng';

const STORAGE_KEY = 'kamus-pena-2026:picker:v1';

/**
 * 20 evenly staged steps, ending with a 480ms dramatic hold.
 * Total spin time: 3.56 seconds.
 */
const STEP_DELAYS = [
  65, 65, 65, 65, 70, 80, 90, 90, 110, 110, 140, 140, 180, 220, 220, 270, 340, 340, 420, 480,
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeMotions(value: unknown): Motion[] {
  const fallback = createDefaultMotions();
  const source = Array.isArray(value) ? value.filter(isRecord) : [];

  return fallback.map((motion) => {
    const match = source.find((item) => item.id === motion.id);
    const rawText = typeof match?.text === 'string' ? match.text.trim() : '';
    return {
      id: motion.id,
      text: rawText ? rawText.slice(0, MAX_MOTION_LENGTH) : motion.text,
    };
  });
}

function normalizeHistory(value: unknown): number[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const validIds = new Set<number>(ALL_MOTION_IDS);
  const history: number[] = [];

  for (const entry of value) {
    if (
      typeof entry === 'number' &&
      Number.isInteger(entry) &&
      validIds.has(entry) &&
      !history.includes(entry)
    ) {
      history.push(entry);
    }
  }

  return history;
}

function loadDrawData(): DrawData {
  const fallback = createDefaultDrawData();

  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(stored);
    if (!isRecord(parsed)) {
      return fallback;
    }

    const history = normalizeHistory(parsed.history);
    return {
      motions: normalizeMotions(parsed.motions),
      history,
      remaining: ALL_MOTION_IDS.filter((id) => !history.includes(id)),
      muted: parsed.muted === true,
    };
  } catch {
    return fallback;
  }
}

export function useDrawEngine() {
  const [data, setData] = useState<DrawData>(loadDrawData);
  const [phase, setPhase] = useState<Phase>(() =>
    data.remaining.length === 0 ? 'complete' : 'idle',
  );
  const [revealStage, setRevealStage] = useState<RevealStage>('number');
  const [revealReady, setRevealReady] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const timersRef = useRef<number[]>([]);
  const busyRef = useRef(false);
  const closingRef = useRef(false);
  const runRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
      runRef.current += 1;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 1,
          motions: data.motions,
          remaining: data.remaining,
          history: data.history,
          muted: data.muted,
        }),
      );
    } catch {
      // Storage can be unavailable in private mode. The app must keep running.
    }
  }, [data]);

  useEffect(() => {
    soundEngine.setMuted(data.muted);
  }, [data.muted]);

  const schedule = useCallback((callback: () => void, delay: number, runId: number) => {
    const timer = window.setTimeout(() => {
      if (runRef.current === runId) {
        callback();
      }
    }, delay);
    timersRef.current.push(timer);
  }, []);

  const startDraw = useCallback(() => {
    if (busyRef.current || data.remaining.length === 0) {
      return;
    }

    busyRef.current = true;
    runRef.current += 1;
    const runId = runRef.current;
    clearTimers();

    void soundEngine.unlock();

    const remaining = data.remaining;
    const winner = remaining[secureRandomInt(remaining.length)];

    setWinnerId(winner);
    setRevealStage('number');
    setRevealReady(false);
    setIsClosing(false);
    setPhase('spinning');
    setAnnouncement('Pengundian mosi dimulai.');

    const beginWinner = () => {
      soundEngine.fanfare();
      setActiveId(winner);
      setPhase('winnerFlash');
      setAnnouncement(`Kotak ${winner} terpilih.`);

      schedule(
        () => {
          setPhase('reveal');
          setRevealStage('number');

          schedule(
            () => {
              setRevealStage('flip');
              soundEngine.whoosh();

              schedule(() => setRevealReady(true), 900, runId);
            },
            1100,
            runId,
          );
        },
        750,
        runId,
      );
    };

    if (remaining.length === 1) {
      setActiveId(winner);
      soundEngine.tick(0.7);
      schedule(beginWinner, 650, runId);
      return;
    }

    const winnerPosition = remaining.indexOf(winner);
    const startPosition =
      ((winnerPosition - (STEP_DELAYS.length - 1)) % remaining.length + remaining.length) %
      remaining.length;

    setActiveId(remaining[startPosition]);
    soundEngine.tick(0);

    let currentStep = 0;

    const advance = () => {
      if (currentStep < STEP_DELAYS.length - 1) {
        const wait = STEP_DELAYS[currentStep];
        currentStep += 1;

        schedule(
          () => {
            setActiveId(remaining[(startPosition + currentStep) % remaining.length]);
            soundEngine.tick(currentStep / (STEP_DELAYS.length - 1));
            advance();
          },
          wait,
          runId,
        );
        return;
      }

      schedule(beginWinner, STEP_DELAYS[STEP_DELAYS.length - 1], runId);
    };

    advance();
  }, [clearTimers, data.remaining, schedule]);

  const finishRound = useCallback(() => {
    if (phase !== 'reveal' || winnerId === null || closingRef.current) {
      return;
    }

    closingRef.current = true;
    setIsClosing(true);
    soundEngine.click();

    const selected = winnerId;
    const nextRemaining = data.remaining.filter((id) => id !== selected);
    const runId = runRef.current;

    const timer = window.setTimeout(() => {
      if (runRef.current !== runId) {
        return;
      }

      setData((previous) => ({
        ...previous,
        remaining: previous.remaining.filter((id) => id !== selected),
        history: [...previous.history, selected],
      }));

      setPhase(nextRemaining.length === 0 ? 'complete' : 'idle');
      setActiveId(null);
      setWinnerId(null);
      setRevealReady(false);
      setRevealStage('number');
      setIsClosing(false);
      closingRef.current = false;
      busyRef.current = false;
      setAnnouncement(
        nextRemaining.length === 0
          ? 'Seluruh mosi debat telah terpilih.'
          : `Undian kotak ${selected} selesai. Ronde berikutnya siap.`,
      );
    }, 280);

    timersRef.current.push(timer);
  }, [data.remaining, phase, winnerId]);

  const resetDraw = useCallback(() => {
    runRef.current += 1;
    clearTimers();
    busyRef.current = false;
    closingRef.current = false;
    soundEngine.click();

    setData((previous) => ({
      ...previous,
      remaining: [...ALL_MOTION_IDS],
      history: [],
    }));
    setPhase('idle');
    setRevealStage('number');
    setRevealReady(false);
    setIsClosing(false);
    setActiveId(null);
    setWinnerId(null);
    setAnnouncement('Undian direset. Enam kotak mosi kembali tersedia.');
  }, [clearTimers]);

  const saveMotions = useCallback((nextMotions: Motion[]) => {
    const textById = new Map(nextMotions.map((motion) => [motion.id, motion.text]));

    setData((previous) => ({
      ...previous,
      motions: previous.motions.map((motion) => {
        const nextText = textById.get(motion.id);
        if (typeof nextText !== 'string' || !nextText.trim()) {
          return motion;
        }
        return { ...motion, text: nextText.trim().slice(0, MAX_MOTION_LENGTH) };
      }),
    }));
    setAnnouncement('Teks mosi berhasil diperbarui.');
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = !data.muted;
    soundEngine.setMuted(nextMuted);
    setData((previous) => ({ ...previous, muted: nextMuted }));

    if (!nextMuted) {
      void soundEngine.unlock().then(() => soundEngine.click());
    }
  }, [data.muted]);

  const isBusy = phase === 'spinning' || phase === 'winnerFlash' || phase === 'reveal';
  const selectedMotion = data.motions.find((motion) => motion.id === winnerId);
  const roundNumber = Math.min(data.history.length + 1, TOTAL_MOTIONS);

  return {
    motions: data.motions,
    remaining: data.remaining,
    history: data.history,
    muted: data.muted,
    phase,
    revealStage,
    revealReady,
    isClosing,
    activeId,
    winnerId,
    selectedMotion,
    roundNumber,
    isBusy,
    canStart: phase === 'idle' && data.remaining.length > 0,
    canEdit: !isBusy,
    canReset: data.history.length > 0 && !isBusy,
    announcement,
    startDraw,
    finishRound,
    resetDraw,
    saveMotions,
    toggleMute,
  };
}
