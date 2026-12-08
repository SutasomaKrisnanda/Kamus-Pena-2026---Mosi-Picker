import { useEffect, useRef } from 'react';
import { ShieldCheck, Sparkles, Timer } from 'lucide-react';
import type { CandidateId, RevealStage } from '../types';
import { cn } from '../utils/cn';
import { padNumber } from '../utils/format';

type WinnerOverlayProps = {
  winnerId: number;
  motionText: string;
  stage: RevealStage;
  ready: boolean;
  closing: boolean;
  roundNumber: number;
  turnOrder: readonly [CandidateId, CandidateId];
  onStartTurns: () => void;
};

function getMotionTextClass(text: string): string {
  if (text.length > 300) {
    return 'text-[clamp(0.95rem,1.65vw,1.7rem)]';
  }
  if (text.length > 220) {
    return 'text-[clamp(1.05rem,1.95vw,2rem)]';
  }
  if (text.length > 160) {
    return 'text-[clamp(1.15rem,2.15vw,2.2rem)]';
  }
  return 'text-[clamp(1.35rem,2.55vw,2.65rem)]';
}

export function WinnerOverlay({
  winnerId,
  motionText,
  stage,
  ready,
  closing,
  roundNumber,
  turnOrder,
  onStartTurns,
}: WinnerOverlayProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (ready) {
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [ready]);

  const flipped = stage === 'flip';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Kotak ${winnerId} terpilih. Membuka teks mosi.`}
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-2.5 transition-all duration-300 sm:p-5',
        closing && 'scale-[0.985] opacity-0',
      )}
    >
      <div className="absolute inset-0 bg-ink-deep/90 backdrop-blur-xl" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(249,180,73,0.13),transparent_34%),radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.38)_100%)]"
      />

      <div className="relative h-[min(88dvh,780px)] w-[min(94vw,1180px)] [perspective:2200px]">
        <div
          className="relative h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d]"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          <div
            aria-hidden={flipped}
            className={cn(
              'absolute inset-0 rounded-[1.6rem] [backface-visibility:hidden] sm:rounded-[2rem]',
              flipped && 'pointer-events-none',
            )}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[1.6rem] border-[3px] border-gold/75 bg-[radial-gradient(circle_at_50%_12%,#E8292B_0%,#AC1C1D_38%,#6F0E0F_72%,#380404_100%)] shadow-[0_30px_120px_-20px_rgba(0,0,0,0.85),0_0_60px_rgba(204,144,46,0.18)] sm:rounded-[2rem]">
              <div className="card-scales pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-gold-light/25 sm:inset-4 sm:rounded-[1.5rem]" />
              <span className="pointer-events-none absolute left-7 top-7 h-12 w-12 border-l-2 border-t-2 border-gold-light/65 sm:left-10 sm:top-10" />
              <span className="pointer-events-none absolute right-7 top-7 h-12 w-12 border-r-2 border-t-2 border-gold-light/65 sm:right-10 sm:top-10" />
              <span className="pointer-events-none absolute bottom-7 left-7 h-12 w-12 border-b-2 border-l-2 border-gold-light/65 sm:bottom-10 sm:left-10" />
              <span className="pointer-events-none absolute bottom-7 right-7 h-12 w-12 border-b-2 border-r-2 border-gold-light/65 sm:bottom-10 sm:right-10" />
            </div>

            <div className="relative z-10 flex h-full min-h-0 flex-col items-center justify-center overflow-visible px-6 py-6 text-center sm:py-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-ink-deep/20 px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.22em] text-gold-light/90 sm:text-[10px]">
                <Sparkles size={13} />
                Debat Calon Ketua Hermestha 2026
              </div>

              <p className="mt-4 font-display text-[clamp(0.9rem,1.8vw,1.45rem)] tracking-[0.5em] text-parchment-light/70 sm:mt-5">
                KOTAK TERPILIH
              </p>

              <div className="my-1.5 h-px w-[min(60%,420px)] bg-[linear-gradient(90deg,transparent,#F9B449,transparent)] sm:my-2" />

              <span className="animate-number-pop bg-[linear-gradient(180deg,#FFF8E7_0%,#F9B449_42%,#CC902E_100%)] bg-clip-text font-display text-[clamp(6.5rem,min(30vh,18vw),22rem)] leading-none text-transparent drop-shadow-[0_18px_36px_rgba(0,0,0,0.38)]">
                {padNumber(winnerId)}
              </span>

              <div className="my-1.5 h-px w-[min(60%,420px)] bg-[linear-gradient(90deg,transparent,#F9B449,transparent)] sm:my-2" />

              <p className="font-display text-[clamp(0.8rem,1.55vw,1.25rem)] tracking-[0.34em] text-gold-light/85">
                MOSI DEBAT · KAMUS PENA 2026
              </p>

              <p className="absolute bottom-5 font-brush text-lg text-gold-light/55 [@media(max-height:520px)]:hidden sm:bottom-7 sm:text-2xl">
                Journey of Dragon Warrior
              </p>
            </div>
          </div>

          <div
            aria-hidden={!flipped}
            className={cn(
              'absolute inset-0 rounded-[1.6rem] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-[2rem]',
              !flipped && 'pointer-events-none',
            )}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[1.6rem] border-[3px] border-gold/70 bg-[linear-gradient(155deg,#FAF3E6_0%,#FDE6C8_58%,#F2E0C0_100%)] shadow-[0_30px_120px_-20px_rgba(0,0,0,0.85)] sm:rounded-[2rem]">
              <div className="parchment-texture pointer-events-none absolute inset-0 opacity-55" />
              <div className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-crimson/20 sm:inset-4 sm:rounded-[1.5rem]" />
              <span className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-l-2 border-t-2 border-gold/65" />
              <span className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-r-2 border-t-2 border-gold/65" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-gold/65" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-gold/65" />
            </div>

            <div className="relative z-10 flex h-full min-h-0 flex-col overflow-visible px-5 py-5 sm:px-8 sm:py-7 xl:px-12 xl:py-9">
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gold/35 pb-3 sm:pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 items-center justify-center rounded-lg border border-gold/50 bg-[linear-gradient(145deg,#AC1C1D,#6F0E0F)] px-3 font-display text-lg tracking-[0.12em] text-parchment-light shadow-card sm:h-11 sm:px-4 sm:text-xl">
                    KOTAK {padNumber(winnerId)}
                  </span>
                  <div>
                    <p className="font-display text-lg leading-none tracking-[0.12em] text-crimson-dark sm:text-2xl">
                      MOSI DEBAT
                    </p>
                    <p className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.18em] text-ink-muted sm:text-[10px]">
                      Debat Calon Ketua Hermestha 2026 · Mosi ke-{padNumber(roundNumber)}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-jade/35 bg-jade-light px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.13em] text-jade-dark sm:text-[9px]">
                  <ShieldCheck size={12} />
                  Crypto RNG
                </span>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center py-3 sm:py-5">
                <p
                  className={cn(
                    'max-w-[96%] text-center font-semibold leading-[1.48] text-ink text-balance',
                    getMotionTextClass(motionText),
                  )}
                >
                  {motionText}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-gold/35 pt-3 sm:pt-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-crimson-dark sm:text-xs">
                    Moderator membacakan mosi terlebih dahulu
                  </p>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-muted/80 sm:text-[10px]">
                    Giliran 1: Calon {turnOrder[0]}
                    <span className="mx-1.5 text-gold-dark">→</span>
                    Giliran 2: Calon {turnOrder[1]}
                    <span className="mx-1.5 text-gold-dark">·</span>
                    Mosi dihapus setelah kedua giliran selesai.
                  </p>
                </div>

                <div className="ml-auto flex w-full items-center justify-end gap-2 sm:w-auto">
                  <kbd className="keycap hidden sm:inline-flex [@media(max-height:600px)]:hidden">Enter</kbd>
                  <button
                    ref={buttonRef}
                    type="button"
                    onClick={onStartTurns}
                    disabled={!ready || closing}
                    className={cn(
                      'inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border-2 px-5 font-display text-lg tracking-[0.1em] transition sm:w-auto sm:min-w-[285px] sm:px-7 sm:text-xl',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment-light',
                      ready && !closing
                        ? 'border-gold-light/80 bg-[linear-gradient(135deg,#C12729,#AC1C1D_48%,#6F0E0F)] text-parchment-light shadow-crimson-glow hover:-translate-y-0.5 hover:border-gold-light hover:shadow-gold-glow'
                        : 'cursor-wait border-gold/25 bg-crimson-dark/45 text-parchment-light/55',
                    )}
                  >
                    {ready ? `MULAI TIMER CALON ${turnOrder[0]}` : 'MEMBUKA MOSI...'}
                    <Timer size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
