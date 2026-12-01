import type {
  Exam,
  ExamAnswers,
  ExamAttemptResult,
  Question,
  QuestionAnswer,
  QuestionGradeResult,
  ItemGradeDetail,
  DrawnLine,
  GeometryDrawTask,
} from '../types/quiz';

/**
 * Normalize a numeric or short text answer entered by a 4th grade student.
 * Strips whitespace, thousands separators (spaces, dots, commas), and optional trailing unit labels.
 */
export function normalizeAnswerText(raw: string): string {
  if (!raw) return '';
  let s = raw.trim().toLowerCase();
  // Remove common units if user accidentally typed them inside a numeric input
  s = s.replace(
    /\s*(đồng|vnd|kg|g|yến|tạ|tấn|mm²|cm²|dm²|m²|mm2|cm2|dm2|m2|mm|cm|dm|m|giây|phút|giờ|năm|thế kỉ|tuổi|con|cây|viên|góc|hình)$/i,
    ''
  );
  // Remove spaces, dots, commas used as thousand separators in whole numbers
  const noSep = s.replace(/[\s.,]+/g, '');
  if (/^\d+$/.test(noSep)) {
    // Strip leading zeros while keeping "0"
    return noSep.replace(/^0+(?=\d)/, '');
  }
  return s.replace(/\s+/g, ' ').trim();
}

export function normalizeGeometryTokens(raw: string): string[] {
  if (!raw) return [];
  return raw
    .toUpperCase()
    .replace(/(^|\s)(ĐƯỜNG THẲNG|CẠNH|ĐOẠN THẲNG|VÀ)(?=\s|$)/g, '$1,')
    .split(/[,;&]+/)
    .map((part) => part.replace(/\s+/g, '').trim())
    .filter(Boolean)
    .map((tok) => {
      // Canonicalize 2-letter line names: e.g. "DC" -> "CD"
      if (/^[A-Z]{2}$/.test(tok)) {
        return tok.split('').sort().join('');
      }
      return tok;
    })
    .sort();
}

export function checkSingleAnswer(
  rawUserInput: string,
  acceptedAnswers: string[],
  matchMode: 'exact' | 'token-set' = 'exact'
): boolean {
  if (!rawUserInput || !rawUserInput.trim()) return false;

  if (matchMode === 'token-set') {
    const userTokens = normalizeGeometryTokens(rawUserInput);
    if (userTokens.length === 0) return false;
    return acceptedAnswers.some((acc) => {
      const accTokens = normalizeGeometryTokens(acc);
      return (
        accTokens.length === userTokens.length &&
        accTokens.every((t, idx) => t === userTokens[idx])
      );
    });
  }

  const normalizedUser = normalizeAnswerText(rawUserInput);
  return acceptedAnswers.some(
    (acc) => normalizeAnswerText(acc) === normalizedUser
  );
}

export function isGeometryLineCorrect(
  task: GeometryDrawTask,
  line: DrawnLine | null | undefined
): { valid: boolean; passesThroughX: boolean; angleCorrect: boolean } {
  if (!line) {
    return { valid: false, passesThroughX: false, angleCorrect: false };
  }
  const dx = line.x2 - line.x1;
  const dy = line.y2 - line.y1;
  const len = Math.hypot(dx, dy);
  if (len < 12) {
    return { valid: false, passesThroughX: false, angleCorrect: false };
  }

  // Distance from pointX to the infinite line through (x1, y1) and (x2, y2)
  const distToX =
    Math.abs(
      dy * task.pointX.x - dx * task.pointX.y + line.x2 * line.y1 - line.y2 * line.x1
    ) / len;
  const passesThroughX = distToX <= 14;

  const bdx = task.baseLine.x2 - task.baseLine.x1;
  const bdy = task.baseLine.y2 - task.baseLine.y1;
  const blen = Math.hypot(bdx, bdy);
  if (blen === 0) {
    return { valid: false, passesThroughX, angleCorrect: false };
  }

  const toleranceSin = Math.sin((8 * Math.PI) / 180); // ±8 degrees tolerance
  let angleCorrect = false;
  if (task.relation === 'perpendicular') {
    const cosTheta = Math.abs(dx * bdx + dy * bdy) / (len * blen);
    angleCorrect = cosTheta <= toleranceSin;
  } else {
    const sinTheta = Math.abs(dx * bdy - dy * bdx) / (len * blen);
    angleCorrect = sinTheta <= toleranceSin;
  }

  return {
    valid: passesThroughX && angleCorrect,
    passesThroughX,
    angleCorrect,
  };
}

