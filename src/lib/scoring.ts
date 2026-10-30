import type { Question } from '@/types/learning'

export const PASS_MARK = 80

export type ScoreResult = {
  correct: number
  total: number
  percent: number
  passed: boolean
  wrongQuestionIds: string[]
}

export function scoreQuestions(
  questions: Question[],
  answers: Record<string, number>,
  passMark = PASS_MARK,
): ScoreResult {
  const wrongQuestionIds = questions
    .filter((question) => answers[question.id] !== question.correctIndex)
    .map((question) => question.id)
  const correct = questions.length - wrongQuestionIds.length
  const total = questions.length
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)

  return {
    correct,
    total,
    percent,
    passed: total > 0 && ((correct / total) * 100) >= passMark,
    wrongQuestionIds,
  }
}
