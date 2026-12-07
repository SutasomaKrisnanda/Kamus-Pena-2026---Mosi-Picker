import { Dices, LoaderCircle, RotateCcw } from 'lucide-react';
import { cn } from '../utils/cn';

type StageControlsProps = {
  canStart: boolean;
  canReset: boolean;
  isBusy: boolean;
  onStart: () => void;
  onReset: () => void;
};

export function StageControls({
  canStart,
  canReset,
  isBusy,
  onStart,
  onReset,
}: StageControlsProps) {
  return (
    <div className="relative z-20 mt-2 shrink-0 sm:mt-3">
      <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
        <button
          type="button"
          onClick={onStart}
          disabled={!canStart}
          className={cn(
            'group relative inline-flex h-11 min-w-[250px] items-center justify-center gap-2.5 overflow-hidden rounded-xl border-2 px-6 font-display text-lg tracking-[0.13em] shadow-[0_14px_30px_-14px_rgba(56,4,4,0.85)] transition-all duration-300 sm:h-12 sm:min-w-[290px] sm:px-8 sm:text-xl',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment',
            canStart
              ? 'border-gold-light/80 bg-[linear-gradient(135deg,#C12729_0%,#AC1C1D_48%,#6F0E0F_100%)] text-parchment-light hover:-translate-y-0.5 hover:border-gold-light hover:shadow-gold-glow'
              : 'cursor-not-allowed border-gold/25 bg-crimson-dark/55 text-parchment-light/65',
          )}
        >
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_20%,rgba(255,243,210,0.18)_48%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {isBusy ? (
            <LoaderCircle size={19} className="relative animate-spin" />
          ) : (
            <Dices size={19} className="relative" />
          )}
          <span className="relative">{isBusy ? 'MENGUNDI...' : 'MULAI UNDIAN MOSI'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          title={canReset ? 'Reset progres undian' : 'Belum ada progres untuk direset'}
          className={cn(
            'inline-flex h-11 items-center justify-center gap-2 rounded-xl border bg-parchment-light/65 px-4 text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-sm backdrop-blur-sm transition sm:h-12 sm:px-5 sm:text-[11px]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment',
            canReset
              ? 'border-crimson/30 text-crimson-dark hover:-translate-y-0.5 hover:border-crimson/60 hover:bg-parchment-light'
              : 'cursor-not-allowed border-crimson/10 text-ink-muted/40',
          )}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <p className="mt-1.5 hidden items-center justify-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted/70 sm:flex">
        Tekan
        <kbd className="keycap">Space</kbd>
        untuk memulai
        <span className="text-gold-dark">·</span>
        Sistem berhenti otomatis pada mosi terpilih
      </p>
    </div>
  );
}
