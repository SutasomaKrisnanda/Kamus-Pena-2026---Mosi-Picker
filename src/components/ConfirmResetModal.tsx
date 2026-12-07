import { AlertTriangle, RotateCcw } from 'lucide-react';
import { ModalShell } from './ModalShell';

type ConfirmResetModalProps = {
  completedRounds: number;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmResetModal({
  completedRounds,
  onCancel,
  onConfirm,
}: ConfirmResetModalProps) {
  return (
    <ModalShell
      title="Reset Progres Undian?"
      description="Tindakan ini akan mengembalikan papan ke enam kotak awal."
      icon={<AlertTriangle size={21} />}
      tone="danger"
      onClose={onCancel}
      footer={
        <>
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-jade-dark">
            Teks mosi tetap tersimpan
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-crimson/20 bg-white/60 px-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-muted transition hover:border-gold/50 hover:text-crimson-dark"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gold-light/70 bg-[linear-gradient(135deg,#C12729,#AC1C1D_48%,#6F0E0F)] px-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-parchment-light shadow-crimson-glow transition hover:border-gold-light"
            >
              <RotateCcw size={15} />
              Ya, Reset Undian
            </button>
          </div>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-ink">
          Undian saat ini sudah menyelesaikan{' '}
          <strong className="font-extrabold text-crimson">
            {completedRounds} ronde
          </strong>
          . Jika direset, seluruh riwayat nomor kotak akan dihapus dan keenam kotak muncul
          kembali di panggung.
        </p>
        <div className="rounded-xl border border-crimson/20 bg-crimson/[0.045] px-4 py-3">
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Pastikan keputusan ini diambil oleh operator atau penanggung jawab acara. Perubahan
            teks mosi dan pengaturan suara tidak akan terhapus.
          </p>
        </div>
      </div>
    </ModalShell>
  );
}
