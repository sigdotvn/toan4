export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type QuestionPart = 'trac-nghiem' | 'tu-luan';

export interface MultipleChoiceOption {
  key: OptionKey;
  text: string;
  illustrationId?: string;
}

export interface BaseQuestion {
  id: string;
  part: QuestionPart;
  numberLabel: string; // e.g., "Câu 1"
  prompt: string;
  points: number;
  illustrationId?: string;
  solutionSteps: string[];
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  kind: 'multiple-choice';
  options: MultipleChoiceOption[];
  correctOption: OptionKey;
}

export interface ArithmeticItem {
  id: string;
  label?: string; // e.g., "a)"
  expression: string; // e.g., "756 183 + 215 278"
  quotient: number; // Main result (sum, difference, product, or quotient)
  isDivision?: boolean;
  remainder?: number; // Non-zero if division has remainder
}

export interface ArithmeticGroupQuestion extends BaseQuestion {
  kind: 'arithmetic-group';
  items: ArithmeticItem[];
}

export type BlankPart =
  | string
  | {
      blankId: string;
      placeholder?: string;
      width?: 'sm' | 'md' | 'lg';
    };

export interface FillBlankItem {
  id: string;
  label?: string; // e.g., "a)"
  parts: BlankPart[];
  answers: Record<string, string[]>; // blankId -> accepted normalized answers
  /** 'exact' compares normalized string/number; 'token-set' splits by comma/và and checks unordered set */
  matchMode?: 'exact' | 'token-set';
}

export interface FillBlankGroupQuestion extends BaseQuestion {
  kind: 'fill-blank-group';
  items: FillBlankItem[];
}

export interface ComparisonItem {
  id: string;
  left: string;
  right: string;
  answer: '>' | '<' | '=';
}

export interface ComparisonGroupQuestion extends BaseQuestion {
  kind: 'comparison-group';
  items: ComparisonItem[];
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  answer: 'Đ' | 'S';
}

export interface TrueFalseGroupQuestion extends BaseQuestion {
  kind: 'true-false-group';
  items: TrueFalseItem[];
}

export interface ExpressionItem {
  id: string;
  label?: string;
  prompt: string;
  answerPrefix?: string; // e.g., "=" or "x ="
  acceptedAnswers: string[];
}

export interface ExpressionGroupQuestion extends BaseQuestion {
  kind: 'expression-group';
  items: ExpressionItem[];
}

export interface WordProblemField {
  id: string;
  label: string;
  unit?: string;
  acceptedAnswers: string[];
}

export interface WordProblemQuestion extends BaseQuestion {
  kind: 'word-problem';
  fields: WordProblemField[];
}

export interface GeometrySelectItem {
  id: string;
  label: string;
  type: 'multi' | 'single';
  options: string[];
  correctOptions: string[];
}

export interface GeometrySelectQuestion extends BaseQuestion {
  kind: 'geometry-select';
  items: GeometrySelectItem[];
}

export interface GeometryDrawTask {
  id: string;
  label: string; // e.g., "a) Vẽ đường thẳng DC đi qua điểm X và vuông góc với đường thẳng AB."
  relation: 'perpendicular' | 'parallel';
  pointX: { x: number; y: number };
  baseLine: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    labelA: string;
    labelB: string;
  };
  drawnLineLabels: [string, string];
}

export interface GeometryDrawQuestion extends BaseQuestion {
  kind: 'geometry-draw';
  tasks: GeometryDrawTask[];
}

export type Question =
  | MultipleChoiceQuestion
  | ArithmeticGroupQuestion
  | FillBlankGroupQuestion
  | ComparisonGroupQuestion
  | TrueFalseGroupQuestion
  | ExpressionGroupQuestion
  | WordProblemQuestion
  | GeometrySelectQuestion
  | GeometryDrawQuestion;

export interface Exam {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  bookSeries: string;
  durationMinutes: number;
  topics: string[];
  questions: Question[];
}

// User Answers stored per questionId
export interface ArithmeticAnswerValue {
  result: string;
  remainder?: string;
}

export interface DrawnLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export type QuestionAnswer =
  | { kind: 'multiple-choice'; selected?: OptionKey }
  | { kind: 'arithmetic-group'; items: Record<string, ArithmeticAnswerValue> }
  | { kind: 'fill-blank-group'; blanks: Record<string, string> }
  | { kind: 'comparison-group'; items: Record<string, '>' | '<' | '=' | ''> }
  | { kind: 'true-false-group'; items: Record<string, 'Đ' | 'S' | ''> }
  | { kind: 'expression-group'; items: Record<string, string>; scratchpad?: Record<string, string> }
  | { kind: 'word-problem'; fields: Record<string, string>; scratchpad?: string }
  | { kind: 'geometry-select'; items: Record<string, string[]> }
  | { kind: 'geometry-draw'; lines: Record<string, DrawnLine | null> };

export type ExamAnswers = Record<string, QuestionAnswer>;

export interface ItemGradeDetail {
  id: string;
  label: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  isAnswered: boolean;
}

export interface QuestionGradeResult {
  questionId: string;
  part: QuestionPart;
  numberLabel: string;
  maxPoints: number;
  earnedPoints: number;
  status: 'correct' | 'partial' | 'incorrect' | 'unanswered';
  items: ItemGradeDetail[];
}

export interface ExamAttemptResult {
  attemptId: string;
  examId: string;
  submittedAt: string; // ISO string
  elapsedSeconds: number;
  totalScore: number; // out of 10
  maxScore: number;
  tracNghiemScore: number;
  tracNghiemMax: number;
  tuLuanScore: number;
  tuLuanMax: number;
  correctCount: number;
  partialCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questionResults: QuestionGradeResult[];
  answers: ExamAnswers;
}

export interface ExamProgressSummary {
  examId: string;
  attemptsCount: number;
  bestScore: number;
  lastScore: number;
  lastAttemptAt: string;
  lastAttempt: ExamAttemptResult;
}
