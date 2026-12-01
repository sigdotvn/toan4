import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { ALL_EXAMS } from './data';
import type { Exam, ExamAnswers, ExamAttemptResult } from './types/quiz';
import { gradeExam } from './utils/grader';
import {
  clearAllProgress,
  loadProgressMap,
  saveAttemptResult,
  type ProgressMap,
} from './utils/storage';
import { ExamSelector } from './components/ExamSelector';
import { QuizRunner } from './components/QuizRunner';
import { QuizResult } from './components/QuizResult';

type ScreenState =
  | { view: 'select' }
  | { view: 'quiz'; exam: Exam; runKey: number }
  | { view: 'result'; exam: Exam; result: ExamAttemptResult };

export function App() {
  const [screen, setScreen] = useState<ScreenState>({ view: 'select' });
  const [progressMap, setProgressMap] = useState<ProgressMap>(() =>
    loadProgressMap()
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = (exam: Exam) => {
    setScreen({ view: 'quiz', exam, runKey: Date.now() });
    scrollToTop();
  };

  const handleSubmitExam = (
    exam: Exam,
    answers: ExamAnswers,
    elapsedSeconds: number
  ) => {
    const result = gradeExam(exam, answers, elapsedSeconds);
    const updatedMap = saveAttemptResult(result);
    setProgressMap(updatedMap);
    setScreen({ view: 'result', exam, result });
    scrollToTop();
  };

  const handleViewLastResult = (exam: Exam, attempt: ExamAttemptResult) => {
    setScreen({ view: 'result', exam, result: attempt });
    scrollToTop();
  };

  const handleClearProgress = () => {
    clearAllProgress();
    setProgressMap({});
  };

  return (
    <div className="app-shell">
      {screen.view !== 'quiz' && (
        <header className="site-header">
          <div className="site-header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => setScreen({ view: 'select' })}
            >
              <span className="brand-icon">
                <GraduationCap size={22} />
              </span>
              <span className="brand-text">
                <strong>Toán Lớp 4</strong>
                <small>Kết nối tri thức • Ôn thi Học kì 1</small>
              </span>
            </button>

            <div className="header-flow-pills" aria-label="Quy trình làm bài">
              <span className={`flow-pill ${screen.view === 'select' ? 'is-active' : ''}`}>
                1. Chọn đề
              </span>
              <span className="flow-arrow">→</span>
              <span className="flow-pill">2. Làm bài</span>
              <span className="flow-arrow">→</span>
              <span className={`flow-pill ${screen.view === 'result' ? 'is-active' : ''}`}>
                3. Chấm điểm
              </span>
            </div>
          </div>
        </header>
      )}

      <div className="app-container">
        {screen.view === 'select' && (
          <ExamSelector
            exams={ALL_EXAMS}
            progressMap={progressMap}
            onStartExam={handleStartExam}
            onViewLastResult={handleViewLastResult}
            onClearProgress={handleClearProgress}
          />
        )}

        {screen.view === 'quiz' && (
          <QuizRunner
            key={screen.runKey}
            exam={screen.exam}
            onExit={() => {
              setScreen({ view: 'select' });
              scrollToTop();
            }}
            onSubmit={(answers, elapsed) =>
              handleSubmitExam(screen.exam, answers, elapsed)
            }
          />
        )}

        {screen.view === 'result' && (
          <QuizResult
            exam={screen.exam}
            result={screen.result}
            onRetry={() => handleStartExam(screen.exam)}
            onBackToSelector={() => {
              setScreen({ view: 'select' });
              scrollToTop();
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
