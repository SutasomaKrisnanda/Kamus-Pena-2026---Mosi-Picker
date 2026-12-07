import { ArrowRight, RotateCcw, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { padNumber } from '../utils/format';

type CompletionPanelProps = {
  history: number[];
  onRestart: () => void;
};

export function CompletionPanel({ history, onRestart }: CompletionPanelProps) {
  return (
    <section className="relative flex h-full min-h-0 items-center justify-center py-1">
      <div className="panel-parchment relative w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-gold/55 px-5 py-5 text-center shadow-panel animate-fade-up sm:px-8 xl:px-12 xl:py-7">
        <span className="pointer-events-none absolute left-4 top-4 h-10 w-10 border-l-2 border-t-2 border-gold/55" />
        <span className="pointer-events-none absolute right-4 top-4 h-10 w-10 border-r-2 border-t-2 border-gold/55" />
        <span className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 border-b-2 border-l-2 border-gold/55" />
        <span className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 border-b-2 border-r-2 border-gold/55" />

        <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-[radial-gradient(circle_at_35%_30%,#F9B449,#CC902E_55%,#A27122)] text-crimson-deep shadow-gold-glow xl:h-16 xl:w-16">
          <Trophy size={26} strokeWidth={1.8} />
        </div>

        <p className="mt-2 font-brush text-xl leading-none text-gold-dark xl:text-2xl">
          Kegiatan Musyawarah dan Pengukuhan Ketua Hermestha
        </p>
        <h2 className="mx-auto mt-1 max-w-4xl font-display text-[clamp(1.8rem,4.1vw,4rem)] leading-[0.94] tracking-[0.035em] text-crimson-dark">
          SELURUH MOSI DEBAT
          <span className="block text-[0.82em] text-crimson">TELAH TERPILIH</span>
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-[11px] font-medium leading-relaxed text-ink-muted sm:text-xs xl:text-sm">
          Enam mosi telah diundi secara acak dan tercatat. Berikut urutan nomor kotak yang
          terpilih sepanjang sesi debat.
        </p>

        <div className="mx-auto mt-4 w-full max-w-3xl rounded-2xl border border-gold/35 bg-parchment-light/60 px-3 py-3 xl:mt-5 xl:px-5 xl:py-4">
          <div className="flex items-center justify-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink-muted/75">
            <Sparkles size={12} className="text-gold-dark" />
            Urutan Pengundian
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {history.map((id, index) => (
              <div key={`${id}-${index}`} className="flex items-center gap-1.5 sm:gap-2.5">
                {index > 0 && <ArrowRight size={14} className="text-gold-dark/55" />}
                <div className="flex h-[52px] min-w-[52px] flex-col items-center justify-center rounded-xl border-2 border-gold/55 bg-[linear-gradient(150deg,#AC1C1D,#6F0E0F)] px-2 text-parchment-light shadow-card sm:h-16 sm:min-w-16">
                  <span className="font-display text-[8px] tracking-[0.18em] text-gold-light/80">
                    UNDIAN {index + 1}
                  </span>
                  <span className="font-display text-2xl leading-none sm:text-3xl">
                    {padNumber(id)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 xl:mt-5">
          <button
            type="button"
            onClick={onRestart}
            className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-xl border-2 border-gold-light/80 bg-[linear-gradient(135deg,#C12729,#AC1C1D_48%,#6F0E0F)] px-6 font-display text-lg tracking-[0.12em] text-parchment-light shadow-crimson-glow transition hover:-translate-y-0.5 hover:border-gold-light hover:shadow-gold-glow sm:h-12 sm:px-8 sm:text-xl"
          >
            <RotateCcw size={18} className="transition group-hover:-rotate-45" />
            MULAI ULANG DARI 6 KOTAK
          </button>
        </div>

        <p className="mt-2.5 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-jade-dark/80">
          <ShieldCheck size={12} />
          Teks mosi tetap tersimpan · Hasil dipilih dengan Crypto RNG
        </p>
      </div>
    </section>
  );
}
