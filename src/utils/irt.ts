import type { CompetencyDomain, OptionKey, QuestionItem } from '../types/quiz';

const D_CONST = 1.7;

/**
 * Menghitung probabilitas jawaban benar menggunakan model IRT 3PL:
 * P(θ) = c + (1 - c) / (1 + exp(-D * a * (θ - b)))
 */
export function irt3PLProbability(
  theta: number,
  a: number,
  b: number,
  c: number
): number {
  const exponent = -D_CONST * a * (theta - b);
  const clampedExp = Math.max(-30, Math.min(30, exponent));
  return c + (1 - c) / (1 + Math.exp(clampedExp));
}

export interface DomainBreakdown {
  domain: CompetencyDomain;
  total: number;
  correct: number;
  incorrect: number;
  blank: number;
  accuracyPct: number;
  levelLabel: 'Perlu Penguatan' | 'Berkembang' | 'Baik' | 'Sangat Kuat';
}

export interface IRTEvaluationResult {
  score: number;
  theta: number;
  standardError: number;
  correctCount: number;
  incorrectCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPct: number;
  categoryLabel: string;
  summaryText: string;
  domainBreakdown: DomainBreakdown[];
}

/**
 * Estimasi kemampuan laten siswa (θ) menggunakan metode EAP (Expected A Posteriori)
 * dengan prior Normal Standar N(0, 1) pada grid kuadratur 81 titik [-4, +4].
 * Jawaban kosong diperlakukan sebagai salah dalam penghitungan skor akhir try out,
 * sesuai praktik penilaian SNBT.
 *
 * Transformasi skor akhir ke rentang 200–800:
 * θ_min ≈ -2.7 (0 benar) dipetakan ke ~200, θ_max ≈ +2.7 (30 benar) dipetakan ke ~800.
 * Dibatasi ketat pada interval [200, 800].
 */
