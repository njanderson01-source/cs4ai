import { describe, expect, it } from 'vitest'
import { allAssessments, allLessons, courseCapstone, finalExam, modules } from './course'
import { reviewTargetsForOption } from '@/lib/review'
import type { Assessment, Lesson, Question } from '@/types/learning'

const moduleAssessments = modules.flatMap((module) => [module.capstone, module.exam])
const lessonOrder = new Map(allLessons.map((lesson, index) => [lesson.id, index]))

function questionsFor(lesson: Lesson): Question[] {
  return lesson.quickCheck
}

function expectQuestionShape(question: Question) {
  expect(question.id).toMatch(/^[a-z0-9-]+$/)
  expect(question.prompt.length).toBeGreaterThan(12)
  expect(question.options).toHaveLength(4)
  expect(new Set(question.options).size).toBe(4)
  expect(question.explanations).toHaveLength(4)
  expect(question.correctIndex).toBeGreaterThanOrEqual(0)
  expect(question.correctIndex).toBeLessThan(4)
  for (const option of question.options) expect(option.trim().length).toBeGreaterThan(0)
  for (const explanation of question.explanations) expect(explanation.trim().length).toBeGreaterThan(20)
  expect(lessonOrder.has(question.reviewLessonId)).toBe(true)
}

function lessonNumbersNamed(explanation: string): number[] {
  const numbers = new Set<number>()
  for (const match of explanation.matchAll(/\bLesson\s+(\d+)/gi)) numbers.add(Number(match[1]))
  for (const match of explanation.matchAll(/\bLessons\s+((?:\d+\s*(?:,|and|&)?\s*)+)/gi)) {
    for (const number of match[1].matchAll(/\d+/g)) numbers.add(Number(number[0]))
  }
  return [...numbers].sort((a, b) => a - b)
}

function expectExactReviewTargets(question: Question, beforeIndex?: number) {
  expect(question.reviewLessonIdsByOption, `${question.id} needs per-option review targets`).toBeDefined()
  expect(question.reviewLessonIdsByOption).toHaveLength(4)
  question.reviewLessonIdsByOption?.forEach((targets, optionIndex) => {
    if (optionIndex === question.correctIndex) {
      expect(targets, `${question.id} correct option should not queue review`).toEqual([])
      return
    }
    expect(targets.length, `${question.id} wrong option ${optionIndex} needs a review target`).toBeGreaterThan(0)
    expect(new Set(targets).size).toBe(targets.length)
    for (const target of targets) {
      expect(lessonOrder.has(target), `${question.id} targets unknown ${target}`).toBe(true)
      if (beforeIndex !== undefined) {
        expect(lessonOrder.get(target) ?? Number.POSITIVE_INFINITY, `${question.id} cannot target a later lesson`).toBeLessThanOrEqual(beforeIndex)
      }
    }
    const targetNumbers = targets.map((target) => allLessons.find((lesson) => lesson.id === target)?.number).sort((a, b) => (a ?? 0) - (b ?? 0))
    expect(lessonNumbersNamed(question.explanations[optionIndex]), `${question.id} wrong option ${optionIndex} must name exactly its queued lessons`).toEqual(targetNumbers)
  })
}

