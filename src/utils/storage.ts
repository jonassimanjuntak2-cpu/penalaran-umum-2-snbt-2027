import type { OptionKey, QuizProgressState } from '../types/quiz';

export const STORAGE_KEY = 'pu_gacor_mister_jonas_2_v1';
export const TRYOUT_DURATION_SECONDS = 30 * 60;

export function createInitialState(): QuizProgressState {
  return {
    screen: 'cover',
    mode: 'latihan',
    currentIndex: 0,
    answers: {},
    tableSelections: {},
    flagged: {},
    revealedExplanations: {},
    remainingSeconds: TRYOUT_DURATION_SECONDS,
    finished: false,
    lastUpdated: Date.now(),
  };
}

export function loadProgress(): QuizProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<QuizProgressState>;
    const base = createInitialState();
    return {
      screen:
        parsed.screen === 'workspace' || parsed.screen === 'results'
          ? parsed.screen
          : 'cover',
      mode: parsed.mode === 'tryout' ? 'tryout' : 'latihan',
      currentIndex:
        typeof parsed.currentIndex === 'number' &&
        parsed.currentIndex >= 0 &&
        parsed.currentIndex < 30
          ? Math.floor(parsed.currentIndex)
          : 0,
      answers:
        parsed.answers && typeof parsed.answers === 'object'
          ? (parsed.answers as Record<number, OptionKey>)
          : base.answers,
      tableSelections:
        parsed.tableSelections && typeof parsed.tableSelections === 'object'
          ? parsed.tableSelections
          : base.tableSelections,
      flagged:
        parsed.flagged && typeof parsed.flagged === 'object'
          ? parsed.flagged
          : base.flagged,
      revealedExplanations:
        parsed.revealedExplanations &&
        typeof parsed.revealedExplanations === 'object'
          ? parsed.revealedExplanations
          : base.revealedExplanations,
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' &&
        parsed.remainingSeconds >= 0
          ? Math.floor(parsed.remainingSeconds)
          : TRYOUT_DURATION_SECONDS,
      finished: Boolean(parsed.finished),
      lastUpdated:
        typeof parsed.lastUpdated === 'number'
          ? parsed.lastUpdated
          : Date.now(),
    };
  } catch {
    return createInitialState();
  }
}

export function saveProgress(state: QuizProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const payload: QuizProgressState = {
      ...state,
      lastUpdated: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearProgress(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors gracefully
  }
}

export function formatTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
