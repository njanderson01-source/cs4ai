import { describe, expect, it } from 'vitest'
import { addDays, addLessonCards, dueCards, queueLessonReview, reviewTargetsForOption, scheduleCardReview } from './review'
import { createDefaultProgress } from './progress'
import type { Lesson, Question, ReviewCardState } from '@/types/learning'

const lesson = {
  id: 'lesson-1',
  recallCards: [
    { id: 'card-1', front: 'Front 1', back: 'Back 1' },
    { id: 'card-2', front: 'Front 2', back: 'Back 2' },
  ],
} as Lesson

describe('review scheduling', () => {
  it('adds calendar days across month boundaries', () => {
    expect(addDays('2026-10-28', 1)).toBe('2026-10-29')
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01')
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
  })

  it('adds new cards to today only once', () => {
    const first = addLessonCards(createDefaultProgress(), lesson, '2026-10-28')
    const second = addLessonCards(first, lesson, '2026-10-28')
    expect(Object.keys(second.cards)).toEqual(['card-1', 'card-2'])
    expect(second.cards['card-1']).toEqual({ id: 'card-1', lessonId: 'lesson-1', step: 0, due: '2026-10-28' })
  })

  it('moves successful reviews through 1, 3, 7, 14, and 30 days', () => {
    let card: ReviewCardState = { id: 'card-1', lessonId: 'lesson-1', step: 0, due: '2026-10-28' }
    const expected = [
      ['2026-10-28', '2026-10-29'],
      ['2026-10-29', '2026-11-01'],
      ['2026-11-01', '2026-11-08'],
      ['2026-11-08', '2026-11-22'],
      ['2026-11-22', '2026-12-22'],
    ]
    expected.forEach(([today, due], index) => {
      card = scheduleCardReview(card, true, today)
      expect(card.due).toBe(due)
      expect(card.step).toBe(index + 1)
    })
    expect(scheduleCardReview(card, true, '2026-12-22').due).toBeNull()
  })

  it('returns a forgotten card to the one-day step', () => {
    const card: ReviewCardState = { id: 'card-1', lessonId: 'lesson-1', step: 4, due: '2026-10-28' }
    expect(scheduleCardReview(card, false, '2026-10-28')).toEqual({
      ...card,
      step: 0,
      due: '2026-10-29',
    })
  })

  it('queues the exact lesson and makes its cards due today', () => {
    const progress = queueLessonReview(createDefaultProgress(), lesson, '2026-10-28')
    expect(progress.lessonReviewQueue).toEqual(['lesson-1'])
    expect(dueCards(progress, '2026-10-28').map((card) => card.id)).toEqual(['card-1', 'card-2'])
  })
})

describe('reviewTargetsForOption', () => {
  const base = {
    id: 'q1',
    prompt: 'Prompt',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 0,
    explanations: ['Correct.', 'Wrong.', 'Wrong.', 'Wrong.'],
    reviewLessonId: 'lesson-1',
  } as Question

  it('falls back to the primary reviewLessonId when no per-option array exists', () => {
    expect(reviewTargetsForOption(base, 2)).toEqual(['lesson-1'])
  })

  it('falls back to the primary reviewLessonId for indexes outside the per-option array', () => {
    const question: Question = { ...base, reviewLessonIdsByOption: [[], ['lesson-2']] }
    expect(reviewTargetsForOption(question, 3)).toEqual(['lesson-1'])
  })

  it('returns the explicit single target for the selected option', () => {
    const question: Question = {
      ...base,
      reviewLessonIdsByOption: [[], ['lesson-2'], ['lesson-3'], ['lesson-1']],
    }
    expect(reviewTargetsForOption(question, 1)).toEqual(['lesson-2'])
    expect(reviewTargetsForOption(question, 3)).toEqual(['lesson-1'])
  })

  it('returns every explicit target when an option names multiple lessons', () => {
    const question: Question = {
      ...base,
      reviewLessonIdsByOption: [[], ['lesson-1', 'lesson-4'], ['lesson-1'], ['lesson-2']],
    }
    expect(reviewTargetsForOption(question, 1)).toEqual(['lesson-1', 'lesson-4'])
  })

  it('returns an empty list for an option explicitly mapped to no targets', () => {
    const question: Question = {
      ...base,
      reviewLessonIdsByOption: [[], ['lesson-2'], ['lesson-1'], ['lesson-1']],
    }
    expect(reviewTargetsForOption(question, 0)).toEqual([])
  })
})
