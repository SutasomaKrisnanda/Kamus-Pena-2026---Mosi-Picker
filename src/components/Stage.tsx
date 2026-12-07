import type { CSSProperties } from 'react';
import { ChevronRight } from 'lucide-react';
import type { Phase } from '../types';
import { cn } from '../utils/cn';
import { padNumber } from '../utils/format';
import { MotionCard } from './MotionCard';
import { StageControls } from './StageControls';

type StageProps = {
  remaining: number[];
  history: number[];
  activeId: number | null;
  phase: Phase;
  canStart: boolean;
  canReset: boolean;
  isBusy: boolean;
  onStart: () => void;
  onReset: () => void;
};

type GridLayout = {
  columns: string;
  rows: number;
  maxWidth: string;
  itemStyle?: (index: number) => CSSProperties;
};

function getGridLayout(count: number): GridLayout {
  if (count === 5) {
    return {
      columns: 'repeat(6, minmax(0, 1fr))',
      rows: 2,
      maxWidth: '1320px',
      itemStyle: (index) => {
        if (index < 3) {
          return { gridColumn: 'span 2' };
        }
        if (index === 3) {
          return { gridColumn: '2 / span 2' };
        }
        return { gridColumn: '4 / span 2' };
      },
    };
  }

  if (count === 4) {
    return { columns: 'repeat(2, minmax(0, 1fr))', rows: 2, maxWidth: '1000px' };
  }

  if (count === 3) {
    return { columns: 'repeat(3, minmax(0, 1fr))', rows: 1, maxWidth: '1280px' };
  }

  if (count === 2) {
    return { columns: 'repeat(2, minmax(0, 1fr))', rows: 1, maxWidth: '980px' };
  }

  if (count === 1) {
    return { columns: 'minmax(0, 1fr)', rows: 1, maxWidth: '460px' };
  }

  return { columns: 'repeat(3, minmax(0, 1fr))', rows: 2, maxWidth: '1320px' };
}

export function Stage({
  remaining,
  history,
  activeId,
  phase,
  canStart,
  canReset,
  isBusy,
  onStart,
  onReset,
}: StageProps) {
  const layout = getGridLayout(remaining.length);
  const spotlightActive = phase === 'spinning' || phase === 'winnerFlash';

  return (
    <section className="relative flex h-full min-h-0 flex-col">
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-4 px-1 pb-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-jade" />
          </span>
          <span className="truncate text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink-muted xl:text-[10px]">
            Kotak Mosi Tersisa
          </span>
          <span className="inline-flex min-w-6 items-center justify-center rounded-md border border-jade/25 bg-jade-light px-1.5 py-0.5 font-display text-sm leading-none text-jade-dark">
            {remaining.length}
          </span>
        </div>

        {history.length > 0 ? (
          <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
            <span className="hidden text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink-muted/70 sm:inline">
              Urutan
            </span>
            <div className="flex items-center gap-0.5">
              {history.map((id, index) => (
                <span key={`${id}-${index}`} className="flex items-center gap-0.5">
                  {index > 0 && <ChevronRight size={10} className="text-gold-dark/60" />}
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-crimson/20 bg-parchment-light/75 px-1 font-display text-[11px] leading-none text-crimson-dark">
                    {padNumber(id)}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="hidden items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-ink-muted/65 sm:flex">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            Undian otomatis · tanpa tombol stop
          </div>
        )}
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-0 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(18,13,6,0.16)_0%,rgba(18,13,6,0.5)_72%,rgba(18,13,6,0.7)_100%)] transition-opacity duration-700',
            isBusy ? 'opacity-100' : 'opacity-0',
          )}
        />

        <div
          className="relative z-10 grid h-full w-full gap-2.5 sm:gap-3.5 xl:gap-5"
          style={{
            gridTemplateColumns: layout.columns,
            gridTemplateRows: `repeat(${layout.rows}, minmax(0, 1fr))`,
            maxWidth: layout.maxWidth,
          }}
        >
          {remaining.map((id, index) => (
            <div key={id} className="min-h-0" style={layout.itemStyle?.(index)}>
              <MotionCard
                number={id}
                active={activeId === id}
                dimmed={spotlightActive && activeId !== id}
                winnerFlash={phase === 'winnerFlash' && activeId === id}
                solo={remaining.length === 1}
              />
            </div>
          ))}
        </div>
      </div>

      <StageControls
        canStart={canStart}
        canReset={canReset}
        isBusy={isBusy}
        onStart={onStart}
        onReset={onReset}
      />
    </section>
  );
}