describe('complete course structure and totals', () => {
  it('contains eleven modules in the approved fixed order', () => {
    expect(modules).toHaveLength(11)
    expect(modules.map((module) => module.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    expect(modules.map((module) => module.id)).toEqual(Array.from({ length: 11 }, (_, index) => `m${index + 1}`))
    expect(new Set(modules.map((module) => module.title)).size).toBe(11)
  })

  it.each(modules)('$id retains four module-level stages and an 88-minute path', (module) => {
    expect(module.lessons).toHaveLength(5)
    expect(module.lessons.map((lesson) => lesson.stage)).toEqual([
      'Introduction to Fundamentals',
      'Core Methodologies',
      'Core Methodologies',
      'Core Methodologies',
      'Advanced Techniques',
    ])
    expect(module.capstone.passMark).toBe(80)
    expect(module.exam.passMark).toBe(80)
    expect(module.capstone.questions).toHaveLength(5)
    expect(module.exam.questions).toHaveLength(10)
    const minutes = module.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0) + module.capstone.minutes + module.exam.minutes
    expect(minutes).toBe(88)
    for (const lesson of module.lessons) {
      expect(lesson.moduleId).toBe(module.id)
      expect(lesson.moduleNumber).toBe(module.number)
    }
  })

  it('matches the approved course and scored-question totals', () => {
    const quickChecks = allLessons.flatMap(questionsFor)
    const scoredQuestions = quickChecks.length + allAssessments.reduce((sum, assessment) => sum + assessment.questions.length, 0)
    const minutes = modules.reduce((sum, module) => sum
      + module.lessons.reduce((moduleSum, lesson) => moduleSum + lesson.minutes, 0)
      + module.capstone.minutes + module.exam.minutes, courseCapstone.minutes + finalExam.minutes)
    expect(allLessons).toHaveLength(55)
    expect(quickChecks).toHaveLength(165)
    expect(moduleAssessments.filter((_, index) => index % 2 === 0).flatMap((assessment) => assessment.questions)).toHaveLength(55)
    expect(moduleAssessments.filter((_, index) => index % 2 === 1).flatMap((assessment) => assessment.questions)).toHaveLength(110)
    expect(courseCapstone.questions).toHaveLength(11)
    expect(finalExam.questions).toHaveLength(22)
    expect(scoredQuestions).toBe(363)
    expect(minutes).toBe(1013)
    expect(allLessons.flatMap((lesson) => lesson.recallCards)).toHaveLength(264)
  })

  it('uses globally unique lesson, question, recall-card, and assessment IDs', () => {
    const questions = [...allLessons.flatMap(questionsFor), ...allAssessments.flatMap((assessment) => assessment.questions)]
    for (const [label, ids] of [
      ['lesson', allLessons.map((lesson) => lesson.id)],
      ['question', questions.map((question) => question.id)],
      ['recall card', allLessons.flatMap((lesson) => lesson.recallCards.map((card) => card.id))],
      ['assessment', allAssessments.map((assessment) => assessment.id)],
    ] as const) {
      expect(new Set(ids).size, `${label} IDs must be unique`).toBe(ids.length)
    }
  })

  it('keeps course assessments separate and balanced across all modules', () => {
    expect(courseCapstone.id).toBe('course-capstone')
    expect(finalExam.id).toBe('course-final-exam')
    expect(courseCapstone.passMark).toBe(80)
    expect(finalExam.passMark).toBe(80)
    expect(courseCapstone.minutes).toBe(20)
    expect(finalExam.minutes).toBe(25)
    expect(JSON.stringify(courseCapstone)).toMatch(/simulat/i)
    for (let moduleNumber = 1; moduleNumber <= 11; moduleNumber += 1) {
      expect(courseCapstone.questions.filter((question) => question.reviewLessonId.startsWith(`m${moduleNumber}-l`))).toHaveLength(1)
      expect(finalExam.questions.filter((question) => question.reviewLessonId.startsWith(`m${moduleNumber}-l`))).toHaveLength(2)
    }
  })
})

describe('lesson content integrity', () => {
  it.each(allLessons)('$id has complete beginner content and required metadata', (lesson) => {
    expect(lesson.minutes).toBeGreaterThanOrEqual(10)
    expect(lesson.minutes).toBeLessThanOrEqual(15)
    expect(lesson.relevance.length).toBeGreaterThan(35)
    expect(lesson.goal.length).toBeGreaterThan(35)
    expect(lesson.why.length).toBeGreaterThan(60)
    expect(lesson.explanation.length).toBeGreaterThanOrEqual(3)
    expect(lesson.analogy.length).toBeGreaterThan(40)
    expect(lesson.workedExample.steps.length).toBeGreaterThanOrEqual(4)
    expect(lesson.tryIt.steps.length).toBeGreaterThanOrEqual(3)
    expect(lesson.mistakes.length).toBeGreaterThanOrEqual(3)
    expect(lesson.quickCheck).toHaveLength(3)
    expect(lesson.keyTerms.length).toBeGreaterThanOrEqual(5)
    // Preserve the user-approved Module 1 content; all newly drafted lessons use five to seven terms.
    expect(lesson.keyTerms.length).toBeLessThanOrEqual(lesson.id === 'm1-l3' ? 8 : 7)
    expect(lesson.recallCards).toHaveLength(lesson.stage === 'Advanced Techniques' ? 4 : 5)
    expect(lesson.sources.length).toBeGreaterThanOrEqual(2)
    expect(new Set(lesson.sources.map((source) => source.url)).size).toBe(lesson.sources.length)
    for (const source of lesson.sources) {
      expect(source.title.length).toBeGreaterThan(3)
      expect(source.url).toMatch(/^https:\/\//)
    }
    expect(lesson.lastChecked).toBe('October 2026')
    expect(lesson.freshness.length).toBeGreaterThan(0)
    expect(lesson.verifyItems.length).toBeGreaterThan(0)
    expect(new Set(lesson.quickCheck.map((question) => question.correctIndex)).size).toBeGreaterThanOrEqual(2)
    expect(JSON.stringify(lesson)).not.toMatch(/`|\bTODO\b|\bTBD\b|coming soon|lorem ipsum/i)
    expect(JSON.stringify(lesson)).not.toMatch(/sk-[A-Za-z0-9]{16,}|AIza[0-9A-Za-z_-]{20,}/)
  })

  it.each(modules)('$id includes history inside its first lesson, not as a separate lesson', (module) => {
    expect(module.lessons[0].explanation.join(' ')).toMatch(/history/i)
    expect(module.lessons.some((lesson) => /history/i.test(lesson.title) && lesson.number !== 1)).toBe(false)
  })

  it.each(allLessons)('$id quick checks have valid options and formative review behavior', (lesson) => {
    for (const question of lesson.quickCheck) {
      expectQuestionShape(question)
      expect(question.id.startsWith(`${lesson.id}-q`)).toBe(true)
      if (lesson.stage === 'Advanced Techniques') {
        expectExactReviewTargets(question, lessonOrder.get(lesson.id))
      } else {
        expect(question.reviewLessonId).toBe(lesson.id)
        question.options.forEach((_, optionIndex) => {
          if (optionIndex !== question.correctIndex) expect(reviewTargetsForOption(question, optionIndex)).toEqual([lesson.id])
        })
      }
    }
  })

  it.each(allLessons)('$id has useful key terms and stable recall cards', (lesson) => {
    const terms = new Set<string>()
    for (const item of lesson.keyTerms) {
      expect(item.term.trim().length).toBeGreaterThan(1)
      expect(item.definition.trim().length).toBeGreaterThan(20)
      expect(terms.has(item.term.toLowerCase())).toBe(false)
      terms.add(item.term.toLowerCase())
    }
    for (const card of lesson.recallCards) {
      expect(card.id).toMatch(new RegExp(`^M${lesson.moduleNumber}L${lesson.number}-RC\\d+$`))
      expect(card.front.trim().length).toBeGreaterThan(8)
      expect(card.back.trim().length).toBeGreaterThan(20)
    }
  })
})

describe('assessment integrity', () => {
  it.each(allAssessments)('$id has valid scoring, balanced answers, and exact review targets', (assessment: Assessment) => {
    expect(assessment.passMark).toBe(80)
    expect(assessment.description.length).toBeGreaterThan(0)
    expect(assessment.questions.length).toBeGreaterThanOrEqual(5)
    expect(new Set(assessment.questions.map((question) => question.correctIndex)).size).toBeGreaterThanOrEqual(3)
    let longestAnswerRun = 1
    let currentAnswerRun = 1
    for (let index = 1; index < assessment.questions.length; index += 1) {
      currentAnswerRun = assessment.questions[index].correctIndex === assessment.questions[index - 1].correctIndex
        ? currentAnswerRun + 1
        : 1
      longestAnswerRun = Math.max(longestAnswerRun, currentAnswerRun)
    }
    expect(longestAnswerRun, `${assessment.id} should not run the same correct position more than twice`).toBeLessThanOrEqual(2)
    expect(JSON.stringify(assessment)).not.toMatch(/`|\bTODO\b|\bTBD\b|coming soon|lorem ipsum/i)
    for (const question of assessment.questions) {
      expectQuestionShape(question)
      expect(question.id.startsWith(`${assessment.id}-`)).toBe(true)
      expectExactReviewTargets(question)
      if (/^m\d+-/.test(assessment.id)) {
        const moduleId = assessment.id.split('-')[0]
        expect(question.reviewLessonId.startsWith(`${moduleId}-l`)).toBe(true)
        for (const targets of question.reviewLessonIdsByOption ?? []) {
          for (const target of targets) expect(target.startsWith(`${moduleId}-l`)).toBe(true)
        }
      }
    }
  })
})
