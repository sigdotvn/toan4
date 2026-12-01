import { exam01 } from './exams/exam01';
import { exam02 } from './exams/exam02';
import { exam03 } from './exams/exam03';
import { exam04 } from './exams/exam04';
import { exam05 } from './exams/exam05';
import { exam06 } from './exams/exam06';
import { exam07 } from './exams/exam07';
import { exam08 } from './exams/exam08';
import { exam09 } from './exams/exam09';
import { exam10 } from './exams/exam10';
import type { Exam } from '../types/quiz';

export const ALL_EXAMS: Exam[] = [
  exam01,
  exam02,
  exam03,
  exam04,
  exam05,
  exam06,
  exam07,
  exam08,
  exam09,
  exam10,
];

export function getExamById(id: string): Exam | undefined {
  return ALL_EXAMS.find((e) => e.id === id);
}
