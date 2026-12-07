import { Sparkles } from 'lucide-react';
import { cn } from '../utils/cn';
import { padNumber } from '../utils/format';
import { SpotlightBeam } from './SpotlightBeam';

type MotionCardProps = {
  number: number;
  active: boolean;
  dimmed: boolean;
  winnerFlash: boolean;
  solo: boolean;
};

export function MotionCard({ number, active, dimmed, winnerFlash, solo }: MotionCardProps) {
  return (
    <div
      className={cn(
        'relative h-full min-h-0 transition-[transform,opacity,filter] duration-300 ease-out',
        dimmed && 'scale-[0.965] opacity-40 saturate-[0.65]',
        active && 'z-20 scale-[1.035]',
      )}
    >
      {active && <SpotlightBeam />}

      <article
        aria-label={`Kotak ${number} mosi`}
        className={cn(
          'card-scales group relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 bg-[linear-gradient(145deg,#C52729_0%,#AC1C1D_42%,#7B1012_72%,#4A0607_100%)] shadow-card transition-[border-color,box-shadow] duration-300',
          active
            ? 'border-gold-light/95 shadow-gold-glow'
            : 'border-gold/50 hover:border-gold-light/70',
          winnerFlash && 'animate-gold-pulse border-gold-light',
        )}
      >
        <div className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-gold-light/25" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_112%,rgba(249,180,73,0.22),transparent_58%)]" />

        <span className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 border-l border-t border-gold-light/55" />
        <span className="pointer-events-none absolute right-4 top-3.5 h-5 w-5 border-r border-t border-gold-light/55" />
        <span className="pointer-events-none absolute bottom-3.5 left-4 h-5 w-5 border-b border-l border-gold-light/55" />
        <span className="pointer-events-none absolute bottom-3.5 right-4 h-5 w-5 border-b border-r border-gold-light/55" />

        <span className="relative z-10 font-display text-[clamp(0.68rem,1.35vh,1rem)] tracking-[0.55em] text-gold-light/85">
          MOSI
        </span>

        <span
          className={cn(
            'relative z-10 my-1 font-display leading-[0.8] text-parchment-light text-glow-gold xl:my-2',
            solo
              ? 'text-[clamp(6rem,24vh,15rem)]'
              : 'text-[clamp(3.2rem,11.5vh,8.75rem)]',
          )}
        >
          {number}
        </span>

        <span className="relative z-10 inline-flex items-center gap-1.5 font-display text-[clamp(0.65rem,1.3vh,0.9rem)] tracking-[0.32em] text-gold-light/70">
          <Sparkles size={11} className="opacity-70" />
          KOTAK {padNumber(number)}
        </span>

        <div className="pointer-events-none absolute inset-x-[18%] bottom-0 h-px bg-gradient-to-r from-transparent via-gold-light/55 to-transparent" />
      </article>

      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 z-0 rounded-[2.2rem] bg-gold-light/15 blur-2xl"
        />
      )}
    </div>
  );
}
