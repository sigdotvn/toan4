import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  Play,
  RotateCcw,
  Eye,
  Trash2,
  FileText,
} from 'lucide-react';
import type { Exam, ExamAttemptResult } from '../types/quiz';
import type { ProgressMap } from '../utils/storage';

interface ExamSelectorProps {
  exams: Exam[];
  progressMap: ProgressMap;
  onStartExam: (exam: Exam) => void;
  onViewLastResult: (exam: Exam, attempt: ExamAttemptResult) => void;
  onClearProgress: () => void;
}

type FilterMode = 'all' | 'todo' | 'done';

export const ExamSelector: React.FC<ExamSelectorProps> = ({
  exams,
  progressMap,
  onStartExam,
  onViewLastResult,
  onClearProgress,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const completedCount = exams.filter((e) => Boolean(progressMap[e.id])).length;
  const bestScores = exams
    .map((e) => progressMap[e.id]?.bestScore)
    .filter((s): s is number => typeof s === 'number');
  const avgBest =
    bestScores.length > 0
      ? (bestScores.reduce((a, b) => a + b, 0) / bestScores.length).toFixed(2)
      : '—';

  const filteredExams = exams.filter((exam) => {
    const done = Boolean(progressMap[exam.id]);
    if (filter === 'todo') return !done;
    if (filter === 'done') return done;
    return true;
  });

  return (
    <div className="selector-page">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-pill">
            <BookOpen size={16} /> Bộ sách Kết nối tri thức với cuộc sống
          </span>
          <h1>Luyện Đề Kiểm Tra Học Kì 1 – Toán Lớp 4</h1>
          <p>
            Chọn một đề thi bên dưới để làm bài trực tuyến gồm cả phần Trắc nghiệm và Tự luận,
            nộp bài và xem điểm kèm lời giải chi tiết ngay lập tức.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-box">
            <span className="stat-label">Đã hoàn thành</span>
            <strong className="stat-value">
              {completedCount} / {exams.length} đề
            </strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">Điểm TB cao nhất</span>
            <strong className="stat-value">{avgBest} / 10</strong>
          </div>
        </div>
      </section>

      <section className="toolbar-row">
        <div className="filter-tabs" role="tablist">
          <button
            type="button"
            className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tất cả ({exams.length})
          </button>
          <button
            type="button"
            className={`filter-tab ${filter === 'todo' ? 'is-active' : ''}`}
            onClick={() => setFilter('todo')}
          >
            Chưa làm ({exams.length - completedCount})
          </button>
          <button
            type="button"
            className={`filter-tab ${filter === 'done' ? 'is-active' : ''}`}
            onClick={() => setFilter('done')}
          >
            Đã làm ({completedCount})
          </button>
        </div>

        {completedCount > 0 && (
          <div className="clear-progress-wrap">
            {!confirmClear ? (
              <button
                type="button"
                className="btn-ghost-danger"
                onClick={() => setConfirmClear(true)}
              >
                <Trash2 size={15} /> Xóa lịch sử làm bài
              </button>
            ) : (
              <div className="confirm-inline">
                <span>Xóa toàn bộ điểm đã lưu?</span>
                <button
                  type="button"
                  className="btn-danger-sm"
                  onClick={() => {
                    onClearProgress();
                    setConfirmClear(false);
                  }}
                >
                  Xóa
                </button>
                <button
                  type="button"
                  className="btn-ghost-sm"
                  onClick={() => setConfirmClear(false)}
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="exams-grid">
        {filteredExams.map((exam) => {
          const progress = progressMap[exam.id];
          const tnCount = exam.questions.filter((q) => q.part === 'trac-nghiem').length;
          const tlCount = exam.questions.filter((q) => q.part === 'tu-luan').length;

          return (
            <div key={exam.id} className={`exam-card ${progress ? 'is-completed' : ''}`}>
              <div className="exam-card-top">
                <span className="exam-num-badge">Đề số {exam.number}</span>
                {progress ? (
                  <span className="score-pill">
                    <Award size={14} /> Cao nhất: {progress.bestScore.toFixed(2).replace(/\.00$/, '')}/10
                  </span>
                ) : (
                  <span className="status-pill-todo">Chưa làm</span>
                )}
              </div>

              <h2 className="exam-card-title">{exam.title}</h2>

              <div className="exam-meta">
                <span>
                  <FileText size={14} /> {tnCount} Trắc nghiệm • {tlCount} Tự luận
                </span>
                <span>
                  <Clock size={14} /> {exam.durationMinutes} phút
                </span>
              </div>

              <div className="exam-topics">
                {exam.topics.slice(0, 3).map((topic) => (
                  <span key={topic} className="topic-chip">
                    {topic}
                  </span>
                ))}
              </div>

              {progress && (
                <div className="last-attempt-info">
                  <CheckCircle2 size={14} />
                  <span>
                    Lần gần nhất: <strong>{progress.lastScore.toFixed(2).replace(/\.00$/, '')} điểm</strong> ({progress.attemptsCount} lượt làm)
                  </span>
                </div>
              )}

              <div className="exam-card-actions">
                <button
                  type="button"
                  className="btn-primary flex-1"
                  onClick={() => onStartExam(exam)}
                >
                  {progress ? (
                    <>
                      <RotateCcw size={16} /> Làm lại đề
                    </>
                  ) : (
                    <>
                      <Play size={16} /> Bắt đầu làm bài
                    </>
                  )}
                </button>

                {progress && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => onViewLastResult(exam, progress.lastAttempt)}
                    title="Xem lại kết quả lần gần nhất"
                  >
                    <Eye size={16} /> Xem kết quả
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredExams.length === 0 && (
          <div className="empty-state">
            <p>Không có đề nào trong mục này.</p>
          </div>
        )}
      </section>
    </div>
  );
};
