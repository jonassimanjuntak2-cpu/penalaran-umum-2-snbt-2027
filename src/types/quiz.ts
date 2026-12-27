export type AppScreen = 'cover' | 'workspace' | 'results';

export type QuizMode = 'latihan' | 'tryout';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type CompetencyDomain =
  | 'Penalaran Induktif'
  | 'Penalaran Deduktif'
  | 'Penalaran Kuantitatif';

export interface IRTParams {
  /** Daya pembeda (discrimination) */
  a: number;
  /** Tingkat kesulitan (difficulty, -3 to +3) */
  b: number;
  /** Parameter tebakan (pseudo-guessing) */
  c: number;
}

export interface TableEvaluationStimulus {
  type: 'table-evaluation';
  intro: string;
  colTrueLabel: string;
  colFalseLabel: string;
  rows: string[];
}

export interface NumberedListStimulus {
  type: 'numbered-list';
  intro: string;
  items: string[];
}

export interface GroupedBarSeries {
  label: string;
  color: string;
  values: number[];
}

export interface GroupedBarChartStimulus {
  type: 'grouped-bar-chart';
  title: string;
  intro: string;
  xLabel: string;
  yLabel: string;
  yMax: number;
  yStep: number;
  categories: string[];
  series: GroupedBarSeries[];
  unitSuffix?: string;
}

export interface ScatterPoint {
  label: string;
  x: number;
  y: number;
  color: string;
}

export interface ScatterPlotStimulus {
  type: 'scatter-plot';
  title: string;
  intro: string;
  xLabel: string;
  yLabel: string;
  xMax: number;
  yMax: number;
  xStep: number;
  yStep: number;
  points: ScatterPoint[];
}

export interface DataTableStimulus {
  type: 'data-table';
  title: string;
  intro: string;
  rowHeader: string;
  columns: string[];
  rows: { label: string; values: number[] }[];
  unit?: string;
}

export interface LineChartSeries {
  label: string;
  color: string;
  values: number[];
}

export interface LineChartStimulus {
  type: 'line-chart';
  title: string;
  intro: string;
  xLabel: string;
  yLabel: string;
  yMax: number;
  yStep: number;
  categories: string[];
  series: LineChartSeries[];
}

export interface TextStimulus {
  type: 'text';
  paragraphs: string[];
  /** Language tag if stimulus specifically tests English comprehension */
  lang?: 'id' | 'en';
}

export type QuestionStimulus =
  | TextStimulus
  | TableEvaluationStimulus
  | NumberedListStimulus
  | GroupedBarChartStimulus
  | ScatterPlotStimulus
  | DataTableStimulus
  | LineChartStimulus;

export interface QuizOption {
  key: OptionKey;
  text: string;
  /** Optional secondary sequence string for table evaluation sync, e.g. 'BSBBS' */
  pattern?: string;
}

export interface QuestionExplanation {
  formal: string[];
  fastTrack: string[];
}

export interface QuestionItem {
  id: number;
  /** Display number matching PDF (1..30) */
  number: number;
  domain: CompetencyDomain;
  subtopic: string;
  /** Language of the question text for multilingual narrator */
  lang: 'id' | 'en';
  stimulus: QuestionStimulus;
  /** Readable description of visual/table/math stimulus for TTS narrator */
  stimulusNarration: string;
  prompt: string;
  options: QuizOption[];
  correctAnswer: OptionKey;
  explanation: QuestionExplanation;
  irt: IRTParams;
  headerQuote: string;
  footerQuote: string;
}

export interface QuizProgressState {
  screen: AppScreen;
  mode: QuizMode;
  currentIndex: number;
  answers: Record<number, OptionKey>;
  tableSelections: Record<number, ('B' | 'S' | null)[]>;
  flagged: Record<number, boolean>;
  revealedExplanations: Record<number, boolean>;
  remainingSeconds: number;
  finished: boolean;
  lastUpdated: number;
}
