import { useState } from 'react';
import { cn } from '../utils/cn';

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  heightMultiplier?: number;
};

export function BrandImage({
  src,
  alt,
  className,
  fallbackLabel,
  heightMultiplier = 1,
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);
  const opticalHeightStyle =
    heightMultiplier !== 1 ? { height: `calc(var(--logo-h, 1.5rem) * ${heightMultiplier})` } : undefined;

  if (failed) {
    if (!fallbackLabel) {
      return null;
    }

    return (
      <span
        role="img"
        aria-label={alt}
        style={opticalHeightStyle}
        className={cn(
          'inline-flex items-center justify-center rounded border border-crimson/20 bg-crimson/5 font-display text-[9px] tracking-wider text-crimson/75',
          className,
        )}
      >
        {fallbackLabel}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      style={opticalHeightStyle}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export function EventBadge() {
  const [customLogoFailed, setCustomLogoFailed] = useState(false);

  if (!customLogoFailed) {
    return (
      <img
        src="/assets/logo-kamus-pena-2026.png"
        alt="Kamus Pena 2026"
        draggable={false}
        className="h-10 w-auto rounded-lg object-contain"
        onError={() => setCustomLogoFailed(true)}
      />
    );
  }

  return (
    <div
      className="flex h-10 items-center gap-2 rounded-lg border border-gold/45 bg-parchment-light/90 px-2.5 shadow-sm"
      title="Kamus Pena 2026 — Kegiatan Musyawarah dan Pengukuhan Ketua Hermestha"
    >
      <BrandImage
        src="/assets/logo-kamus-pena-umum.png"
        alt="Logo Kamus Pena"
        className="h-7 w-7 object-contain"
        fallbackLabel="KP"
      />
      <div className="leading-none">
        <span className="block font-display text-[9px] tracking-[0.2em] text-crimson">
          KAMUS PENA
        </span>
        <span className="mt-0.5 block font-display text-lg leading-none tracking-[0.08em] text-gold-dark">
          2026
        </span>
      </div>
    </div>
  );
}
