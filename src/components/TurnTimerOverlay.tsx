import type { ReactNode } from 'react';
import { useCallback, useEffect, useState } from 'react';
import {
  BookOpenText,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { CANDIDATE_LABELS } from '../data/segment3';
import { EVENT_LOGOS } from '../data/eventLogos';
import { useCountdown } from '../hooks/useCountdown';
import type { CandidateId } from '../types';
import { soundEngine } from '../utils/audio';
import { cn } from '../utils/cn';
import { formatClock, padNumber } from '../utils/format';
import { BrandImage } from './BrandLogo';

type TurnTimerOverlayProps = {
  roundNumber: number;
  motionId: number;
  motionText: string;
  candidate: CandidateId;
  turnPosition: 1 | 2;
  durationSeconds: number;
  closing: boolean;
  onNext: () => void;
  onPrev: () => void;
  onBack: () => void;
};

type TimerButtonProps = {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
};

function TimerButton({ icon, label, onClick, active, disabled = false }: TimerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active === undefined ? undefined : active}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition sm:h-9 sm:w-9',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0A09]',
        active
          ? 'border-[#FF6B5E]/60 bg-[#E51D23]/25 text-white'
          : 'border-white/15 bg-white/[0.06] text-white/60 hover:border-white/35 hover:bg-white/10 hover:text-white',
        disabled && 'cursor-not-allowed opacity-40',
      )}
    >
      {icon}
    </button>
  );
}

