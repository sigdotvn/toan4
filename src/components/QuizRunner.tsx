import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Pause,
  Play,
  Send,
  AlertTriangle,
  Infinity as InfinityIcon,
} from 'lucide-react';
import type { Exam, ExamAnswers, QuestionAnswer } from '../types/quiz';
import { isQuestionAnswered } from '../utils/grader';
import { QuestionRenderer } from './QuestionRenderer';

interface QuizRunnerProps {
  exam: Exam;
  onExit: () => void;
  onSubmit: (answers: ExamAnswers, elapsedSeconds: number) => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  exam,
  onExit,
  onSubmit,
}) => {
  const totalLimitSeconds = exam.durationMinutes * 60;
  const [answers, setAnswers] = useState<ExamAnswers>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [untimedMode, setUntimedMode] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const elapsedRef = useRef(elapsedSeconds);
  elapsedRef.current = elapsedSeconds;
  const submittedRef = useRef(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (!untimedMode && next >= totalLimitSeconds && !submittedRef.current) {
          submittedRef.current = true;
          window.clearInterval(timer);
          onSubmit(answersRef.current, next);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPaused, untimedMode, totalLimitSeconds, onSubmit]);

  const remainingSeconds = Math.max(0, totalLimitSeconds - elapsedSeconds);
  const isUrgent = !untimedMode && remainingSeconds <= 300;

  const answeredMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const q of exam.questions) {
      map[q.id] = isQuestionAnswered(q, answers[q.id]);
    }
    return map;
  }, [exam.questions, answers]);

  const answeredCount = Object.values(answeredMap).filter(Boolean).length;
  const totalCount = exam.questions.length;
  const unansweredCount = totalCount - answeredCount;

  const tracNghiemQuestions = exam.questions.filter(
    (q) => q.part === 'trac-nghiem'
  );
  const tuLuanQuestions = exam.questions.filter((q) => q.part === 'tu-luan');

  const handleAnswerChange = (questionId: string, ans: QuestionAnswer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: ans }));
  };

  const scrollToQuestion = (questionId: string) => {
    const el = document.getElementById(`q-${questionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const confirmAndSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setShowSubmitModal(false);
    onSubmit(answers, elapsedRef.current);
  };

  const handleExitClick = () => {
    if (answeredCount > 0) {
      setShowExitModal(true);
    } else {
      onExit();
    }
  };

  return (
    <div className="runner-page">
      {/* Sticky Top Bar */}
      <header className="runner-topbar">
        <div className="runner-topbar-inner">
          <div className="runner-left">
            <button
              type="button"
              className="btn-ghost"
              onClick={handleExitClick}
            >
              <ArrowLeft size={18} /> Thoát
            </button>
            <div className="runner-title-wrap">
              <h1>{exam.title}</h1>
              <span className="runner-progress-text">
                Đã làm {answeredCount}/{totalCount} câu
              </span>
            </div>
          </div>

          <div className="runner-right">
            <div className={`timer-box ${isUrgent ? 'is-urgent' : ''}`}>
              {untimedMode ? (
                <>
                  <InfinityIcon size={17} />
                  <span>{formatTime(elapsedSeconds)} (Tự do)</span>
                </>
              ) : (
                <>
                  <Clock size={17} />
                  <span>{formatTime(remainingSeconds)}</span>
                </>
              )}
            </div>

            <button
              type="button"
              className="btn-ghost-sm"
              onClick={() => setIsPaused((p) => !p)}
              title={isPaused ? 'Tiếp tục tính giờ' : 'Tạm dừng đồng hồ'}
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}
              <span className="hide-mobile">{isPaused ? 'Tiếp tục' : 'Tạm dừng'}</span>
            </button>

            <button
              type="button"
              className="btn-ghost-sm hide-mobile"
              onClick={() => setUntimedMode((u) => !u)}
              title="Bật/tắt chế độ luyện tập không giới hạn thời gian"
            >
              {untimedMode ? 'Bật 40 phút' : 'Không giới hạn'}
            </button>

            <button
              type="button"
              className="btn-submit"
              onClick={() => setShowSubmitModal(true)}
            >
              <Send size={16} /> Nộp bài
            </button>
          </div>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${(answeredCount / totalCount) * 100}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="runner-layout">
        <main className="runner-questions">
          <section className="exam-section">
            <div className="section-banner banner-blue">
              <h2>I. PHẦN TRẮC NGHIỆM (3,0 điểm)</h2>
              <p>Chọn đáp án đúng nhất cho mỗi câu hỏi dưới đây.</p>
            </div>
            <div className="questions-stack">
              {tracNghiemQuestions.map((q) => (
                <QuestionRenderer
                  key={q.id}
                  question={q}
                  answer={answers[q.id]}
                  onChange={handleAnswerChange}
                />
              ))}
            </div>
          </section>

          <section className="exam-section">
            <div className="section-banner banner-amber">
              <h2>II. PHẦN TỰ LUẬN (7,0 điểm)</h2>
              <p>Tính toán cẩn thận vào vở nháp rồi nhập đáp số hoặc hoàn thành bài vẽ bên dưới.</p>
            </div>
            <div className="questions-stack">
              {tuLuanQuestions.map((q) => (
                <QuestionRenderer
                  key={q.id}
                  question={q}
                  answer={answers[q.id]}
                  onChange={handleAnswerChange}
                />
              ))}
            </div>
          </section>

          <div className="bottom-submit-bar">
            <p>
              Bạn đã hoàn thành <strong>{answeredCount}/{totalCount}</strong> câu hỏi.
            </p>
            <button
              type="button"
              className="btn-submit btn-submit-lg"
              onClick={() => setShowSubmitModal(true)}
            >
              <Send size={18} /> Nộp bài & Chấm điểm
            </button>
          </div>
        </main>

        {/* Sticky Navigator */}
        <aside className="runner-sidebar">
          <div className="navigator-card">
            <h3>Danh sách câu hỏi</h3>

            <div className="nav-group">
              <span className="nav-group-label">I. Trắc nghiệm</span>
              <div className="nav-dots">
                {tracNghiemQuestions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    className={`nav-dot ${answeredMap[q.id] ? 'is-done' : ''}`}
                    onClick={() => scrollToQuestion(q.id)}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="nav-group">
              <span className="nav-group-label">II. Tự luận</span>
              <div className="nav-dots">
                {tuLuanQuestions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    className={`nav-dot ${answeredMap[q.id] ? 'is-done' : ''}`}
                    onClick={() => scrollToQuestion(q.id)}
                  >
                    TL{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="nav-legend">
              <span>
                <i className="dot-sample is-done" /> Đã làm ({answeredCount})
              </span>
              <span>
                <i className="dot-sample" /> Chưa làm ({unansweredCount})
              </span>
            </div>

            <button
              type="button"
              className="btn-submit w-full"
              onClick={() => setShowSubmitModal(true)}
            >
              <Send size={16} /> Nộp bài ngay
            </button>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-icon">
              <AlertTriangle size={28} />
            </div>
            <h3>Xác nhận nộp bài?</h3>
            {unansweredCount > 0 ? (
              <p>
                Em mới làm <strong>{answeredCount}/{totalCount}</strong> câu, vẫn còn{' '}
                <strong className="text-danger">{unansweredCount} câu chưa làm</strong>. Em có chắc muốn nộp bài để chấm điểm ngay không?
              </p>
            ) : (
              <p>
                Tuyệt vời! Em đã hoàn thành cả <strong>{totalCount}/{totalCount}</strong> câu hỏi. Hãy bấm Nộp bài để xem kết quả nhé!
              </p>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowSubmitModal(false)}
              >
                Quay lại kiểm tra
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={confirmAndSubmit}
              >
                Nộp bài & Chấm điểm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <h3>Thoát khỏi bài làm?</h3>
            <p>
              Bài làm hiện tại của em chưa được nộp và sẽ không được lưu lại. Em có muốn quay lại chọn đề khác không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowExitModal(false)}
              >
                Tiếp tục làm bài
              </button>
              <button type="button" className="btn-danger" onClick={onExit}>
                Thoát bài làm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
