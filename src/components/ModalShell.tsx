import type { ReactNode } from 'react';
import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

type ModalShellProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  tone?: 'default' | 'danger';
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
  footer: ReactNode;
};

export function ModalShell({
  title,
  description,
  icon,
  tone = 'default',
  wide = false,
  onClose,
  children,
  footer,
}: ModalShellProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <div
        className="absolute inset-0 bg-ink-deep/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          'relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-2xl border-2 bg-parchment-light shadow-panel animate-fade-up',
          wide ? 'max-w-6xl' : 'max-w-lg',
          tone === 'danger' ? 'border-crimson/55' : 'border-gold/50',
        )}
      >
        <div className="flex shrink-0 items-start gap-3 border-b border-gold/25 bg-parchment-warm/45 px-5 py-3.5 sm:px-6">
          {icon && (
            <div
              className={cn(
                'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                tone === 'danger'
                  ? 'border-crimson/30 bg-crimson/10 text-crimson'
                  : 'border-gold/40 bg-gold/10 text-gold-dark',
              )}
            >
              {icon}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-display text-2xl leading-none tracking-[0.04em] text-crimson-dark sm:text-3xl"
            >
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className="mt-1 text-[11px] leading-relaxed text-ink-muted sm:text-xs"
              >
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-crimson/15 bg-white/55 text-ink-muted transition hover:border-crimson/40 hover:text-crimson-dark"
          >
            <X size={16} />
          </button>
        </div>

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {children}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-gold/25 bg-parchment-warm/35 px-5 py-3 sm:px-6">
          {footer}
        </div>
      </div>
    </div>,
    document.body,
  );
}