export function isQuestionAnswered(
  question: Question,
  answer: QuestionAnswer | undefined
): boolean {
  if (!answer) return false;

  switch (question.kind) {
    case 'multiple-choice':
      return answer.kind === 'multiple-choice' && Boolean(answer.selected);
    case 'arithmetic-group':
      if (answer.kind !== 'arithmetic-group') return false;
      return question.items.some((item) => {
        const val = answer.items[item.id];
        return Boolean(val && val.result.trim() !== '');
      });
    case 'fill-blank-group':
      if (answer.kind !== 'fill-blank-group') return false;
      return question.items.some((item) =>
        Object.keys(item.answers).some((bId) => Boolean(answer.blanks[bId]?.trim()))
      );
    case 'comparison-group':
      if (answer.kind !== 'comparison-group') return false;
      return question.items.some((item) => Boolean(answer.items[item.id]));
    case 'true-false-group':
      if (answer.kind !== 'true-false-group') return false;
      return question.items.some((item) => Boolean(answer.items[item.id]));
    case 'expression-group':
      if (answer.kind !== 'expression-group') return false;
      return question.items.some((item) => Boolean(answer.items[item.id]?.trim()));
    case 'word-problem':
      if (answer.kind !== 'word-problem') return false;
      return question.fields.some((f) => Boolean(answer.fields[f.id]?.trim()));
    case 'geometry-select':
      if (answer.kind !== 'geometry-select') return false;
      return question.items.some((item) => (answer.items[item.id]?.length ?? 0) > 0);
    case 'geometry-draw':
      if (answer.kind !== 'geometry-draw') return false;
      return question.tasks.some((task) => Boolean(answer.lines[task.id]));
  }
}

function roundPoints(val: number): number {
  return Math.round(val * 100) / 100;
}

