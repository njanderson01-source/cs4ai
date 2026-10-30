import type { Lesson, ProgressState, Question, ReviewCardState } from '@/types/learning'

export const REVIEW_INTERVALS = [1, 3, 7, 14, 30] as const

export function todayLocal(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(dateString: string, days: number): string {
  const date = new Date(`${dateString}T00:00:00.000Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function addLessonCards(
  progress: ProgressState,
  lesson: Lesson,
  today: string,
): ProgressState {
  const cards = { ...progress.cards }
  for (const card of lesson.recallCards) {
    if (!cards[card.id]) {
      cards[card.id] = { id: card.id, lessonId: lesson.id, step: 0, due: today }
    }
  }
  return { ...progress, cards }
}

/**
 * Exact review targets for the option the learner selected.
 * Uses the question's explicit per-option targets when present
 * (an empty entry means no target, e.g. a correct option) and
 * otherwise falls back to the question's primary `reviewLessonId`.
 */
export function reviewTargetsForOption(question: Question, optionIndex: number): string[] {
  const byOption = question.reviewLessonIdsByOption?.[optionIndex]
  if (byOption) return byOption
  return [question.reviewLessonId]
}

export function queueLessonReview(
  progress: ProgressState,
  lesson: Lesson,
  today: string,
): ProgressState {
  const withCards = addLessonCards(progress, lesson, today)
  const cards = { ...withCards.cards }
  for (const card of lesson.recallCards) {
    cards[card.id] = { ...cards[card.id], due: today }
  }
  return {
    ...withCards,
    cards,
    lessonReviewQueue: withCards.lessonReviewQueue.includes(lesson.id)
      ? withCards.lessonReviewQueue
      : [...withCards.lessonReviewQueue, lesson.id],
  }
}

export function scheduleCardReview(
  card: ReviewCardState,
  remembered: boolean,
  today: string,
): ReviewCardState {
  if (!remembered) {
    return { ...card, step: 0, due: addDays(today, REVIEW_INTERVALS[0]) }
  }

  if (card.step >= REVIEW_INTERVALS.length) {
    return { ...card, due: null }
  }

  const days = REVIEW_INTERVALS[card.step]
  return { ...card, step: card.step + 1, due: addDays(today, days) }
}

export function dueCards(progress: ProgressState, today: string): ReviewCardState[] {
  return Object.values(progress.cards)
    .filter((card) => card.due !== null && card.due <= today)
    .sort((a, b) => (a.due ?? '').localeCompare(b.due ?? '') || a.id.localeCompare(b.id))
}
