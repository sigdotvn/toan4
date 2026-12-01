import { describe, expect, it } from 'vitest';
import { ALL_EXAMS } from '../data';
import {
  gradeExam,
  isGeometryLineCorrect,
  isQuestionAnswered,
  normalizeAnswerText,
} from './grader';
import type { ExamAnswers, GeometryDrawTask, QuestionAnswer } from '../types/quiz';

describe('normalizeAnswerText', () => {
  it('strips spaces and thousand separators in Vietnamese numbers', () => {
    expect(normalizeAnswerText('28 510')).toBe('28510');
    expect(normalizeAnswerText('28.510')).toBe('28510');
    expect(normalizeAnswerText('28,510')).toBe('28510');
    expect(normalizeAnswerText('00508')).toBe('508');
    expect(normalizeAnswerText('0')).toBe('0');
  });

  it('strips trailing unit words when user types units in numeric field', () => {
    expect(normalizeAnswerText('28 510 kg')).toBe('28510');
    expect(normalizeAnswerText('13 000 đồng')).toBe('13000');
    expect(normalizeAnswerText('81 m²')).toBe('81');
  });
});

describe('10 Exam data integrity', () => {
  it('contains all 10 exams numbered 1 to 10', () => {
    expect(ALL_EXAMS).toHaveLength(10);
    ALL_EXAMS.forEach((exam, idx) => {
      expect(exam.number).toBe(idx + 1);
      expect(exam.durationMinutes).toBe(40);
    });
  });

  it('every exam sums to exactly 10.0 points (3.0 Trắc nghiệm + 7.0 Tự luận)', () => {
    for (const exam of ALL_EXAMS) {
      const tnPts = exam.questions
        .filter((q) => q.part === 'trac-nghiem')
        .reduce((s, q) => s + q.points, 0);
      const tlPts = exam.questions
        .filter((q) => q.part === 'tu-luan')
        .reduce((s, q) => s + q.points, 0);
      expect(Math.round(tnPts * 100) / 100).toBe(3);
      expect(Math.round(tlPts * 100) / 100).toBe(7);
      expect(exam.questions.every((q) => q.solutionSteps.length > 0)).toBe(true);
    }
  });
});

describe('gradeExam', () => {
  it('gives 10/10 when all answers match including remainders, formatted numbers, and token sets', () => {
    const exam1 = ALL_EXAMS[0];
    const answers: ExamAnswers = {
      'de1-tn-1': { kind: 'multiple-choice', selected: 'A' },
      'de1-tn-2': { kind: 'multiple-choice', selected: 'B' },
      'de1-tn-3': { kind: 'multiple-choice', selected: 'D' },
      'de1-tn-4': { kind: 'multiple-choice', selected: 'B' },
      'de1-tn-5': { kind: 'multiple-choice', selected: 'C' },
      'de1-tn-6': { kind: 'multiple-choice', selected: 'D' },
      'de1-tl-1': {
        kind: 'arithmetic-group',
        items: {
          a: { result: '971 461' },
          b: { result: '223.892' },
          c: { result: '48872' },
          d: { result: '17 031', remainder: '3' },
        },
      },
      'de1-tl-2': {
        kind: 'fill-blank-group',
        blanks: { a1: '1950', b1: '65', b2: '28', c1: '492', d1: '52 900' },
      },
      'de1-tl-3': {
        kind: 'expression-group',
        items: { a: '64 000', b: '16 000' },
      },
      'de1-tl-4': {
        kind: 'word-problem',
        fields: { vo: '13 000', hopbut: '51 000' },
      },
      'de1-tl-5': {
        kind: 'fill-blank-group',
        blanks: { nhon: '18', tu: '12' },
      },
    };

    const result = gradeExam(exam1, answers, 950);
    expect(result.totalScore).toBe(10);
    expect(result.tracNghiemScore).toBe(3);
    expect(result.tuLuanScore).toBe(7);
    expect(result.correctCount).toBe(exam1.questions.length);
  });

  it('awards partial credit for partially correct multi-item questions', () => {
    const exam1 = ALL_EXAMS[0];
    const answers: ExamAnswers = {
      'de1-tl-1': {
        kind: 'arithmetic-group',
        items: {
          a: { result: '971461' }, // right
          b: { result: '223892' }, // right
          c: { result: '11111' },  // wrong
          d: { result: '17031', remainder: '2' }, // wrong remainder
        },
      },
    };
    const result = gradeExam(exam1, answers, 120);
    const tl1 = result.questionResults.find((r) => r.questionId === 'de1-tl-1');
    expect(tl1?.status).toBe('partial');
    expect(tl1?.earnedPoints).toBe(1); // 2/4 * 2.0 = 1.0
  });

  it('supports token-set matching in arbitrary order for geometry line names (Đề 8 Câu 4)', () => {
    const exam8 = ALL_EXAMS[7];
    const answers: ExamAnswers = {
      'de8-tl-4': {
        kind: 'fill-blank-group',
        blanks: {
          p1: 'CD, MN',
          p2: 'BC và DA',
        },
      },
    };
    const result = gradeExam(exam8, answers, 100);
    const tl4 = result.questionResults.find((r) => r.questionId === 'de8-tl-4');
    expect(tl4?.status).toBe('correct');
    expect(tl4?.earnedPoints).toBe(2);
  });

  it('validates geometry drawing for perpendicular and parallel lines (Đề 2 Câu 5)', () => {
    const perpTask: GeometryDrawTask = {
      id: 'perp',
      label: 'a)',
      relation: 'perpendicular',
      pointX: { x: 160, y: 60 },
      baseLine: { x1: 60, y1: 160, x2: 260, y2: 160, labelA: 'A', labelB: 'B' },
      drawnLineLabels: ['D', 'C'],
    };
    const paraTask: GeometryDrawTask = {
      id: 'para',
      label: 'b)',
      relation: 'parallel',
      pointX: { x: 180, y: 60 },
      baseLine: { x1: 60, y1: 160, x2: 260, y2: 160, labelA: 'M', labelB: 'N' },
      drawnLineLabels: ['P', 'Q'],
    };

    expect(
      isGeometryLineCorrect(perpTask, { x1: 160, y1: 60, x2: 160, y2: 180 }).valid
    ).toBe(true);
    expect(
      isGeometryLineCorrect(perpTask, { x1: 100, y1: 60, x2: 220, y2: 60 }).valid
    ).toBe(false);
    expect(
      isGeometryLineCorrect(paraTask, { x1: 80, y1: 60, x2: 240, y2: 60 }).valid
    ).toBe(true);
    expect(
      isGeometryLineCorrect(paraTask, { x1: 80, y1: 100, x2: 240, y2: 100 }).valid
    ).toBe(false);
  });

  it('tracks answered state accurately', () => {
    const exam1 = ALL_EXAMS[0];
    const q1 = exam1.questions[0];
    expect(isQuestionAnswered(q1, undefined)).toBe(false);
    const ans: QuestionAnswer = { kind: 'multiple-choice', selected: 'A' };
    expect(isQuestionAnswered(q1, ans)).toBe(true);
  });
});