export function gradeQuestion(
  question: Question,
  answer: QuestionAnswer | undefined
): QuestionGradeResult {
  const details: ItemGradeDetail[] = [];

  if (question.kind === 'multiple-choice') {
    const selected = answer?.kind === 'multiple-choice' ? answer.selected : undefined;
    const isCorrect = selected === question.correctOption;
    details.push({
      id: question.id,
      label: question.numberLabel,
      userAnswer: selected ?? 'Chưa chọn',
      correctAnswer: question.correctOption,
      isCorrect,
      isAnswered: Boolean(selected),
    });
  } else if (question.kind === 'arithmetic-group') {
    const itemsMap = answer?.kind === 'arithmetic-group' ? answer.items : {};
    for (const item of question.items) {
      const userVal = itemsMap[item.id];
      const userResStr = userVal?.result?.trim() ?? '';
      const userRemStr = userVal?.remainder?.trim() ?? '';
      const isAnswered = userResStr !== '';

      const expectedRem = item.remainder ?? 0;
      const resMatches =
        isAnswered &&
        normalizeAnswerText(userResStr) === String(item.quotient);
      const remMatches = item.isDivision
        ? (userRemStr === '' ? '0' : normalizeAnswerText(userRemStr)) ===
          String(expectedRem)
        : true;

      const isCorrect = resMatches && remMatches;
      const formatExpected =
        item.isDivision && expectedRem > 0
          ? `${item.quotient.toLocaleString('vi-VN')} (dư ${expectedRem})`
          : item.quotient.toLocaleString('vi-VN');
      const formatUser = !isAnswered
        ? 'Chưa làm'
        : item.isDivision && userRemStr !== '' && userRemStr !== '0'
        ? `${userResStr} (dư ${userRemStr})`
        : userResStr;

      details.push({
        id: item.id,
        label: item.label ? `${item.label} ${item.expression}` : item.expression,
        userAnswer: formatUser,
        correctAnswer: formatExpected,
        isCorrect,
        isAnswered,
      });
    }
  } else if (question.kind === 'fill-blank-group') {
    const blanksMap = answer?.kind === 'fill-blank-group' ? answer.blanks : {};
    for (const item of question.items) {
      const blankIds = Object.keys(item.answers);
      const userParts: string[] = [];
      const correctParts: string[] = [];
      let itemAnswered = false;
      let itemCorrect = true;

      for (const bId of blankIds) {
        const raw = blanksMap[bId]?.trim() ?? '';
        if (raw !== '') itemAnswered = true;
        const accepted = item.answers[bId];
        if (!checkSingleAnswer(raw, accepted, item.matchMode ?? 'exact')) {
          itemCorrect = false;
        }
        userParts.push(raw || '...');
        correctParts.push(accepted[0]);
      }

      details.push({
        id: item.id,
        label: item.label ? `Ý ${item.label}` : item.id,
        userAnswer: itemAnswered ? userParts.join(' ; ') : 'Chưa làm',
        correctAnswer: correctParts.join(' ; '),
        isCorrect: itemAnswered && itemCorrect,
        isAnswered: itemAnswered,
      });
    }
  } else if (question.kind === 'comparison-group') {
    const map = answer?.kind === 'comparison-group' ? answer.items : {};
    for (const item of question.items) {
      const userSign = map[item.id] ?? '';
      const isAnswered = userSign !== '';
      details.push({
        id: item.id,
        label: `${item.left} ... ${item.right}`,
        userAnswer: isAnswered ? userSign : 'Chưa chọn',
        correctAnswer: item.answer,
        isCorrect: userSign === item.answer,
        isAnswered,
      });
    }
  } else if (question.kind === 'true-false-group') {
    const map = answer?.kind === 'true-false-group' ? answer.items : {};
    for (const item of question.items) {
      const userVal = map[item.id] ?? '';
      const isAnswered = userVal !== '';
      details.push({
        id: item.id,
        label: item.statement,
        userAnswer: isAnswered ? userVal : 'Chưa chọn',
        correctAnswer: item.answer,
        isCorrect: userVal === item.answer,
        isAnswered,
      });
    }
  } else if (question.kind === 'expression-group') {
    const map = answer?.kind === 'expression-group' ? answer.items : {};
    for (const item of question.items) {
      const raw = map[item.id]?.trim() ?? '';
      const isAnswered = raw !== '';
      const isCorrect = checkSingleAnswer(raw, item.acceptedAnswers, 'exact');
      details.push({
        id: item.id,
        label: item.label ? `${item.label} ${item.prompt}` : item.prompt,
        userAnswer: isAnswered ? raw : 'Chưa làm',
        correctAnswer: item.acceptedAnswers[0],
        isCorrect,
        isAnswered,
      });
    }
  } else if (question.kind === 'word-problem') {
    const fieldsMap = answer?.kind === 'word-problem' ? answer.fields : {};
    for (const field of question.fields) {
      const raw = fieldsMap[field.id]?.trim() ?? '';
      const isAnswered = raw !== '';
      const isCorrect = checkSingleAnswer(raw, field.acceptedAnswers, 'exact');
      details.push({
        id: field.id,
        label: field.label,
        userAnswer: isAnswered
          ? `${raw}${field.unit ? ` ${field.unit}` : ''}`
          : 'Chưa làm',
        correctAnswer: `${field.acceptedAnswers[0]}${
          field.unit ? ` ${field.unit}` : ''
        }`,
        isCorrect,
        isAnswered,
      });
    }
  } else if (question.kind === 'geometry-select') {
    const map = answer?.kind === 'geometry-select' ? answer.items : {};
    for (const item of question.items) {
      const selected = map[item.id] ?? [];
      const isAnswered = selected.length > 0;
      const sortedUser = [...selected].sort();
      const sortedCorrect = [...item.correctOptions].sort();
      const isCorrect =
        isAnswered &&
        sortedUser.length === sortedCorrect.length &&
        sortedUser.every((v, idx) => v === sortedCorrect[idx]);
      details.push({
        id: item.id,
        label: item.label,
        userAnswer: isAnswered ? selected.join(', ') : 'Chưa chọn',
        correctAnswer: item.correctOptions.join(', '),
        isCorrect,
        isAnswered,
      });
    }
  } else if (question.kind === 'geometry-draw') {
    const linesMap = answer?.kind === 'geometry-draw' ? answer.lines : {};
    for (const task of question.tasks) {
      const line = linesMap[task.id];
      const isAnswered = Boolean(line);
      const check = isGeometryLineCorrect(task, line);
      let userDesc = 'Chưa vẽ';
      if (isAnswered) {
        if (check.valid) {
          userDesc = 'Đã vẽ chính xác';
        } else if (!check.passesThroughX) {
          userDesc = 'Đường vẽ chưa đi qua điểm X';
        } else {
          userDesc =
            task.relation === 'perpendicular'
              ? 'Đường vẽ chưa vuông góc'
              : 'Đường vẽ chưa song song';
        }
      }
      details.push({
        id: task.id,
        label: task.label,
        userAnswer: userDesc,
        correctAnswer:
          task.relation === 'perpendicular'
            ? `Đường thẳng ${task.drawnLineLabels.join('')} đi qua X và vuông góc với ${task.baseLine.labelA}${task.baseLine.labelB}`
            : `Đường thẳng ${task.drawnLineLabels.join('')} đi qua X và song song với ${task.baseLine.labelA}${task.baseLine.labelB}`,
        isCorrect: check.valid,
        isAnswered,
      });
    }
  }

  const totalItems = Math.max(details.length, 1);
  const correctItems = details.filter((d) => d.isCorrect).length;
  const anyAnswered = details.some((d) => d.isAnswered);
  const earnedPoints = roundPoints(
    (question.points * correctItems) / totalItems
  );

  let status: QuestionGradeResult['status'] = 'incorrect';
  if (!anyAnswered) {
    status = 'unanswered';
  } else if (correctItems === totalItems) {
    status = 'correct';
  } else if (correctItems > 0) {
    status = 'partial';
  }

  return {
    questionId: question.id,
    part: question.part,
    numberLabel: question.numberLabel,
    maxPoints: question.points,
    earnedPoints,
    status,
    items: details,
  };
}

