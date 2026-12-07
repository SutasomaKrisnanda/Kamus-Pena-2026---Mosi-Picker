import type { ReactNode } from 'react';
import {
  Maximize2,
  Minimize2,
  PencilLine,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cn } from '../utils/cn';
import { padNumber } from '../utils/format';
import { BrandImage, EventBadge } from './BrandLogo';

const HEADER_LOGOS = [
  {
    src: '/assets/logo-undiksha.png',
    alt: 'Universitas Pendidikan Ganesha',
    label: 'UNDIKSHA',
  },
  {
    src: '/assets/logo-hermestha.png',
    alt: 'BSO Ilmiah FK Undiksha Hermestha',
    label: 'HERMESTHA',
  },
  {
    src: '/assets/logo-diktisaintek.png',
    alt: 'Diktisaintek Berdampak',
    label: 'DIKTISAINTEK',
  },
  {
    src: '/assets/logo-kamus-pena-umum.png',
    alt: 'Kamus Pena',
    label: 'KAMUS PENA',
  },
] as const;

type ToolButtonProps = {
  icon: ReactNode;
  label: string;
  title: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  showLabel?: boolean;
};

function ToolButton({
  icon,
  label,
  title,
  onClick,
  disabled = false,
  active = false,
  showLabel = true,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={cn(
        'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-[9px] font-extrabold uppercase tracking-[0.12em] transition duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment-light',
        active
          ? 'border-jade/35 bg-jade-light/80 text-jade-dark shadow-sm'
          : 'border-crimson/15 bg-white/55 text-ink-muted hover:border-gold/45 hover:bg-parchment-light hover:text-crimson-dark',
        disabled && 'cursor-not-allowed opacity-45 hover:border-crimson/15 hover:bg-white/55',
      )}
    >
      {icon}
      {showLabel && <span className="hidden xl:inline">{label}</span>}
    </button>
  );
}

type AppHeaderProps = {
  muted: boolean;
  onToggleMute: () => void;
  onEdit: () => void;
  editDisabled: boolean;
  roundNumber: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
};

export function AppHeader({
  muted,
  onToggleMute,
  onEdit,
  editDisabled,
  roundNumber,
  isFullscreen,
  onToggleFullscreen,
}: AppHeaderProps) {
  return (
    <header className="relative z-30 shrink-0 border-b border-crimson-dark/15 bg-parchment-light/80 shadow-[0_6px_24px_-18px_rgba(56,4,4,0.55)] backdrop-blur-md">
      <div className="flex h-[68px] items-center gap-2 px-2.5 sm:h-[74px] sm:gap-3 sm:px-4 xl:h-[86px] xl:gap-4 xl:px-7">
        <div className="flex shrink-0 items-center gap-1.5 rounded-xl border border-gold/30 bg-[#FFFDF7]/80 px-2 py-1.5 shadow-sm sm:gap-2.5 sm:px-2.5 xl:gap-3 xl:px-3.5">
          {HEADER_LOGOS.map((logo) => (
            <BrandImage
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              fallbackLabel={logo.label}
              className="h-6 w-auto object-contain sm:h-7 xl:h-10"
            />
          ))}
        </div>

        <div className="min-w-0 flex-1 text-center">
          <p className="hidden font-brush text-[clamp(0.8rem,1.2vw,1.2rem)] leading-none text-gold-dark/90 xl:block">
            Kegiatan Musyawarah dan Pengukuhan Ketua Hermestha
          </p>
          <h1 className="truncate font-display text-[clamp(1.25rem,2.05vw,2.25rem)] leading-none tracking-[0.06em] text-crimson-dark">
            SISTEM PENGUNDIAN MOSI
          </h1>
          <p className="mt-1 truncate text-[8px] font-bold uppercase tracking-[0.17em] text-ink-muted sm:text-[9px] xl:text-[10px]">
            Debat Calon Ketua Hermestha
            <span className="mx-1.5 text-gold-dark">·</span>
            Kamus Pena 2026
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden xl:block">
            <EventBadge />
          </div>

          <div className="hidden h-6 w-px bg-gold/25 sm:block" />

          <ToolButton
            icon={muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            label={muted ? 'SUARA OFF' : 'SUARA ON'}
            title={muted ? 'Aktifkan suara' : 'Matikan suara'}
            onClick={onToggleMute}
            active={!muted}
          />

          <ToolButton
            icon={<PencilLine size={16} />}
            label="EDIT MOSI"
            title={editDisabled ? 'Edit mosi terkunci saat undian berjalan' : 'Edit teks mosi'}
            onClick={onEdit}
            disabled={editDisabled}
          />

          <div
            className="flex h-9 items-center gap-1.5 rounded-lg border border-crimson/20 bg-white/60 px-2.5 shadow-sm"
            title={`Ronde ${padNumber(roundNumber)} dari 06`}
          >
            <span className="hidden text-[8px] font-extrabold uppercase tracking-[0.16em] text-crimson/70 sm:inline">
              Ronde
            </span>
            <span className="font-display text-xl leading-none tracking-[0.04em] text-crimson-dark">
              {padNumber(roundNumber)}
            </span>
            <span className="text-[9px] font-bold text-ink-muted/60">/ 06</span>
          </div>

          <ToolButton
            icon={isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            label={isFullscreen ? 'KELUAR' : 'FULLSCREEN'}
            title={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk layar penuh (F11)'}
            onClick={onToggleFullscreen}
            active={isFullscreen}
          />
        </div>
      </div>
    </header>
  );
}
