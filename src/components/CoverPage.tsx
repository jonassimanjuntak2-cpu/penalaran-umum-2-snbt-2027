import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, Headphones, Maximize2, Minimize2, Play, RotateCcw, Sparkles } from 'lucide-react';
import { EXAM_DURATION_MINUTES, TOTAL_QUESTIONS } from '../data/questions';
import type { QuizMode } from '../types/quiz';

interface CoverPageProps {
  hasSavedProgress: boolean;
  savedMode: QuizMode;
  savedAnsweredCount: number;
  isFullscreen: boolean;
  onStartLatihan: () => void;
  onStartTryOut: () => void;
  onResume: () => void;
  onRequestReset: () => void;
  onToggleFullscreen: () => void;
}

export function CoverPage({
  hasSavedProgress,
  savedMode,
  savedAnsweredCount,
  isFullscreen,
  onStartLatihan,
  onStartTryOut,
  onResume,
  onRequestReset,
  onToggleFullscreen,
}: CoverPageProps) {
  return (
    <div className="cover-grid-bg min-h-screen text-white flex flex-col">
      {/* Compact top bar */}
      <header className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
        <div className="text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          Penalaran Umum · Mister Jonas
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {hasSavedProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 text-xs font-medium text-slate-200 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Progres
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 text-xs font-medium text-slate-200 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Cover Hero */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Identity & CTA */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold tracking-wide text-cyan-400">
              Persiapan Seleksi Nasional Berdasarkan Tes (SNBT) 2027
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
              style={{ textWrap: 'balance' }}
            >
              Penalaran Umum Gacor Mister Jonas 2
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Paket latihan dan simulasi try out HOTS yang dirancang presisi oleh{' '}
              <span className="font-bold text-white">MISTER JONAS</span> lengkap
              dengan stimulus visual asli (grafik batang, diagram pencar, grafik garis,
              dan tabel evaluasi), pembahasan dua metode, narator suara, serta
              estimasi skor IRT 200–800.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onStartLatihan}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-electric-500 px-6 text-sm sm:text-base font-bold text-white shadow-lg shadow-blue-900/40 transition-all hover:bg-cyan-500 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap cursor-pointer"
              >
                <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                MULAI LATIHAN
              </button>
              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl border border-cyan-400/70 bg-navy-800/80 px-6 text-sm sm:text-base font-bold text-cyan-300 transition-all hover:bg-cyan-400 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap cursor-pointer"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                MULAI TRY OUT
              </button>
            </div>

            {hasSavedProgress && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 hover:text-white transition-colors cursor-pointer"
                >
                  Lanjutkan progres {savedMode === 'tryout' ? 'Try Out' : 'Latihan'}{' '}
                  ({savedAnsweredCount}/{TOTAL_QUESTIONS} soal terjawab)
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Right Structured Info Card with mechanical beam border */}
          <div className="lg:col-span-5">
            <div className="question-beam-frame">
              <div className="question-beam-cover-inner bg-navy-900 p-6 sm:p-7 space-y-6">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs font-medium text-cyan-400">
                      Pengembang & Pengajar
                    </div>
                    <div className="mt-1 text-xl font-extrabold tracking-tight text-white">
                      MISTER JONAS
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-xs text-slate-400">Skala Nilai</div>
                    <div className="text-lg font-bold text-cyan-300">200–800</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono tabular-nums">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="text-2xl font-bold text-white">
                      {TOTAL_QUESTIONS}
                    </div>
                    <div className="mt-0.5 font-sans text-xs text-slate-300">
                      Soal Penalaran HOTS
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="text-2xl font-bold text-white">
                      {EXAM_DURATION_MINUTES} mnt
                    </div>
                    <div className="mt-0.5 font-sans text-xs text-slate-300">
                      Durasi Try Out
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>
                      Induktif, Deduktif, dan Kuantitatif dengan grafik batang, diagram
                      pencar, grafik garis, serta tabel interaktif.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>
                      Mode Latihan: pembahasan Formal & Cara Cepat siap dibuka kapan saja.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>
                      Mode Try Out: timer 30 menit, kunci disembunyikan hingga selesai,
                      lalu skor IRT 3PL otomatis.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>
                      Narator suara multibahasa dengan pengaturan kecepatan baca.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="w-full max-w-6xl mx-auto px-5 sm:px-8 pb-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>Penalaran Umum Gacor Mister Jonas 2 · Edisi Persiapan SNBT 2027</span>
        <span>Progres tersimpan otomatis di perangkat ini</span>
      </footer>
    </div>
  );
}
