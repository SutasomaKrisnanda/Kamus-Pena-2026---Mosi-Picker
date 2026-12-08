import { ShieldCheck } from 'lucide-react';
import type { Phase } from '../types';

type FooterBarProps = {
  phase: Phase;
};

export function FooterBar({ phase }: FooterBarProps) {
  const isDrawing = phase === 'spinning' || phase === 'winnerFlash';
  const showStartHint = phase !== 'reveal' && phase !== 'complete';
  const showFinishHint = phase === 'reveal';

  return (
    <footer className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-t border-crimson-dark/15 bg-parchment-light/65 px-3 py-1.5 backdrop-blur-sm sm:px-5 xl:px-8">
      <p className="min-w-0 truncate text-[8px] font-semibold uppercase tracking-[0.11em] text-ink-muted sm:text-[9px] xl:text-[10px]">
        BSO Ilmiah FK Undiksha (Hermestha)
        <span className="mx-1.5 text-gold-dark">·</span>
        Kamus Pena 2026
        <span className="mx-1.5 text-gold-dark">·</span>
        Pengundian Acak Otomatis (Crypto RNG)
      </p>

      <div className="hidden shrink-0 items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-muted/80 md:flex">
        <span className="inline-flex items-center gap-1 text-jade-dark">
          <ShieldCheck size={12} />
          Crypto RNG
        </span>

        {showStartHint && (
          <>
            <span className="h-3 w-px bg-gold/30" />
            {isDrawing ? (
              <span className="inline-flex items-center gap-1.5 text-crimson-dark">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-crimson" />
                </span>
                Mengundi
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <kbd className="keycap">Space</kbd>
                Mulai
              </span>
            )}
          </>
        )}

        {showFinishHint && (
          <>
            <span className="h-3 w-px bg-gold/30" />
            <span className="inline-flex items-center gap-1.5">
              <kbd className="keycap">Enter</kbd>
              Mulai Timer
            </span>
          </>
        )}
      </div>
    </footer>
  );
}
