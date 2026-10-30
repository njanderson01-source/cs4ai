import { describe, expect, it } from 'vitest'
import { scoreQuestions } from './scoring'
import type { Question } from '@/types/learning'

const questions: Question[] = Array.from({ length: 5 }, (_, index) => ({
  id: `q${index}`,
  prompt: `Question ${index}`,
  options: ['A', 'B', 'C', 'D'],
  correctIndex: 1,
  explanations: ['A', 'B', 'C', 'D'],
  reviewLessonId: 'lesson-1',
}))

describe('scoreQuestions', () => {
  it('scores a perfect assessment as 100% and passed', () => {
    const answers = Object.fromEntries(questions.map((question) => [question.id, 1]))
    expect(scoreQuestions(questions, answers)).toEqual({
      correct: 5,
      total: 5,
      percent: 100,
      passed: true,
      wrongQuestionIds: [],
    })
  })

  it('passes exactly at the 80% mark', () => {
    const answers = Object.fromEntries(questions.map((question, index) => [question.id, index === 0 ? 0 : 1]))
    const result = scoreQuestions(questions, answers)
    expect(result.percent).toBe(80)
    expect(result.passed).toBe(true)
    expect(result.wrongQuestionIds).toEqual(['q0'])
  })

  it('treats unanswered and incorrect answers as wrong', () => {
    const result = scoreQuestions(questions, { q0: 1, q1: 0 })
    expect(result.correct).toBe(1)
    expect(result.percent).toBe(20)
    expect(result.passed).toBe(false)
    expect(result.wrongQuestionIds).toEqual(['q1', 'q2', 'q3', 'q4'])
  })
})

describe('course assessment thresholds', () => {
  function questionSet(length: number): Question[] {
    return Array.from({ length }, (_, index) => ({ ...questions[0], id: `course-q${index}` }))
  }

  function answersFor(items: Question[], correct: number): Record<string, number> {
    return Object.fromEntries(items.map((question, index) => [question.id, index < correct ? 1 : 0]))
  }

  it('requires at least 9 of 11 for the offline course capstone', () => {
    const items = questionSet(11)
    expect(scoreQuestions(items, answersFor(items, 8)).passed).toBe(false)
    const result = scoreQuestions(items, answersFor(items, 9))
    expect(result.percent).toBe(82)
    expect(result.passed).toBe(true)
  })

  it('requires at least 18 of 22 for the final course exam', () => {
    const items = questionSet(22)
    expect(scoreQuestions(items, answersFor(items, 17)).passed).toBe(false)
    const result = scoreQuestions(items, answersFor(items, 18))
    expect(result.percent).toBe(82)
    expect(result.passed).toBe(true)
  })

  it('never rounds a genuinely below-threshold ratio up to a pass', () => {
    const items = questionSet(59)
    const result = scoreQuestions(items, answersFor(items, 47))
    expect(result.percent).toBe(80)
    expect(result.passed).toBe(false)
  })
})
