import { ArrowLeft, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { OptionKey, QuestionItem, QuizMode } from '../types/quiz';
import type { IRTEvaluationResult } from '../utils/irt';

interface ResultsViewProps {
  mode: QuizMode;
  result: IRTEvaluationResult;
  questions: QuestionItem[];
  answers: Record<number, OptionKey>;
  onReviewQuestion: (index: number) => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

export function ResultsView({
  mode,
  result,
  questions,
  answers,
  onReviewQuestion,
  onBackToCover,
  onRequestReset,
}: ResultsViewProps) {
  const gaugePct = Math.max(0, Math.min(100, ((result.score - 200) / 600) * 100));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-electric-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Halaman Cover
          </button>
          <div className="text-sm font-bold text-navy-900 truncate hidden sm:block">
            Hasil Evaluasi {mode === 'tryout' ? 'Try Out' : 'Latihan'} · SNBT 2027
          </div>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Ulangi dari Awal
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Score Card */}
        <section className="question-beam-frame">
          <div className="question-beam-cover-inner bg-navy-950 p-6 sm:p-8 text-white">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 text-center md:text-left">
                <p className="text-xs font-semibold tracking-wide text-cyan-400">
                  Estimasi Simulasi Skor IRT (200–800)
                </p>
                <div
                  className="mt-2 font-mono text-6xl sm:text-7xl font-extrabold tracking-tight text-white tabular-nums"
                  data-testid="irt-final-score"
                >
                  {result.score}
                </div>
                <p className="mt-2 text-base font-bold text-cyan-300">
                  {result.categoryLabel}
                </p>

                {/* Progress Bar 200-800 */}
                <div className="mt-5">
                  <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-electric-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${gaugePct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                    <span>200</span>
                    <span>500</span>
                    <span>800</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-center">
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-300 tabular-nums">
                      {result.correctCount}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-emerald-100">
                      Benar
                    </div>
                  </div>
                  <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-center">
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-rose-300 tabular-nums">
                      {result.incorrectCount}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-rose-100">
                      Salah
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-400/30 bg-white/5 p-3.5 text-center">
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-200 tabular-nums">
                      {result.blankCount}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-300">
                      Kosong
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                  {result.summaryText}
                </p>

                <p className="text-xs leading-relaxed text-slate-400 border-t border-white/10 pt-3">
                  Catatan metodologi: skor dihitung menggunakan model simulasi Item
                  Response Theory (IRT) 3-Parameter Logistic dengan estimasi kemampuan
                  EAP dan parameter kalibrasi simulasi — bukan skor resmi SNBT dari
                  SNPMB.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-competency Analysis */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              Analisis Kemampuan per Sub-Kompetensi
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ketepatan jawabanmu dibagi ke dalam tiga ranah utama Penalaran Umum.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {result.domainBreakdown.map((item) => (
              <div
                key={item.domain}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-bold text-navy-900">
                    {item.domain}
                  </div>
                  <span className="font-mono text-sm font-bold text-electric-600 tabular-nums shrink-0">
                    {item.accuracyPct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-navy-900 via-electric-600 to-cyan-500"
                    style={{ width: `${item.accuracyPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                  <span>
                    {item.correct}/{item.total} benar
                  </span>
                  <span className="font-semibold text-navy-900">
                    {item.levelLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Question Review Grid */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                Tinjauan & Pembahasan Soal (1–30)
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Klik nomor soal untuk membuka kembali stimulus, kunci jawaban, dan
                pembahasan Formal & Cara Cepat.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Benar
              </span>
              <span className="inline-flex items-center gap-1">
                <XCircle className="h-3.5 w-3.5 text-rose-600" /> Salah
              </span>
              <span className="inline-flex items-center gap-1">
                <HelpCircle className="h-3.5 w-3.5 text-slate-400" /> Kosong
              </span>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctAnswer;
              const isBlank = !userAns;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onReviewQuestion(idx)}
                  aria-label={`Tinjau soal ${q.number}: ${
                    isBlank ? 'kosong' : isCorrect ? 'benar' : 'salah'
                  }`}
                  className={`flex flex-col items-center justify-center rounded-xl border py-2.5 font-mono transition-all hover:-translate-y-0.5 cursor-pointer ${
                    isBlank
                      ? 'border-slate-300 bg-slate-50 text-slate-600 hover:border-slate-400'
                      : isCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:border-emerald-500'
                      : 'border-rose-300 bg-rose-50 text-rose-800 hover:border-rose-500'
                  }`}
                >
                  <span className="text-sm font-bold tabular-nums">{q.number}</span>
                  <span className="text-[10px] font-semibold">
                    {isBlank ? '–' : isCorrect ? userAns : `${userAns}→${q.correctAnswer}`}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
