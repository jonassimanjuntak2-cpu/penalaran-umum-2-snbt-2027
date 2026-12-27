import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/quiz';

interface ExplanationPanelProps {
  question: QuestionItem;
  userAnswer?: OptionKey;
  isOpen: boolean;
  onToggle: () => void;
}

export function ExplanationPanel({
  question,
  userAnswer,
  isOpen,
  onToggle,
}: ExplanationPanelProps) {
  const [activeTab, setActiveTab] = useState<'formal' | 'fast'>('formal');

  const isCorrect = userAnswer === question.correctAnswer;

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-electric-500/40 bg-sky-50 px-4 text-sm font-bold text-navy-900 transition-colors hover:bg-electric-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-600 cursor-pointer"
      >
        <BookOpen className="h-4 w-4" aria-hidden="true" />
        {isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
        {isOpen ? (
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          {/* Answer Summary Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 sm:px-5 py-3">
            <div className="text-sm font-semibold text-navy-900">
              Kunci Jawaban:{' '}
              <span className="font-mono text-electric-600 font-bold">
                Opsi {question.correctAnswer}
              </span>
            </div>
            <div className="text-xs font-semibold">
              {!userAnswer ? (
                <span className="text-slate-500">Status: Belum dijawab</span>
              ) : isCorrect ? (
                <span className="text-emerald-700">✓ Jawabanmu Benar</span>
              ) : (
                <span className="text-rose-700">
                  ✕ Jawabanmu ({userAnswer}) Belum Tepat
                </span>
              )}
            </div>
          </div>

          {/* Two-Method Segmented Switch */}
          <div className="flex items-center gap-1 border-b border-slate-200 bg-white px-4 pt-3">
            <button
              type="button"
              onClick={() => setActiveTab('formal')}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'formal'
                  ? 'border-electric-600 text-electric-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Pembahasan Formal
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fast')}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'fast'
                  ? 'border-cyan-500 text-cyan-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              Pembahasan Cara Cepat
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5 text-[15px] leading-relaxed text-slate-800">
            {activeTab === 'formal' ? (
              <div className="space-y-3">
                {question.explanation.formal.map((line, i) => (
                  <p key={i} className="flex items-start gap-2.5">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-navy-900 font-mono text-[11px] font-semibold text-white tabular-nums">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {question.explanation.fastTrack.map((line, i) => (
                  <p key={i} className="flex items-start gap-2.5">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan-600 font-mono text-[11px] font-semibold text-white tabular-nums">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
