import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  RotateCcw,
  Lightbulb,
  Trophy,
} from 'lucide-react';
import type { Exam, ExamAttemptResult, Question } from '../types/quiz';
import { ExamIllustration } from './ExamIllustrations';
import { GeometryDrawer } from './GeometryDrawer';

interface QuizResultProps {
  exam: Exam;
  result: ExamAttemptResult;
  onRetry: () => void;
  onBackToSelector: () => void;
}

function getRankInfo(score: number): { label: string; colorClass: string; message: string } {
  if (score >= 9) {
    return {
      label: 'Xuất sắc',
      colorClass: 'rank-excellent',
      message: 'Tuyệt vời! Em nắm rất chắc kiến thức Toán lớp 4.',
    };
  }
  if (score >= 8) {
    return {
      label: 'Giỏi',
      colorClass: 'rank-good',
      message: 'Làm bài rất tốt! Chỉ cần cẩn thận thêm một chút là đạt điểm tối đa.',
    };
  }
  if (score >= 6.5) {
    return {
      label: 'Khá',
      colorClass: 'rank-fair',
      message: 'Khá tốt! Em hãy xem lại các câu sai bên dưới để rút kinh nghiệm nhé.',
    };
  }
  if (score >= 5) {
    return {
      label: 'Đạt',
      colorClass: 'rank-pass',
      message: 'Em đã đạt yêu cầu, hãy luyện thêm các dạng bài chưa đúng bên dưới.',
    };
  }
  return {
    label: 'Cần cố gắng',
    colorClass: 'rank-try',
    message: 'Đừng nản nhé! Hãy đọc kĩ lời giải chi tiết từng câu rồi làm lại đề này.',
  };
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins} phút ${String(secs).padStart(2, '0')} giây`;
}

export const QuizResult: React.FC<QuizResultProps> = ({
  exam,
  result,
  onRetry,
  onBackToSelector,
}) => {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const rank = getRankInfo(result.totalScore);

  const questionMap = new Map<string, Question>();
  for (const q of exam.questions) {
    questionMap.set(q.id, q);
  }

  const displayedResults = result.questionResults.filter((qr) => {
    if (reviewFilter === 'wrong') {
      return qr.status !== 'correct';
    }
    return true;
  });

  return (
    <div className="result-page">
      <div className="result-top-nav">
        <button type="button" className="btn-ghost" onClick={onBackToSelector}>
          <ArrowLeft size={18} /> Quay về danh sách đề
        </button>
      </div>

      {/* Score Summary Card */}
      <section className={`score-summary-card ${rank.colorClass}`}>
        <div className="score-circle-area">
          <div className="score-badge-icon">
            <Trophy size={26} />
          </div>
          <div className="score-big">
            <span className="score-number">
              {result.totalScore.toFixed(2).replace(/\.00$/, '')}
            </span>
            <span className="score-denom">/ {result.maxScore} điểm</span>
          </div>
          <span className="rank-pill">{rank.label}</span>
        </div>

        <div className="score-details-area">
          <h1>Kết quả: {exam.title}</h1>
          <p className="rank-message">{rank.message}</p>

          <div className="score-breakdown-grid">
            <div className="breakdown-item">
              <span>I. Trắc nghiệm</span>
              <strong>
                {result.tracNghiemScore.toFixed(2).replace(/\.00$/, '')} / {result.tracNghiemMax} đ
              </strong>
            </div>
            <div className="breakdown-item">
              <span>II. Tự luận</span>
              <strong>
                {result.tuLuanScore.toFixed(2).replace(/\.00$/, '')} / {result.tuLuanMax} đ
              </strong>
            </div>
            <div className="breakdown-item">
              <span>
                <Clock size={14} /> Thời gian làm
              </span>
              <strong>{formatDuration(result.elapsedSeconds)}</strong>
            </div>
          </div>

          <div className="status-counts-row">
            <span className="count-chip is-correct">
              <CheckCircle2 size={15} /> Đúng: {result.correctCount}
            </span>
            {result.partialCount > 0 && (
              <span className="count-chip is-partial">
                <MinusCircle size={15} /> Đúng 1 phần: {result.partialCount}
              </span>
            )}
            <span className="count-chip is-wrong">
              <XCircle size={15} /> Sai: {result.incorrectCount}
            </span>
            {result.unansweredCount > 0 && (
              <span className="count-chip is-empty">
                Bỏ trống: {result.unansweredCount}
              </span>
            )}
          </div>

          <div className="result-actions">
            <button type="button" className="btn-primary" onClick={onRetry}>
              <RotateCcw size={16} /> Làm lại đề này
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onBackToSelector}
            >
              Chọn đề khác
            </button>
          </div>
        </div>
      </section>

      {/* Review Filter Bar */}
      <section className="review-header-row">
        <h2>Chi tiết bài làm & Lời giải</h2>
        <div className="filter-tabs">
          <button
            type="button"
            className={`filter-tab ${reviewFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setReviewFilter('all')}
          >
            Tất cả ({result.questionResults.length})
          </button>
          <button
            type="button"
            className={`filter-tab ${reviewFilter === 'wrong' ? 'is-active' : ''}`}
            onClick={() => setReviewFilter('wrong')}
          >
            Cần xem lại ({result.questionResults.length - result.correctCount})
          </button>
        </div>
      </section>

      {/* Question Review Cards */}
      <section className="review-list">
        {displayedResults.map((qr) => {
          const question = questionMap.get(qr.questionId);
          if (!question) return null;

          const userAnswer = result.answers[question.id];
          const statusLabel =
            qr.status === 'correct'
              ? 'Đúng'
              : qr.status === 'partial'
              ? 'Đúng một phần'
              : qr.status === 'unanswered'
              ? 'Chưa làm'
              : 'Chưa đúng';

          return (
            <article key={qr.questionId} className={`review-card status-${qr.status}`}>
              <div className="review-card-head">
                <div className="review-title-left">
                  <span className="part-tag">
                    {qr.part === 'trac-nghiem' ? 'Trắc nghiệm' : 'Tự luận'}
                  </span>
                  <strong>{qr.numberLabel}</strong>
                </div>
                <div className="review-title-right">
                  <span className={`status-badge status-${qr.status}`}>
                    {statusLabel}
                  </span>
                  <span className="points-earned">
                    +{qr.earnedPoints.toFixed(2).replace(/\.00$/, '')} / {qr.maxPoints.toFixed(1)} đ
                  </span>
                </div>
              </div>

              <p className="review-prompt">{question.prompt}</p>

              {question.illustrationId && (
                <div className="question-illustration">
                  <ExamIllustration id={question.illustrationId} />
                </div>
              )}

              {question.kind === 'geometry-draw' &&
                userAnswer?.kind === 'geometry-draw' && (
                  <div className="geo-draw-list review-geo">
                    {question.tasks.map((task) => (
                      <GeometryDrawer
                        key={task.id}
                        task={task}
                        value={userAnswer.lines[task.id] ?? null}
                        disabled
                        onChange={() => {}}
                      />
                    ))}
                  </div>
                )}

              <div className="review-items-table">
                {qr.items.map((item) => (
                  <div
                    key={item.id}
                    className={`review-item-row ${item.isCorrect ? 'is-ok' : 'is-bad'}`}
                  >
                    <div className="review-item-label">{item.label}</div>
                    <div className="review-item-answers">
                      <span className="ans-col">
                        Bài làm:{' '}
                        <strong className={item.isCorrect ? 'text-ok' : 'text-bad'}>
                          {item.userAnswer}
                        </strong>
                      </span>
                      <span className="ans-col">
                        Đáp án đúng:{' '}
                        <strong className="text-ok">{item.correctAnswer}</strong>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-box">
                <div className="solution-title">
                  <Lightbulb size={16} /> Lời giải chi tiết
                </div>
                <ul>
                  {question.solutionSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}

        {displayedResults.length === 0 && (
          <div className="empty-state">
            <p>Xuất sắc! Không có câu nào làm sai trong đề này.</p>
          </div>
        )}
      </section>
    </div>
  );
};
