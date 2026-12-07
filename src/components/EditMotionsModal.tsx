import { useState } from 'react';
import { PencilLine, RotateCcw, Save } from 'lucide-react';
import {
  MAX_MOTION_LENGTH,
  createDefaultMotions,
} from '../data/defaultMotions';
import type { Motion } from '../types';
import { cn } from '../utils/cn';
import { padNumber } from '../utils/format';
import { ModalShell } from './ModalShell';

type EditMotionsModalProps = {
  motions: Motion[];
  remaining: number[];
  onClose: () => void;
  onSave: (motions: Motion[]) => void;
};

export function EditMotionsModal({
  motions,
  remaining,
  onClose,
  onSave,
}: EditMotionsModalProps) {
  const [draft, setDraft] = useState<Motion[]>(() =>
    motions.map((motion) => ({ ...motion })),
  );

  const isValid = draft.every((motion) => motion.text.trim().length > 0);

  const updateText = (id: number, text: string) => {
    setDraft((current) =>
      current.map((motion) => (motion.id === id ? { ...motion, text } : motion)),
    );
  };

  const handleSave = () => {
    if (!isValid) {
      return;
    }

    onSave(
      draft.map((motion) => ({
        ...motion,
        text: motion.text.trim(),
      })),
    );
    onClose();
  };

  return (
    <ModalShell
      title="Edit Teks Mosi"
      description="Perubahan berlaku untuk ronde berikutnya dan tersimpan otomatis di perangkat ini."
      icon={<PencilLine size={20} />}
      wide
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            onClick={() => setDraft(createDefaultMotions())}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gold/35 bg-white/55 px-3.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted transition hover:border-gold hover:text-crimson-dark"
          >
            <RotateCcw size={14} />
            Muat Ulang Default
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-crimson/20 bg-white/60 px-4 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted transition hover:border-gold/50 hover:text-crimson-dark"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!isValid}
              className={cn(
                'inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-[10px] font-extrabold uppercase tracking-[0.12em] transition',
                isValid
                  ? 'border-gold-light/70 bg-[linear-gradient(135deg,#C12729,#AC1C1D_48%,#6F0E0F)] text-parchment-light shadow-crimson-glow hover:border-gold-light'
                  : 'cursor-not-allowed border-crimson/15 bg-crimson-dark/45 text-parchment-light/55',
              )}
            >
              <Save size={14} />
              Simpan Perubahan
            </button>
          </div>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        {draft.map((motion) => {
          const isAvailable = remaining.includes(motion.id);

          return (
            <div
              key={motion.id}
              className="rounded-xl border border-gold/30 bg-parchment-light/70 p-3 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/45 bg-[linear-gradient(145deg,#AC1C1D,#6F0E0F)] font-display text-lg leading-none text-parchment-light">
                    {motion.id}
                  </span>
                  <span className="font-display text-sm tracking-[0.13em] text-crimson-dark">
                    KOTAK {padNumber(motion.id)}
                  </span>
                </div>

                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.1em]',
                    isAvailable
                      ? 'border-jade/30 bg-jade-light text-jade-dark'
                      : 'border-ink/10 bg-ink/[0.045] text-ink-muted/75',
                  )}
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      isAvailable ? 'bg-jade' : 'bg-ink-muted/40',
                    )}
                  />
                  {isAvailable ? 'Tersedia' : 'Sudah Terpilih'}
                </span>
              </div>

              <textarea
                value={motion.text}
                onChange={(event) => updateText(motion.id, event.target.value)}
                maxLength={MAX_MOTION_LENGTH}
                autoFocus={motion.id === 1}
                rows={4}
                aria-label={`Teks mosi kotak ${motion.id}`}
                className="w-full resize-none rounded-lg border border-crimson/15 bg-white/75 px-3 py-2 text-xs leading-relaxed text-ink shadow-inner outline-none transition placeholder:text-ink-muted/40 focus:border-gold focus:ring-2 focus:ring-gold/20"
              />

              <div className="mt-1 flex items-center justify-between text-[9px] text-ink-muted/65">
                <span>Wajib diisi</span>
                <span className={motion.text.length >= MAX_MOTION_LENGTH ? 'text-crimson' : ''}>
                  {motion.text.length}/{MAX_MOTION_LENGTH}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 rounded-lg border border-gold/25 bg-gold/[0.06] px-3 py-2 text-[10px] leading-relaxed text-ink-muted">
        Kotak yang sudah terpilih tetap dapat diedit, tetapi tidak akan muncul lagi pada sesi
        undian ini kecuali progres direset. Tombol “Muat Ulang Default” hanya mengubah draf;
        tekan “Simpan Perubahan” untuk menerapkannya.
      </p>
    </ModalShell>
  );
}
