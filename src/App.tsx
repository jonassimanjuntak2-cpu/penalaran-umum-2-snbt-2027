import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Home,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { QUESTIONS, TOTAL_QUESTIONS } from './data/questions';
import type { OptionKey, QuizMode, QuizProgressState } from './types/quiz';
import {
  TRYOUT_DURATION_SECONDS,
  clearProgress,
  createInitialState,
  formatTimer,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { estimateIRTEAP } from './utils/irt';
import { CoverPage } from './components/CoverPage';
import { StimulusRenderer } from './components/StimulusRenderer';
import { NarratorBar } from './components/NarratorBar';
import { ExplanationPanel } from './components/ExplanationPanel';
import { ResultsView } from './components/ResultsView';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  const [state, setState] = useState<QuizProgressState>(() => {
    const loaded = loadProgress();
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' && loaded.screen === 'cover') {
        return { ...loaded, screen: 'workspace', mode: 'latihan' };
      }
    }
    return loaded;
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  const currentQuestion = QUESTIONS[state.currentIndex] ?? QUESTIONS[0];
  const answeredCount = useMemo(
    () => Object.keys(state.answers).length,
    [state.answers]
  );
  const flaggedCount = useMemo(
    () => Object.values(state.flagged).filter(Boolean).length,
    [state.flagged]
  );
  const blankCount = TOTAL_QUESTIONS - answeredCount;

  const hasSavedProgress =
    answeredCount > 0 || flaggedCount > 0 || state.currentIndex > 0 || state.finished;

  const irtResult = useMemo(
    () => estimateIRTEAP(QUESTIONS, state.answers),
    [state.answers]
  );

  // Persist to localStorage automatically
  useEffect(() => {
    saveProgress(state);
  }, [state]);

  // Listen to browser fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Countdown timer in active Try Out mode
  useEffect(() => {
    if (state.screen !== 'workspace' || state.mode !== 'tryout' || state.finished) {
      return;
    }
    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.remainingSeconds <= 1) {
          return {
            ...prev,
            remainingSeconds: 0,
            finished: true,
            screen: 'results',
          };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.screen, state.mode, state.finished]);

  // Scroll to top when changing question slide
  useEffect(() => {
    if (state.screen === 'workspace') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [state.currentIndex, state.screen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore browser-blocked fullscreen requests
    }
  }, []);

  const handleStartMode = useCallback((mode: QuizMode) => {
    setState((prev) => {
      if (mode === 'tryout') {
        return {
          ...createInitialState(),
          screen: 'workspace',
          mode: 'tryout',
          remainingSeconds: TRYOUT_DURATION_SECONDS,
        };
      }
      return {
        ...prev,
        screen: 'workspace',
        mode: 'latihan',
        finished: false,
      };
    });
  }, []);

  const handleSelectOption = useCallback(
    (optionKey: OptionKey) => {
      if (state.finished && state.mode === 'tryout') return;
      const q = currentQuestion;
      const selectedOpt = q.options.find((o) => o.key === optionKey);

      setState((prev) => {
        const nextTableSelections = { ...prev.tableSelections };
        if (selectedOpt?.pattern && q.stimulus.type === 'table-evaluation') {
          nextTableSelections[q.id] = selectedOpt.pattern
            .split('')
            .map((ch) => (ch === 'B' ? 'B' : 'S'));
        }
        return {
          ...prev,
          answers: { ...prev.answers, [q.id]: optionKey },
          tableSelections: nextTableSelections,
        };
      });
    },
    [currentQuestion, state.finished, state.mode]
  );

  const handleTableToggle = useCallback(
    (rowIndex: number, value: 'B' | 'S') => {
      if (state.finished && state.mode === 'tryout') return;
      const q = currentQuestion;
      if (q.stimulus.type !== 'table-evaluation') return;

      const rowCount = q.stimulus.rows.length;
      setState((prev) => {
        const existing =
          prev.tableSelections[q.id] ?? Array<'B' | 'S' | null>(rowCount).fill(null);
        const updated = [...existing];
        updated[rowIndex] = value;

        const nextAnswers = { ...prev.answers };
        if (updated.every((cell) => cell !== null)) {
          const patternStr = updated.join('');
          const matchedOption = q.options.find((o) => o.pattern === patternStr);
          if (matchedOption) {
            nextAnswers[q.id] = matchedOption.key;
          } else {
            delete nextAnswers[q.id];
          }
        }

        return {
          ...prev,
          tableSelections: { ...prev.tableSelections, [q.id]: updated },
          answers: nextAnswers,
        };
      });
    },
    [currentQuestion, state.finished, state.mode]
  );

  const handleToggleFlag = useCallback(() => {
    const qId = currentQuestion.id;
    setState((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [qId]: !prev.flagged[qId] },
    }));
  }, [currentQuestion.id]);

  const handleToggleExplanation = useCallback(() => {
    const qId = currentQuestion.id;
    setState((prev) => ({
      ...prev,
      revealedExplanations: {
        ...prev.revealedExplanations,
        [qId]: !prev.revealedExplanations[qId],
      },
    }));
  }, [currentQuestion.id]);

  const goToQuestion = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_QUESTIONS - 1, idx));
    setState((prev) => ({ ...prev, currentIndex: clamped, screen: 'workspace' }));
    setShowMobileNav(false);
  }, []);

  const handleConfirmReset = useCallback(() => {
    clearProgress();
    setState(createInitialState());
    setShowResetModal(false);
    setShowMobileNav(false);
  }, []);

  const handleConfirmFinish = useCallback(() => {
    setShowFinishModal(false);
    setState((prev) => ({
      ...prev,
      finished: true,
      screen: 'results',
    }));
  }, []);

  const canRevealExplanation = state.mode === 'latihan' || state.finished;
  const isExplanationOpen =
    canRevealExplanation && Boolean(state.revealedExplanations[currentQuestion.id]);
  const userAnswer = state.answers[currentQuestion.id];
  const isFlagged = Boolean(state.flagged[currentQuestion.id]);
  const isTimerWarning =
    state.mode === 'tryout' && !state.finished && state.remainingSeconds <= 300;

  if (state.screen === 'cover') {
    return (
      <>
        <CoverPage
          hasSavedProgress={hasSavedProgress}
          savedMode={state.mode}
          savedAnsweredCount={answeredCount}
          isFullscreen={isFullscreen}
          onStartLatihan={() => handleStartMode('latihan')}
          onStartTryOut={() => handleStartMode('tryout')}
          onResume={() =>
            setState((prev) => ({
              ...prev,
              screen: prev.finished ? 'results' : 'workspace',
            }))
          }
          onRequestReset={() => setShowResetModal(true)}
          onToggleFullscreen={toggleFullscreen}
        />
        <ConfirmModal
          open={showResetModal}
          title="Reset Seluruh Progres?"
          description="Semua jawaban, tanda tinjau ulang, dan posisi terakhir akan dihapus permanen. Kamu akan mulai kembali dari halaman cover."
          confirmLabel="Ya, Reset Progres"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  if (state.screen === 'results') {
    return (
      <>
        <ResultsView
          mode={state.mode}
          result={irtResult}
          questions={QUESTIONS}
          answers={state.answers}
          onReviewQuestion={(idx) =>
            setState((prev) => ({
              ...prev,
              screen: 'workspace',
              currentIndex: idx,
              revealedExplanations: {
                ...prev.revealedExplanations,
                [QUESTIONS[idx].id]: true,
              },
            }))
          }
          onBackToCover={() => setState((prev) => ({ ...prev, screen: 'cover' }))}
          onRequestReset={() => setShowResetModal(true)}
        />
        <ConfirmModal
          open={showResetModal}
          title="Reset Seluruh Progres?"
          description="Semua jawaban dan skor simulasi akan dihapus agar kamu dapat mengulang dari awal."
          confirmLabel="Ya, Reset Progres"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-900 flex flex-col">
      {/* Compact Sticky Header with Motivational Quote */}
      <header className="sticky top-0 z-30 border-b border-navy-800 bg-navy-950 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, screen: 'cover' }))}
              aria-label="Kembali ke cover"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white truncate">
                Penalaran Umum Gacor Mister Jonas 2
              </div>
              <div className="hidden sm:block text-xs text-cyan-300 truncate">
                {currentQuestion.headerQuote}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {state.mode === 'tryout' && !state.finished && (
              <div
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs sm:text-sm font-bold tabular-nums ${
                  isTimerWarning
                    ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                    : 'border-cyan-400/40 bg-navy-800 text-cyan-300'
                }`}
                aria-label="Sisa waktu try out"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatTimer(state.remainingSeconds)}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowMobileNav(true)}
              aria-label="Buka daftar nomor soal"
              className="inline-flex lg:hidden h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {answeredCount}/{TOTAL_QUESTIONS}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              aria-label="Reset progres"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-slate-200 hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Progres
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="inline-flex h-9 w-9 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {isFullscreen ? 'Keluar' : 'Fullscreen'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* Left / Center Question Content */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-5 min-w-0">
          {/* Top metadata line (unboxed, clean typographic separators) */}
          <div className="space-y-2">
            <p className="sm:hidden text-xs font-medium text-electric-600 leading-snug">
              {currentQuestion.headerQuote}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-mono font-bold text-navy-900 tabular-nums whitespace-nowrap">
                  Soal {currentQuestion.number} / {TOTAL_QUESTIONS}
                </span>
                <span className="whitespace-nowrap font-medium text-electric-600">
                  <span aria-hidden="true" className="mr-2 text-slate-400 font-normal">·</span>
                  {currentQuestion.domain}
                </span>
                <span className="whitespace-nowrap">
                  <span aria-hidden="true" className="mr-2 text-slate-400">·</span>
                  {currentQuestion.subtopic}
                </span>
                <span className="whitespace-nowrap font-semibold text-slate-700">
                  <span aria-hidden="true" className="mr-2 text-slate-400 font-normal">·</span>
                  {state.mode === 'tryout'
                    ? state.finished
                      ? 'Tinjauan Try Out'
                      : 'Mode Try Out'
                    : 'Mode Latihan'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleFlag}
                aria-pressed={isFlagged}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-100 text-amber-900'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                {isFlagged ? 'Ditandai Tinjau' : 'Tandai Soal'}
              </button>
            </div>
          </div>

          {/* Multilingual Narrator Bar */}
          <NarratorBar
            question={currentQuestion}
            canReadExplanation={canRevealExplanation && isExplanationOpen}
          />

          {/* Separate Stimulus Container */}
          <section
            className="stimulus-frame shadow-xs"
            aria-label="Stimulus soal"
          >
            <div className="stimulus-scan-bar" aria-hidden="true" />
            <div className="p-5 sm:p-6 space-y-3">
              <div className="text-xs font-bold tracking-wide text-slate-500">
                Stimulus Soal {currentQuestion.number}
              </div>
              <StimulusRenderer
                stimulus={currentQuestion.stimulus}
                tableSelections={state.tableSelections[currentQuestion.id]}
                onTableToggle={handleTableToggle}
                disabled={state.finished && state.mode === 'tryout'}
              />
            </div>
          </section>

          {/* Separate Question Box with Animated Mechanical Travelling Light Outline */}
          <section
            className="question-beam-frame shadow-md shadow-blue-900/5"
            aria-label="Naskah pertanyaan dan pilihan jawaban"
          >
            <div className="question-beam-inner p-5 sm:p-6 space-y-5">
              <h2
                className="text-[17px] sm:text-[19px] font-bold leading-snug text-navy-950"
                lang={currentQuestion.lang}
              >
                {currentQuestion.prompt}
              </h2>

              <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
                {currentQuestion.options.map((opt) => {
                  const selected = userAnswer === opt.key;
                  const showCorrectHighlight =
                    isExplanationOpen && opt.key === currentQuestion.correctAnswer;
                  const showWrongHighlight =
                    isExplanationOpen && selected && opt.key !== currentQuestion.correctAnswer;

                  let styleClass =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-electric-500 hover:bg-sky-50/70';
                  let keyBadgeClass = 'bg-white border-slate-300 text-navy-900';

                  if (showCorrectHighlight) {
                    styleClass =
                      'border-emerald-500 bg-emerald-50 text-emerald-950';
                    keyBadgeClass = 'bg-emerald-600 border-emerald-600 text-white';
                  } else if (showWrongHighlight) {
                    styleClass = 'border-rose-400 bg-rose-50 text-rose-950';
                    keyBadgeClass = 'bg-rose-600 border-rose-600 text-white';
                  } else if (selected) {
                    styleClass =
                      'border-electric-600 bg-sky-50 text-navy-950 ring-1 ring-electric-600';
                    keyBadgeClass = 'bg-electric-600 border-electric-600 text-white';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectOption(opt.key)}
                      className={`w-full flex items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 text-left text-[15px] sm:text-[16px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-600 cursor-pointer ${styleClass}`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold ${keyBadgeClass}`}
                      >
                        {opt.key}
                      </span>
                      <span className="pt-1 flex-1" lang={currentQuestion.lang}>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Section (strictly hidden in active try out) */}
              {canRevealExplanation ? (
                <div className="pt-2 border-t border-slate-200">
                  <ExplanationPanel
                    question={currentQuestion}
                    userAnswer={userAnswer}
                    isOpen={isExplanationOpen}
                    onToggle={handleToggleExplanation}
                  />
                </div>
              ) : (
                <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
                  Pembahasan dan kunci jawaban disembunyikan selama mode Try Out
                  berlangsung. Selesaikan try out untuk melihat skor IRT 200–800 dan
                  pembahasan lengkap.
                </div>
              )}
            </div>
          </section>

          {/* Bottom Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => goToQuestion(state.currentIndex - 1)}
              disabled={state.currentIndex === 0}
              className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-navy-900 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Sebelumnya
            </button>

            <div className="flex items-center gap-2.5">
              {state.currentIndex === TOTAL_QUESTIONS - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    state.finished
                      ? setState((prev) => ({ ...prev, screen: 'results' }))
                      : setShowFinishModal(true)
                  }
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-electric-600 px-5 text-sm font-bold text-white hover:bg-navy-900 transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {state.finished ? 'Lihat Hasil IRT' : 'Selesai & Nilai IRT'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToQuestion(state.currentIndex + 1)}
                  className="inline-flex h-12 items-center gap-1.5 rounded-xl bg-navy-900 px-5 text-sm font-bold text-white hover:bg-electric-600 transition-colors cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </main>

        {/* Right Desktop Navigation Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-navy-900">Navigasi Soal</h2>
              <span className="font-mono text-xs font-bold text-electric-600 tabular-nums">
                {answeredCount}/{TOTAL_QUESTIONS}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-electric-600 to-cyan-500 transition-all duration-300"
                style={{ width: `${(answeredCount / TOTAL_QUESTIONS) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-5 gap-2">
              {QUESTIONS.map((q, idx) => {
                const isCurrent = idx === state.currentIndex;
                const isAnswered = Boolean(state.answers[q.id]);
                const qFlagged = Boolean(state.flagged[q.id]);

                let cellStyle =
                  'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400';
                if (qFlagged) {
                  cellStyle = 'border-amber-400 bg-amber-100 text-amber-900';
                } else if (isAnswered) {
                  cellStyle = 'border-electric-600 bg-electric-600 text-white';
                }
                if (isCurrent) {
                  cellStyle += ' ring-2 ring-cyan-400 ring-offset-1';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    aria-label={`Pindah ke soal ${q.number}${
                      isAnswered ? ', sudah dijawab' : ', belum dijawab'
                    }${qFlagged ? ', ditandai' : ''}`}
                    className={`h-10 rounded-lg border font-mono text-xs font-bold tabular-nums transition-all cursor-pointer ${cellStyle}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-1 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-electric-600 inline-block" />
                <span>Terjawab</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-300 inline-block" />
                <span>Tinjau</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-200 inline-block" />
                <span>Kosong</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                state.finished
                  ? setState((prev) => ({ ...prev, screen: 'results' }))
                  : setShowFinishModal(true)
              }
              className="w-full h-11 rounded-xl bg-navy-900 text-xs font-bold text-white hover:bg-electric-600 transition-colors cursor-pointer"
            >
              {state.finished
                ? 'Kembali ke Hasil IRT'
                : state.mode === 'tryout'
                ? 'Akhiri Try Out'
                : 'Lihat Estimasi Skor IRT'}
            </button>
          </div>
        </aside>
      </div>

      {/* Motivational Footer */}
      <footer className="mt-4 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-navy-900">
            {currentQuestion.footerQuote}
          </span>
          <span className="text-slate-500 whitespace-nowrap">
            MISTER JONAS · SNBT 2027
          </span>
        </div>
      </footer>

      {/* Mobile Navigation Drawer */}
      {showMobileNav && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-navy-950/60 p-0 sm:p-4 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi nomor soal"
        >
          <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-white p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="text-base font-bold text-navy-900">
                Daftar Soal ({answeredCount}/{TOTAL_QUESTIONS})
              </div>
              <button
                type="button"
                onClick={() => setShowMobileNav(false)}
                aria-label="Tutup daftar soal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {QUESTIONS.map((q, idx) => {
                const isCurrent = idx === state.currentIndex;
                const isAnswered = Boolean(state.answers[q.id]);
                const qFlagged = Boolean(state.flagged[q.id]);
                let cellStyle = 'border-slate-200 bg-slate-50 text-slate-700';
                if (qFlagged) cellStyle = 'border-amber-400 bg-amber-100 text-amber-900';
                else if (isAnswered) cellStyle = 'border-electric-600 bg-electric-600 text-white';
                if (isCurrent) cellStyle += ' ring-2 ring-cyan-400';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`h-11 rounded-lg border font-mono text-sm font-bold tabular-nums cursor-pointer ${cellStyle}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setShowMobileNav(false);
                  setShowResetModal(true);
                }}
                className="h-11 rounded-xl border border-rose-300 bg-rose-50 text-xs font-bold text-rose-700 cursor-pointer"
              >
                Reset Progres
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMobileNav(false);
                  if (state.finished) {
                    setState((prev) => ({ ...prev, screen: 'results' }));
                  } else {
                    setShowFinishModal(true);
                  }
                }}
                className="h-11 rounded-xl bg-navy-900 text-xs font-bold text-white cursor-pointer"
              >
                {state.mode === 'tryout' ? 'Akhiri Try Out' : 'Lihat Skor IRT'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modals */}
      <ConfirmModal
        open={showResetModal}
        title="Reset Seluruh Progres?"
        description="Seluruh jawaban tersimpan, tanda tinjau ulang, dan sisa waktu akan dihapus. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Ya, Reset Progres"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />

      <ConfirmModal
        open={showFinishModal}
        title={
          state.mode === 'tryout'
            ? 'Akhiri Try Out Sekarang?'
            : 'Tampilkan Evaluasi Skor IRT?'
        }
        description={
          state.mode === 'tryout'
            ? 'Setelah try out diakhiri, jawaban akan dikunci dan sistem akan menampilkan estimasi skor IRT 200–800 beserta seluruh pembahasan.'
            : 'Kamu dapat melihat estimasi skor IRT 200–800 berdasarkan jawaban saat ini dan tetap dapat meninjau pembahasan.'
        }
        details={[
          { label: 'Terjawab', value: String(answeredCount) },
          { label: 'Kosong', value: String(blankCount) },
          { label: 'Ditandai', value: String(flaggedCount) },
        ]}
        confirmLabel={
          state.mode === 'tryout' ? 'Ya, Akhiri & Nilai' : 'Lihat Hasil IRT'
        }
        onConfirm={handleConfirmFinish}
        onCancel={() => setShowFinishModal(false)}
      />
    </div>
  );
}
