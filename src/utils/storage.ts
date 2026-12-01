import type { ExamAttemptResult, ExamProgressSummary } from '../types/quiz';

const STORAGE_KEY = 'toan4_kntt_quiz_progress_v1';

export type ProgressMap = Record<string, ExamProgressSummary>;

export function loadProgressMap(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveAttemptResult(result: ExamAttemptResult): ProgressMap {
  const map = loadProgressMap();
  const prev = map[result.examId];
  const updated: ExamProgressSummary = {
    examId: result.examId,
    attemptsCount: (prev?.attemptsCount ?? 0) + 1,
    bestScore: prev ? Math.max(prev.bestScore, result.totalScore) : result.totalScore,
    lastScore: result.totalScore,
    lastAttemptAt: result.submittedAt,
    lastAttempt: result,
  };
  const nextMap = { ...map, [result.examId]: updated };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap));
  } catch {
    // Ignore storage quota errors
  }
  return nextMap;
}

export function clearAllProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