export function estimateIRTEAP(
  questions: QuestionItem[],
  answers: Record<number, OptionKey>
): IRTEvaluationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let blankCount = 0;

  const domainMap = new Map<
    CompetencyDomain,
    { total: number; correct: number; incorrect: number; blank: number }
  >();

  for (const q of questions) {
    const existing = domainMap.get(q.domain) ?? {
      total: 0,
      correct: 0,
      incorrect: 0,
      blank: 0,
    };
    existing.total += 1;

    const chosen = answers[q.id];
    if (!chosen) {
      blankCount += 1;
      existing.blank += 1;
    } else if (chosen === q.correctAnswer) {
      correctCount += 1;
      existing.correct += 1;
    } else {
      incorrectCount += 1;
      existing.incorrect += 1;
    }
    domainMap.set(q.domain, existing);
  }

  // Numerical quadrature grid over theta in [-4, 4]
  const numPoints = 81;
  const thetaMin = -4.0;
  const thetaMax = 4.0;
  const step = (thetaMax - thetaMin) / (numPoints - 1);

  const logPosterior = new Array<number>(numPoints);
  const thetas = new Array<number>(numPoints);
  let maxLogPost = -Infinity;

  for (let k = 0; k < numPoints; k++) {
    const theta = thetaMin + k * step;
    thetas[k] = theta;

    // Log standard normal prior (ignoring constant -0.5*ln(2pi))
    let lp = -0.5 * theta * theta;

    for (const q of questions) {
      const pRaw = irt3PLProbability(theta, q.irt.a, q.irt.b, q.irt.c);
      const p = Math.min(1 - 1e-9, Math.max(1e-9, pRaw));
      const isCorrect = answers[q.id] === q.correctAnswer;
      lp += isCorrect ? Math.log(p) : Math.log(1 - p);
    }

    logPosterior[k] = lp;
    if (lp > maxLogPost) {
      maxLogPost = lp;
    }
  }

  let weightSum = 0;
  let thetaWeightedSum = 0;
  const weights = new Array<number>(numPoints);

  for (let k = 0; k < numPoints; k++) {
    const w = Math.exp(logPosterior[k] - maxLogPost);
    weights[k] = w;
    weightSum += w;
    thetaWeightedSum += w * thetas[k];
  }

  const thetaHat = weightSum > 0 ? thetaWeightedSum / weightSum : 0;

  let varSum = 0;
  for (let k = 0; k < numPoints; k++) {
    const diff = thetas[k] - thetaHat;
    varSum += weights[k] * diff * diff;
  }
  const standardError = weightSum > 0 ? Math.sqrt(varSum / weightSum) : 1;

  // Calibration bounds: compute expected theta for all-wrong and all-correct
  // so 0/30 maps smoothly near 200 and 30/30 maps smoothly near 800
  const thetaAllWrong = computeExtremeTheta(questions, false);
  const thetaAllCorrect = computeExtremeTheta(questions, true);
  const span = Math.max(1e-6, thetaAllCorrect - thetaAllWrong);
  const normalized = (thetaHat - thetaAllWrong) / span;
  const rawScore = Math.round(200 + normalized * 600);
  const score = Math.max(200, Math.min(800, rawScore));

  const accuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  let categoryLabel = 'Perlu Fondasi Kuat';
  let summaryText =
    'Fokuskan latihan pada struktur premis dasar, ketelitian membaca tabel/grafik, serta strategi eliminasi cepat.';
  if (score >= 700) {
    categoryLabel = 'Sangat Kompetitif';
    summaryText =
      'Penguasaan penalaran induktif, deduktif, dan kuantitatifmu sangat tajam. Pertahankan konsistensi dan kelola tempo ujian dengan tenang.';
  } else if (score >= 600) {
    categoryLabel = 'Kuat & Siap Bersaing';
    summaryText =
      'Kinerja penalaran sudah berada di level atas. Tinjau kembali soal-soal sulit bertipe logika ekuivalen atau kecukupan data untuk menembus 700+.';
  } else if (score >= 500) {
    categoryLabel = 'Menengah — Terus Asah';
    summaryText =
      'Dasar penalaranmu sudah cukup baik. Perdalam soal yang masih salah lewat mode Pembahasan Formal dan Cara Cepat agar ketepatan meningkat.';
  } else if (score >= 400) {
    categoryLabel = 'Berkembang';
    summaryText =
      'Masih ada ruang peningkatan besar. Latih pola silogisme, baca tren data visual lebih teliti, dan hindari terburu-buru memilih jebakan.';
  }

  const orderedDomains: CompetencyDomain[] = [
    'Penalaran Induktif',
    'Penalaran Deduktif',
    'Penalaran Kuantitatif',
  ];

  const domainBreakdown: DomainBreakdown[] = orderedDomains.map((domain) => {
    const stats = domainMap.get(domain) ?? {
      total: 0,
      correct: 0,
      incorrect: 0,
      blank: 0,
    };
    const pct =
      stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    let levelLabel: DomainBreakdown['levelLabel'] = 'Perlu Penguatan';
    if (pct >= 80) levelLabel = 'Sangat Kuat';
    else if (pct >= 60) levelLabel = 'Baik';
    else if (pct >= 40) levelLabel = 'Berkembang';

    return {
      domain,
      total: stats.total,
      correct: stats.correct,
      incorrect: stats.incorrect,
      blank: stats.blank,
      accuracyPct: pct,
      levelLabel,
    };
  });

  return {
    score,
    theta: Number(thetaHat.toFixed(3)),
    standardError: Number(standardError.toFixed(3)),
    correctCount,
    incorrectCount,
    blankCount,
    totalQuestions,
    accuracyPct,
    categoryLabel,
    summaryText,
    domainBreakdown,
  };
}

function computeExtremeTheta(
  questions: QuestionItem[],
  allCorrect: boolean
): number {
  const numPoints = 81;
  const thetaMin = -4.0;
  const thetaMax = 4.0;
  const step = (thetaMax - thetaMin) / (numPoints - 1);
  const logPost = new Array<number>(numPoints);
  const thetas = new Array<number>(numPoints);
  let maxLp = -Infinity;

  for (let k = 0; k < numPoints; k++) {
    const theta = thetaMin + k * step;
    thetas[k] = theta;
    let lp = -0.5 * theta * theta;
    for (const q of questions) {
      const pRaw = irt3PLProbability(theta, q.irt.a, q.irt.b, q.irt.c);
      const p = Math.min(1 - 1e-9, Math.max(1e-9, pRaw));
      lp += allCorrect ? Math.log(p) : Math.log(1 - p);
    }
    logPost[k] = lp;
    if (lp > maxLp) maxLp = lp;
  }

  let wSum = 0;
  let twSum = 0;
  for (let k = 0; k < numPoints; k++) {
    const w = Math.exp(logPost[k] - maxLp);
    wSum += w;
    twSum += w * thetas[k];
  }
  return wSum > 0 ? twSum / wSum : 0;
}
