import React, { useState } from 'react';
import { PencilLine } from 'lucide-react';
import type {
  ExamAnswers,
  OptionKey,
  Question,
  QuestionAnswer,
} from '../types/quiz';
import { ExamIllustration } from './ExamIllustrations';
import { GeometryDrawer } from './GeometryDrawer';

interface QuestionRendererProps {
  question: Question;
  answer: QuestionAnswer | undefined;
  onChange: (questionId: string, answer: QuestionAnswer) => void;
}

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  answer,
  onChange,
}) => {
  const [showScratchpad, setShowScratchpad] = useState(false);

  const renderBody = () => {
    switch (question.kind) {
      case 'multiple-choice': {
        const selected = answer?.kind === 'multiple-choice' ? answer.selected : undefined;
        return (
          <div className="mc-options-grid">
            {question.options.map((opt) => {
              const isSelected = selected === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={`mc-option-btn ${isSelected ? 'is-selected' : ''}`}
                  onClick={() =>
                    onChange(question.id, {
                      kind: 'multiple-choice',
                      selected: opt.key as OptionKey,
                    })
                  }
                >
                  <span className="mc-option-key">{opt.key}</span>
                  <span className="mc-option-text">{opt.text}</span>
                </button>
              );
            })}
          </div>
        );
      }

      case 'arithmetic-group': {
        const itemsMap = answer?.kind === 'arithmetic-group' ? answer.items : {};
        return (
          <div className="arithmetic-grid">
            {question.items.map((item) => {
              const current = itemsMap[item.id] ?? { result: '', remainder: '' };
              const updateItem = (patch: Partial<{ result: string; remainder: string }>) => {
                onChange(question.id, {
                  kind: 'arithmetic-group',
                  items: {
                    ...itemsMap,
                    [item.id]: { ...current, ...patch },
                  },
                });
              };
              return (
                <div key={item.id} className="arithmetic-card">
                  <div className="arithmetic-expr">
                    {item.label && <span className="item-prefix">{item.label}</span>}
                    <span className="math-text">{item.expression}</span>
                  </div>
                  <div className="arithmetic-inputs">
                    <span className="eq-sign">=</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      className="quiz-input input-md"
                      placeholder="Kết quả"
                      aria-label={`Kết quả ${item.expression}`}
                      value={current.result}
                      onChange={(e) => updateItem({ result: e.target.value })}
                    />
                    {item.isDivision && (
                      <div className="remainder-wrap">
                        <span className="remainder-label">dư</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          className="quiz-input input-xs"
                          placeholder="0"
                          aria-label={`Số dư ${item.expression}`}
                          value={current.remainder ?? ''}
                          onChange={(e) => updateItem({ remainder: e.target.value })}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'fill-blank-group': {
        const blanksMap = answer?.kind === 'fill-blank-group' ? answer.blanks : {};
        return (
          <div className="fill-blank-list">
            {question.items.map((item) => (
              <div key={item.id} className="fill-blank-row">
                {item.label && <span className="item-prefix">{item.label}</span>}
                <div className="fill-blank-sentence">
                  {item.parts.map((part, idx) => {
                    if (typeof part === 'string') {
                      return <span key={idx}>{part}</span>;
                    }
                    const widthClass =
                      part.width === 'sm'
                        ? 'input-sm'
                        : part.width === 'lg'
                        ? 'input-lg'
                        : 'input-md';
                    return (
                      <input
                        key={part.blankId}
                        type="text"
                        className={`quiz-input inline-input ${widthClass}`}
                        placeholder={part.placeholder ?? '...'}
                        value={blanksMap[part.blankId] ?? ''}
                        onChange={(e) =>
                          onChange(question.id, {
                            kind: 'fill-blank-group',
                            blanks: {
                              ...blanksMap,
                              [part.blankId]: e.target.value,
                            },
                          })
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        );
      }

      case 'comparison-group': {
        const itemsMap = answer?.kind === 'comparison-group' ? answer.items : {};
        const signs: Array<'>' | '<' | '='> = ['>', '<', '='];
        return (
          <div className="comparison-grid">
            {question.items.map((item) => {
              const currentSign = itemsMap[item.id] ?? '';
              return (
                <div key={item.id} className="comparison-row">
                  <span className="comp-side comp-left">{item.left}</span>
                  <div className="comp-buttons" role="group" aria-label={`So sánh ${item.left} và ${item.right}`}>
                    {signs.map((sign) => (
                      <button
                        key={sign}
                        type="button"
                        className={`sign-btn ${currentSign === sign ? 'is-selected' : ''}`}
                        onClick={() =>
                          onChange(question.id, {
                            kind: 'comparison-group',
                            items: { ...itemsMap, [item.id]: sign },
                          })
                        }
                      >
                        {sign}
                      </button>
                    ))}
                  </div>
                  <span className="comp-side comp-right">{item.right}</span>
                </div>
              );
            })}
          </div>
        );
      }

      case 'true-false-group': {
        const itemsMap = answer?.kind === 'true-false-group' ? answer.items : {};
        return (
          <div className="tf-list">
            {question.items.map((item) => {
              const current = itemsMap[item.id] ?? '';
              return (
                <div key={item.id} className="tf-row">
                  <span className="tf-statement">{item.statement}</span>
                  <div className="tf-buttons">
                    {(['Đ', 'S'] as const).map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`tf-btn ${current === val ? 'is-selected' : ''}`}
                        onClick={() =>
                          onChange(question.id, {
                            kind: 'true-false-group',
                            items: { ...itemsMap, [item.id]: val },
                          })
                        }
                      >
                        {val === 'Đ' ? 'Đúng (Đ)' : 'Sai (S)'}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'expression-group': {
        const currentAns =
          answer?.kind === 'expression-group'
            ? answer
            : { kind: 'expression-group' as const, items: {}, scratchpad: {} };
        return (
          <div className="expression-list">
            {question.items.map((item) => (
              <div key={item.id} className="expression-card">
                <div className="expression-top">
                  <div className="expression-prompt">
                    {item.label && <span className="item-prefix">{item.label}</span>}
                    <span className="math-text">{item.prompt}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost-sm"
                    onClick={() => setShowScratchpad((v) => !v)}
                  >
                    <PencilLine size={14} /> {showScratchpad ? 'Ẩn nháp' : 'Giấy nháp'}
                  </button>
                </div>

                {showScratchpad && (
                  <textarea
                    className="scratchpad-box"
                    rows={2}
                    placeholder="Ghi các bước tính nháp ở đây (không bắt buộc)..."
                    value={currentAns.scratchpad?.[item.id] ?? ''}
                    onChange={(e) =>
                      onChange(question.id, {
                        kind: 'expression-group',
                        items: currentAns.items,
                        scratchpad: {
                          ...currentAns.scratchpad,
                          [item.id]: e.target.value,
                        },
                      })
                    }
                  />
                )}

                <div className="expression-answer-row">
                  <span className="answer-prefix">{item.answerPrefix ?? '='}</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="quiz-input input-md"
                    placeholder="Nhập đáp số"
                    value={currentAns.items[item.id] ?? ''}
                    onChange={(e) =>
                      onChange(question.id, {
                        kind: 'expression-group',
                        items: {
                          ...currentAns.items,
                          [item.id]: e.target.value,
                        },
                        scratchpad: currentAns.scratchpad,
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        );
      }

      case 'word-problem': {
        const currentAns =
          answer?.kind === 'word-problem'
            ? answer
            : { kind: 'word-problem' as const, fields: {}, scratchpad: '' };
        return (
          <div className="word-problem-wrap">
            <div className="scratchpad-toggle-row">
              <button
                type="button"
                className="btn-ghost-sm"
                onClick={() => setShowScratchpad((v) => !v)}
              >
                <PencilLine size={14} />{' '}
                {showScratchpad ? 'Ẩn bài giải nháp' : 'Mở bài giải nháp'}
              </button>
            </div>
            {showScratchpad && (
              <textarea
                className="scratchpad-box"
                rows={4}
                placeholder="Em có thể viết lời giải và phép tính nháp tại đây trước khi điền đáp số..."
                value={currentAns.scratchpad ?? ''}
                onChange={(e) =>
                  onChange(question.id, {
                    kind: 'word-problem',
                    fields: currentAns.fields,
                    scratchpad: e.target.value,
                  })
                }
              />
            )}
            <div className="word-fields-grid">
              {question.fields.map((field) => (
                <div key={field.id} className="word-field-item">
                  <label className="word-field-label" htmlFor={`${question.id}-${field.id}`}>
                    {field.label}:
                  </label>
                  <div className="word-field-input-wrap">
                    <input
                      id={`${question.id}-${field.id}`}
                      type="text"
                      inputMode="numeric"
                      className="quiz-input input-md"
                      placeholder="Nhập số"
                      value={currentAns.fields[field.id] ?? ''}
                      onChange={(e) =>
                        onChange(question.id, {
                          kind: 'word-problem',
                          fields: {
                            ...currentAns.fields,
                            [field.id]: e.target.value,
                          },
                          scratchpad: currentAns.scratchpad,
                        })
                      }
                    />
                    {field.unit && <span className="unit-badge">{field.unit}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'geometry-select': {
        const itemsMap = answer?.kind === 'geometry-select' ? answer.items : {};
        return (
          <div className="geo-select-list">
            {question.items.map((item) => {
              const selected = itemsMap[item.id] ?? [];
              const toggle = (opt: string) => {
                let next: string[];
                if (item.type === 'single') {
                  next = [opt];
                } else {
                  next = selected.includes(opt)
                    ? selected.filter((v) => v !== opt)
                    : [...selected, opt];
                }
                onChange(question.id, {
                  kind: 'geometry-select',
                  items: { ...itemsMap, [item.id]: next },
                });
              };

              return (
                <div key={item.id} className="geo-select-block">
                  <p className="geo-select-label">{item.label}</p>
                  <div className="geo-select-options">
                    {item.options.map((opt) => {
                      const active = selected.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`geo-opt-btn ${active ? 'is-selected' : ''}`}
                          onClick={() => toggle(opt)}
                        >
                          <span className={`geo-check ${item.type === 'single' ? 'is-radio' : ''}`}>
                            {active ? '✓' : ''}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'geometry-draw': {
        const linesMap = answer?.kind === 'geometry-draw' ? answer.lines : {};
        return (
          <div className="geo-draw-list">
            {question.tasks.map((task) => (
              <GeometryDrawer
                key={task.id}
                task={task}
                value={linesMap[task.id] ?? null}
                onChange={(line) =>
                  onChange(question.id, {
                    kind: 'geometry-draw',
                    lines: { ...linesMap, [task.id]: line },
                  })
                }
              />
            ))}
          </div>
        );
      }
    }
  };

  return (
    <article id={`q-${question.id}`} className="question-card">
      <div className="question-header">
        <div className="question-badge-group">
          <span className="question-number">{question.numberLabel}</span>
          <span className="question-points">{question.points.toFixed(1).replace('.', ',')} điểm</span>
        </div>
      </div>

      <p className="question-prompt">{question.prompt}</p>

      {question.illustrationId && (
        <div className="question-illustration">
          <ExamIllustration id={question.illustrationId} />
        </div>
      )}

      <div className="question-body">{renderBody()}</div>
    </article>
  );
};

export type QuestionChangeHandler = (
  questionId: string,
  answer: QuestionAnswer,
  allAnswers?: ExamAnswers
) => void;
