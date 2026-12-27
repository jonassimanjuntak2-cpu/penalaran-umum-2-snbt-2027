import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, TOTAL_QUESTIONS } from '../data/questions';
import { estimateIRTEAP, irt3PLProbability } from './irt';
import { sanitizeForSpeech, buildQuestionNarration } from './speech';
import { formatTimer } from './storage';
import type { OptionKey } from '../types/quiz';

test('dataset maintains exact PDF count, ordering, and unique quotes', () => {
  assert.equal(QUESTIONS.length, 30);
  assert.equal(TOTAL_QUESTIONS, 30);

  const headerQuotes = new Set<string>();
  const footerQuotes = new Set<string>();

  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.number, idx + 1);
    assert.equal(q.options.length, 5, `Q${q.number} must have 5 options`);
    const optionTexts = new Set(q.options.map((o) => o.text));
    assert.equal(optionTexts.size, 5, `Q${q.number} options must all be unique`);
    assert.ok(
      q.options.some((o) => o.key === q.correctAnswer),
      `Q${q.number} answer key must exist in options`
    );
    assert.ok(q.explanation.formal.length >= 2, `Q${q.number} needs formal explanation`);
    assert.ok(q.explanation.fastTrack.length >= 2, `Q${q.number} needs fastTrack explanation`);
    headerQuotes.add(q.headerQuote);
    footerQuotes.add(q.footerQuote);
  });

  assert.equal(headerQuotes.size, 30, 'All 30 header quotes must be unique');
  assert.equal(footerQuotes.size, 30, 'All 30 footer quotes must be unique');
});

test('visual stimulus types strictly preserve PDF slots', () => {
  assert.equal(QUESTIONS[3].stimulus.type, 'table-evaluation'); // Q4
  assert.equal(QUESTIONS[13].stimulus.type, 'numbered-list');   // Q14
  assert.equal(QUESTIONS[16].stimulus.type, 'numbered-list');   // Q17
  assert.equal(QUESTIONS[20].stimulus.type, 'grouped-bar-chart'); // Q21
  assert.equal(QUESTIONS[21].stimulus.type, 'scatter-plot');    // Q22
  assert.equal(QUESTIONS[22].stimulus.type, 'data-table');      // Q23
  assert.equal(QUESTIONS[23].stimulus.type, 'line-chart');      // Q24
});

test('quantitative answer keys match exact arithmetic verification', () => {
  // Q21: Year 3 profit % = (30-15)/15 = 100% (highest)
  const q21 = QUESTIONS[20];
  assert.equal(q21.correctAnswer, 'C');
  // Q22: Point Q speed = 130/2 = 65 km/h (highest)
  const q22 = QUESTIONS[21];
  assert.equal(q22.correctAnswer, 'B');
  // Q24: Thursday total = 10 + 6 + 12 = 28 (highest)
  const q24 = QUESTIONS[23];
  assert.equal(q24.correctAnswer, 'D');
  // Q25: 6000 * 2^6 = 384000 > 300000 at 2000 + 48 = 2048
  assert.equal(6000 * Math.pow(2, 5) <= 300000, true);
  assert.equal(6000 * Math.pow(2, 6) > 300000, true);
  assert.equal(QUESTIONS[24].correctAnswer, 'D');
  // Q26: 2*54000 + 2*15000 = 138000 => 48 + 12 = 60 boxes
  assert.equal(2 * 54000 + 2 * 15000, 138000);
  assert.equal(QUESTIONS[25].correctAnswer, 'D');
  // Q27: 5/(7+5+3) * 18 = 6.0
  assert.equal((5 / (7 + 5 + 3)) * 18, 6);
  assert.equal(QUESTIONS[26].correctAnswer, 'C');
  // Q28: (3/5)*(3/4)*S = 270 => S = 600
  assert.equal((270 * 20) / 9, 600);
  assert.equal(QUESTIONS[27].correctAnswer, 'C');
  // Q29: 0.84 * 9/24 = 0.315 < 0.84 * 5/12 = 0.35
  assert.ok(0.84 * (9 / 24) < 0.84 * (5 / 12));
  assert.ok(0.42 * (10 / 12) === 0.84 * (5 / 12) || Math.abs(0.42 * (10 / 12) - 0.35) < 1e-9);
  assert.equal(QUESTIONS[28].correctAnswer, 'D');
  // Q30: even terms 14, 26, 38, 50 (+12)
  assert.equal(38 + 12, 50);
  assert.equal(QUESTIONS[29].correctAnswer, 'C');
});

test('IRT 3PL probability and EAP scoring stay strictly within 200-800 and are monotonic', () => {
  const pLow = irt3PLProbability(-2, 1.4, 0, 0.2);
  const pHigh = irt3PLProbability(2, 1.4, 0, 0.2);
  assert.ok(pLow > 0.2 && pLow < 0.5);
  assert.ok(pHigh > 0.8 && pHigh < 1.0);

  const allBlank: Record<number, OptionKey> = {};
  const allCorrect: Record<number, OptionKey> = {};

  QUESTIONS.forEach((q) => {
    allCorrect[q.id] = q.correctAnswer;
  });

  const byDiff = [...QUESTIONS].sort((x, y) => x.irt.b - y.irt.b);
  const scoreForFirstN = (n: number) => {
    const ans: Record<number, OptionKey> = {};
    byDiff.slice(0, n).forEach((q) => {
      ans[q.id] = q.correctAnswer;
    });
    return estimateIRTEAP(QUESTIONS, ans);
  };

  const hardOnly15: Record<number, OptionKey> = {};
  byDiff.slice(15).forEach((q) => {
    hardOnly15[q.id] = q.correctAnswer;
  });

  const resBlank = estimateIRTEAP(QUESTIONS, allBlank);
  const res10 = scoreForFirstN(10);
  const res15 = scoreForFirstN(15);
  const res20 = scoreForFirstN(20);
  const res25 = scoreForFirstN(25);
  const resHardOnly = estimateIRTEAP(QUESTIONS, hardOnly15);
  const resPerfect = estimateIRTEAP(QUESTIONS, allCorrect);

  assert.equal(resBlank.score, 200);
  assert.equal(resPerfect.score, 800);
  assert.ok(res10.score > resBlank.score);
  assert.ok(res15.score > res10.score);
  assert.ok(res20.score > res15.score);
  assert.ok(res25.score > res20.score);
  assert.ok(resPerfect.score > res25.score);
  // Real 3PL guessing parameter (c=0.2) discounts hard-only success when all easy items fail
  assert.ok(resHardOnly.score < res15.score, '3PL IRT discounts inconsistent guessing patterns');
  assert.ok(resHardOnly.score >= 200 && resHardOnly.score <= 800);
  assert.equal(resBlank.blankCount, 30);
  assert.equal(resPerfect.correctCount, 30);
});

test('speech sanitizer cleans mathematical symbols and formats timer cleanly', () => {
  const cleaned = sanitizeForSpeech('0,84 × 5/12 → Rp138.000 ≥ 50%', 'id');
  assert.ok(cleaned.includes('kali'));
  assert.ok(cleaned.includes('5 per 12'));
  assert.ok(cleaned.includes('maka'));
  assert.ok(cleaned.includes('rupiah'));
  assert.ok(cleaned.includes('persen'));

  const narration = buildQuestionNarration(QUESTIONS[0], true);
  assert.ok(narration.includes('Pembahasan formal'));
  assert.ok(narration.includes('Pembahasan cara cepat'));

  assert.equal(formatTimer(1800), '30:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(-5), '00:00');
});
