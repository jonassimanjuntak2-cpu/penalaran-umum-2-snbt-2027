import { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import { buildQuestionNarration, buildSectionNarration } from '../utils/speech';

interface NarratorBarProps {
  question: QuestionItem;
  canReadExplanation: boolean;
}

const SPEED_OPTIONS = [0.75, 0.9, 0.95, 1.0, 1.15, 1.3];

export function NarratorBar({ question, canReadExplanation }: NarratorBarProps) {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState<number>(0.95);
  const [scope, setScope] = useState<'question' | 'formal' | 'fast' | 'all'>('question');
  const [supported, setSupported] = useState<boolean>(true);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  // Cancel speech when changing questions or unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [question.id]);

  // Reset playing state on question switch
  useEffect(() => {
    setStatus('idle');
    if (!canReadExplanation && (scope === 'formal' || scope === 'fast' || scope === 'all')) {
      setScope('question');
    }
  }, [question.id, canReadExplanation, scope]);

  const getPreferredVoice = (lang: 'id' | 'en') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const prefix = lang === 'en' ? 'en' : 'id';
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ??
      voices.find((v) => v.lang.toLowerCase().includes(prefix)) ??
      null
    );
  };

  const handlePlay = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;

    if (status === 'paused' && synth.paused) {
      synth.resume();
      setStatus('playing');
      return;
    }

    synth.cancel();

    let text = '';
    let targetLang: 'id' | 'en' = question.lang;
    if (scope === 'question') {
      text = buildQuestionNarration(question, false);
    } else if (scope === 'formal') {
      text = buildSectionNarration('Pembahasan formal', question.explanation.formal, 'id');
      targetLang = 'id';
    } else if (scope === 'fast') {
      text = buildSectionNarration('Pembahasan cara cepat', question.explanation.fastTrack, 'id');
      targetLang = 'id';
    } else {
      text = buildQuestionNarration(question, canReadExplanation);
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang === 'en' ? 'en-US' : 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voice = getPreferredVoice(targetLang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');

    synth.speak(utterance);
    setStatus('playing');
  };

  const handlePause = () => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
      role="region"
      aria-label="Narator suara soal"
    >
      <div className="flex items-center gap-2 min-w-0">
        <Volume2 className="h-4 w-4 shrink-0 text-electric-600" aria-hidden="true" />
        <span className="text-xs font-semibold text-navy-900 whitespace-nowrap">
          Narator ({question.lang === 'en' ? 'English' : 'Indonesia'})
        </span>
      </div>

      {!supported ? (
        <span className="text-xs text-slate-500">
          Browser ini belum mendukung fitur pembacaan suara.
        </span>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor={`narrator-scope-${question.id}`}>
            Bagian yang dibacakan
          </label>
          <select
            id={`narrator-scope-${question.id}`}
            value={scope}
            onChange={(e) => {
              handleStop();
              setScope(e.target.value as 'question' | 'formal' | 'fast' | 'all');
            }}
            className="h-9 rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-electric-600"
          >
            <option value="question">Stimulus, Soal & Opsi</option>
            {canReadExplanation && (
              <>
                <option value="formal">Pembahasan Formal</option>
                <option value="fast">Pembahasan Cara Cepat</option>
                <option value="all">Bacakan Lengkap</option>
              </>
            )}
          </select>

          <label className="sr-only" htmlFor={`narrator-rate-${question.id}`}>
            Kecepatan suara
          </label>
          <select
            id={`narrator-rate-${question.id}`}
            value={rate}
            onChange={(e) => {
              const nextRate = Number(e.target.value);
              setRate(nextRate);
              if (status === 'playing') {
                handleStop();
              }
            }}
            className="h-9 rounded-lg border border-slate-300 bg-slate-50 px-2 text-xs font-mono font-medium text-slate-800 tabular-nums focus-visible:outline-2 focus-visible:outline-electric-600"
          >
            {SPEED_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt.toFixed(2)}x
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePlay}
              disabled={status === 'playing'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-electric-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-navy-900 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Putar narator suara"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Play
            </button>
            <button
              type="button"
              onClick={handlePause}
              disabled={status !== 'playing'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Jeda narator suara"
            >
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              Pause
            </button>
            <button
              type="button"
              onClick={handleStop}
              disabled={status === 'idle'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Hentikan narator suara"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