export function TurnTimerOverlay({
  roundNumber,
  motionId,
  motionText,
  candidate,
  turnPosition,
  durationSeconds,
  closing,
  onNext,
  onPrev,
  onBack,
}: TurnTimerOverlayProps) {
  const [motionOpen, setMotionOpen] = useState(false);

  const handleExpire = useCallback(() => {
    void soundEngine.unlock().then(() => soundEngine.bell());
  }, []);

  const { secondsLeft, running, started, expired, toggle, reset } = useCountdown(
    durationSeconds,
    handleExpire,
  );

  const isLastTurn = turnPosition === 2;
  const statusLabel = expired ? 'WAKTU HABIS' : running ? 'BERJALAN' : started ? 'DIJEDA' : 'SIAP';
  const progress =
    durationSeconds > 0 ? Math.min(100, Math.max(0, (secondsLeft / durationSeconds) * 100)) : 0;

  const handleToggle = useCallback(() => {
    void soundEngine.unlock();
    toggle();
  }, [toggle]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || closing) {
        return;
      }

      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

      if (isTyping) {
        return;
      }

      if (event.code === 'Space' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        handleToggle();
        return;
      }

      if (event.key.toLowerCase() === 'r' || event.code === 'KeyR') {
        event.preventDefault();
        reset();
        return;
      }

      if (event.key.toLowerCase() === 'm' || event.code === 'KeyM') {
        event.preventDefault();
        setMotionOpen((previous) => !previous);
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'Enter' || event.code === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }

      if (event.key === 'ArrowLeft' || event.code === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        if (motionOpen) {
          setMotionOpen(false);
          return;
        }
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closing, handleToggle, motionOpen, onBack, onNext, onPrev, reset]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Timer giliran ${turnPosition} untuk ${CANDIDATE_LABELS[candidate]}`}
      data-timer-overlay="true"
      className={cn(
        'fixed inset-0 z-[60] flex animate-overlay-in flex-col overflow-hidden bg-[#0D0A09] text-white transition-opacity duration-300',
        closing && 'pointer-events-none opacity-0',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(229,29,35,0.12),transparent_46%),radial-gradient(ellipse_at_center,transparent_32%,rgba(0,0,0,0.68)_100%)]"
      />

      <div className="relative z-20 flex w-full shrink-0 items-center justify-between px-3 pt-2.5 sm:px-5 sm:pt-3.5 lg:contents">
        <div className="flex items-center gap-1.5 lg:absolute lg:left-[clamp(0.75rem,1.8vw,1.5rem)] lg:top-[clamp(0.75rem,1.8vw,1.5rem)] lg:z-20">
          <TimerButton
            icon={<ChevronLeft size={17} />}
            label="Fase sebelumnya (←)"
            onClick={onPrev}
            disabled={closing}
          />
          <TimerButton
            icon={isLastTurn ? <CheckCheck size={17} /> : <ChevronRight size={17} />}
            label={isLastTurn ? 'Selesaikan ronde (Enter/→)' : 'Giliran berikutnya (Enter/→)'}
            onClick={onNext}
            disabled={closing}
          />
        </div>

        <div className="flex items-center gap-1.5 lg:absolute lg:right-[clamp(0.75rem,1.8vw,1.5rem)] lg:top-[clamp(0.75rem,1.8vw,1.5rem)] lg:z-20">
          <TimerButton
            icon={running ? <Pause size={17} /> : <Play size={17} />}
            label={running ? 'Jeda timer (Space)' : 'Mulai timer (Space)'}
            onClick={handleToggle}
            active={running}
            disabled={closing}
          />
          <TimerButton
            icon={<RotateCcw size={17} />}
            label="Reset timer (R)"
            onClick={reset}
            disabled={closing}
          />
          <TimerButton
            icon={<BookOpenText size={17} />}
            label="Tampilkan teks mosi (M)"
            onClick={() => setMotionOpen((previous) => !previous)}
            active={motionOpen}
            disabled={closing}
          />
          <TimerButton
            icon={<X size={17} />}
            label="Kembali ke teks mosi (Esc)"
            onClick={onBack}
            disabled={closing}
          />
        </div>
      </div>

      <header className="relative z-10 flex shrink-0 flex-col items-center px-2 pt-2 sm:px-6 lg:px-10 lg:pt-[clamp(1rem,2.5vh,2rem)]">
        <div className="flex max-w-full items-center gap-[clamp(0.35rem,0.65vw,0.65rem)] rounded-full bg-white px-[clamp(0.65rem,1.4vw,1.5rem)] py-[clamp(0.25rem,0.75vh,0.55rem)] shadow-[0_12px_36px_rgba(0,0,0,0.55)] [--logo-h:clamp(1.45rem,min(5.5vh,9.5vw),3rem)] lg:[--logo-h:clamp(2.5rem,min(6.8vh,4.1vw),4.1rem)]">
          {EVENT_LOGOS.map((logo) => (
            <BrandImage
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              fallbackLabel={logo.label}
              heightMultiplier={logo.heightMultiplier}
              className="h-[var(--logo-h)] w-auto shrink-0 object-contain"
            />
          ))}
        </div>

        <p className="mt-[clamp(0.35rem,0.8vh,0.6rem)] text-center text-[clamp(0.5rem,0.75vw,0.7rem)] font-extrabold uppercase tracking-[0.28em] text-white/40 [@media(max-height:520px)]:hidden">
          Debat Calon Ketua Hermestha · Kamus Pena 2026
        </p>

        <div className="mt-[clamp(0.4rem,1vh,0.8rem)] flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-display text-[clamp(0.7rem,1.1vw,0.95rem)] tracking-[0.16em] text-white/80">
            MOSI KE-{padNumber(roundNumber)}
          </span>
          <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-display text-[clamp(0.7rem,1.1vw,0.95rem)] tracking-[0.16em] text-white/80">
            KOTAK {padNumber(motionId)}
          </span>
          <span className="rounded-full border border-[#FF6B5E]/45 bg-[#E51D23]/20 px-3 py-1 font-display text-[clamp(0.7rem,1.1vw,0.95rem)] tracking-[0.13em] text-[#FFD9D4]">
            GILIRAN {turnPosition} DARI 2 · {CANDIDATE_LABELS[candidate]}
          </span>
        </div>
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-1 sm:py-2">
        <p className="text-[clamp(0.55rem,0.9vw,0.78rem)] font-extrabold uppercase tracking-[0.42em] text-white/40">
          Sisa Waktu
        </p>

        <span
          role="timer"
          aria-label={`Sisa waktu ${formatClock(secondsLeft)}`}
          className={cn(
            'mt-[clamp(0.25rem,0.8vh,0.7rem)] block bg-[linear-gradient(180deg,#FF5A4E_0%,#E51D23_42%,#8C0D10_100%)] bg-clip-text px-2 py-1 font-display text-[clamp(4.25rem,min(30vh,22vw),20rem)] leading-[1.3] tracking-[0.02em] text-transparent tabular-nums drop-shadow-[0_18px_50px_rgba(229,29,35,0.32)]',
            expired && 'drop-shadow-[0_0_48px_rgba(255,90,78,0.62)]',
          )}
        >
          {formatClock(secondsLeft)}
        </span>

        <div className="mt-[clamp(0.2rem,0.8vh,0.6rem)] flex flex-wrap items-center justify-center gap-2.5">
          <span
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[clamp(0.55rem,0.85vw,0.75rem)] font-extrabold uppercase tracking-[0.2em]',
              expired
                ? 'animate-pulse border-[#FF6B5E]/70 bg-[#E51D23]/25 text-[#FFD9D4]'
                : running
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-white/15 bg-white/[0.06] text-white/60',
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                expired
                  ? 'bg-[#FF6B5E]'
                  : running
                    ? 'animate-pulse bg-[#FF4A3D]'
                    : 'bg-white/40',
              )}
            />
            {statusLabel}
          </span>
          <span className="text-[clamp(0.6rem,0.9vw,0.8rem)] font-semibold uppercase tracking-[0.18em] text-white/45">
            {CANDIDATE_LABELS[candidate]}
          </span>
        </div>

        <div className="mt-[clamp(0.6rem,1.4vh,1rem)] h-1.5 w-[min(64vw,680px)] overflow-hidden rounded-full bg-white/10">
          <div
            className={cn(
              'h-full rounded-full bg-[linear-gradient(90deg,#FF5A4E,#E51D23)] transition-[width] duration-200',
              expired && 'bg-[#FF6B5E]',
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      </main>

      <footer className="relative z-10 flex shrink-0 flex-col items-center gap-1 px-4 pb-[clamp(0.8rem,2vh,1.6rem)] pt-1 text-center">
        <p className="text-[clamp(0.72rem,1.05vw,1rem)] font-bold text-white">
          Waktu dihitung saat calon mulai berbicara
        </p>
        <p className="flex flex-wrap items-center justify-center gap-1.5 text-[clamp(0.68rem,1vw,0.92rem)] font-bold text-white">
          Tekan
          <kbd className="inline-flex h-6 min-w-8 items-center justify-center rounded-md bg-white px-2 font-sans text-[clamp(0.55rem,0.75vw,0.7rem)] font-extrabold uppercase tracking-[0.08em] text-[#0D0A09] shadow-[0_2px_0_rgba(0,0,0,0.35)]">
            space
          </kbd>
          untuk start/pause timer
        </p>
        <p className="mt-0.5 text-[clamp(0.5rem,0.72vw,0.66rem)] font-semibold uppercase tracking-[0.16em] text-white/40 [@media(max-height:520px)]:hidden">
          <span className="text-white/60">R</span> reset
          <span className="mx-1.5 text-white/20">·</span>
          <span className="text-white/60">Enter/→</span>{' '}
          {isLastTurn ? 'selesai ronde' : 'giliran berikutnya'}
          <span className="mx-1.5 text-white/20">·</span>
          <span className="text-white/60">←</span> kembali
          <span className="mx-1.5 text-white/20">·</span>
          <span className="text-white/60">M</span> teks mosi
          <span className="mx-1.5 text-white/20">·</span>
          <span className="text-white/60">Esc</span> ke mosi
        </p>
      </footer>

      {motionOpen && (
        <div className="absolute inset-x-0 bottom-0 z-30 px-3 pb-3 sm:px-6 sm:pb-5">
          <div className="mx-auto w-full max-w-5xl animate-fade-up overflow-hidden rounded-2xl border-2 border-gold/70 bg-[linear-gradient(155deg,#FAF3E6_0%,#FDE6C8_58%,#F2E0C0_100%)] shadow-[0_-24px_70px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between gap-3 border-b border-gold/40 bg-white/40 px-3 py-2 sm:px-5 sm:py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 items-center justify-center rounded-md border border-gold/50 bg-[linear-gradient(145deg,#AC1C1D,#6F0E0F)] px-2.5 font-display text-sm tracking-[0.12em] text-parchment-light">
                  KOTAK {padNumber(motionId)}
                </span>
                <div>
                  <p className="font-display text-base leading-none tracking-[0.12em] text-crimson-dark sm:text-lg">
                    TEKS MOSI
                  </p>
                  <p className="mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted sm:text-[9px]">
                    Mosi ke-{padNumber(roundNumber)} · Kamus Pena 2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMotionOpen(false)}
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-crimson/25 bg-parchment-light/80 px-2.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-crimson-dark transition hover:border-crimson/50 hover:bg-parchment-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={14} />
                <span className="hidden sm:inline">Tutup</span>
              </button>
            </div>

            <div className="custom-scrollbar max-h-[min(42vh,380px)] overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
              <p className="text-[clamp(0.85rem,1.15vw,1.1rem)] font-semibold leading-relaxed text-ink">
                {motionText}
              </p>
            </div>
          </div>
        </div>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {expired
          ? 'Waktu habis.'
          : running
            ? 'Timer berjalan.'
            : started
              ? 'Timer dijeda.'
              : 'Timer siap.'}
      </span>
    </div>
  );
}