export function gradeExam(
  exam: Exam,
  answers: ExamAnswers,
  elapsedSeconds: number
): ExamAttemptResult {
  const questionResults = exam.questions.map((q) =>
    gradeQuestion(q, answers[q.id])
  );

  const tracNghiemResults = questionResults.filter(
    (r) => r.part === 'trac-nghiem'
  );
  const tuLuanResults = questionResults.filter((r) => r.part === 'tu-luan');

  const tracNghiemScore = roundPoints(
    tracNghiemResults.reduce((sum, r) => sum + r.earnedPoints, 0)
  );
  const tracNghiemMax = roundPoints(
    tracNghiemResults.reduce((sum, r) => sum + r.maxPoints, 0)
  );
  const tuLuanScore = roundPoints(
    tuLuanResults.reduce((sum, r) => sum + r.earnedPoints, 0)
  );
  const tuLuanMax = roundPoints(
    tuLuanResults.reduce((sum, r) => sum + r.maxPoints, 0)
  );

  const totalScore = roundPoints(tracNghiemScore + tuLuanScore);
  const maxScore = roundPoints(tracNghiemMax + tuLuanMax);

  return {
    attemptId: `${exam.id}-${Date.now()}`,
    examId: exam.id,
    submittedAt: new Date().toISOString(),
    elapsedSeconds,
    totalScore,
    maxScore,
    tracNghiemScore,
    tracNghiemMax,
    tuLuanScore,
    tuLuanMax,
    correctCount: questionResults.filter((r) => r.status === 'correct').length,
    partialCount: questionResults.filter((r) => r.status === 'partial').length,
    incorrectCount: questionResults.filter((r) => r.status === 'incorrect').length,
    unansweredCount: questionResults.filter((r) => r.status === 'unanswered').length,
    questionResults,
    answers,
  };
}
