import type { QuestionItem } from '../types/quiz';

/**
 * Membersihkan simbol matematika dan karakter khusus agar narator suara (TTS)
 * membacakan kalimat secara alami tanpa mengeja simbol secara kacau.
 */
export function sanitizeForSpeech(
  raw: string,
  lang: 'id' | 'en' = 'id'
): string {
  let text = raw;

  if (lang === 'en') {
    text = text
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/≤/g, ' less than or equal to ')
      .replace(/≥/g, ' greater than or equal to ')
      .replace(/≠/g, ' not equal to ')
      .replace(/→|⇒/g, ' implies ')
      .replace(/¬/g, ' not ')
      .replace(/∧/g, ' and ')
      .replace(/∨/g, ' or ')
      .replace(/%/g, ' percent ')
      .replace(/\s+/g, ' ');
    return text.trim();
  }

  text = text
    // Handle common fractions like 1/3, 2/5 cleanly
    .replace(/\b(\d+)\s*\/\s*(\d+)\b/g, '$1 per $2')
    .replace(/Rp\s*([\d.]+)/g, '$1 rupiah')
    .replace(/\$\s*([\d.,]+)/g, '$1 dolar')
    .replace(/×/g, ' kali ')
    .replace(/÷/g, ' dibagi ')
    .replace(/=/g, ' sama dengan ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/</g, ' kurang dari ')
    .replace(/>/g, ' lebih dari ')
    .replace(/→|⇒/g, ' maka ')
    .replace(/↔/g, ' jika dan hanya jika ')
    .replace(/¬/g, ' tidak ')
    .replace(/∧/g, ' dan ')
    .replace(/∨/g, ' atau ')
    .replace(/%/g, ' persen ')
    .replace(/km\/jam/gi, ' kilometer per jam ')
    .replace(/km/gi, ' kilometer ')
    .replace(/·/g, ', ')
    .replace(/[•▪◦]/g, '')
    .replace(/—|–/g, ', ')
    .replace(/\((A|B|C|D|E)\)/g, 'Pilihan $1: ')
    .replace(/\s+/g, ' ');

  return text.trim();
}

export function buildQuestionNarration(
  question: QuestionItem,
  includeExplanation: boolean
): string {
  const parts: string[] = [];
  const introLabel =
    question.lang === 'en'
      ? `Question ${question.number}.`
      : `Soal nomor ${question.number}.`;
  parts.push(introLabel);
  parts.push(sanitizeForSpeech(question.stimulusNarration, question.lang));
  parts.push(
    question.lang === 'en' ? 'Question.' : 'Pertanyaan.'
  );
  parts.push(sanitizeForSpeech(question.prompt, question.lang));
  parts.push(
    question.lang === 'en' ? 'Answer choices.' : 'Pilihan jawaban.'
  );
  for (const opt of question.options) {
    const label =
      question.lang === 'en' ? `Option ${opt.key}.` : `Opsi ${opt.key}.`;
    parts.push(`${label} ${sanitizeForSpeech(opt.text, question.lang)}.`);
  }

  if (includeExplanation) {
    parts.push('Pembahasan formal.');
    for (const line of question.explanation.formal) {
      parts.push(sanitizeForSpeech(line, 'id'));
    }
    parts.push('Pembahasan cara cepat.');
    for (const line of question.explanation.fastTrack) {
      parts.push(sanitizeForSpeech(line, 'id'));
    }
  }

  return parts.join(' ');
}

export function buildSectionNarration(
  label: string,
  lines: string[],
  lang: 'id' | 'en' = 'id'
): string {
  const cleaned = lines.map((l) => sanitizeForSpeech(l, lang)).join(' ');
  return `${label}. ${cleaned}`.trim();
}
