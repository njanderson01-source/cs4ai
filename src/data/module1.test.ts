import { describe, expect, it } from 'vitest'
import { capstone, exam, lessons } from './module1'
import { reviewTargetsForOption } from '@/lib/review'
import type { Assessment, Lesson, Question } from '@/types/learning'

// Content-integrity tests for the Module 1 checkpoint (reviewed .work/module1-draft.md).
// These tests lock the approved structure: 5 lessons (m1-l1..m1-l5), 3 quick checks
// per lesson, a 5-question capstone, a 10-question exam, 80% pass marks, and all
// required lesson sections.

const EXPECTED_LESSON_IDS = ['m1-l1', 'm1-l2', 'm1-l3', 'm1-l4', 'm1-l5']
const MONTH_YEAR = /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/

function allQuestions(): { question: Question; owner: string }[] {
  const fromLessons = lessons.flatMap((lesson) =>
    lesson.quickCheck.map((question) => ({ question, owner: lesson.id })),
  )
  const fromCapstone = capstone.questions.map((question) => ({ question, owner: capstone.id }))
  const fromExam = exam.questions.map((question) => ({ question, owner: exam.id }))
  return [...fromLessons, ...fromCapstone, ...fromExam]
}

function expectNonEmptyString(value: unknown, label: string) {
  expect(typeof value, `${label} must be a string`).toBe('string')
  expect((value as string).trim().length, `${label} must not be empty`).toBeGreaterThan(0)
}

describe('Module 1 lesson set', () => {
  it('contains exactly five lessons', () => {
    expect(lessons).toHaveLength(5)
  })

  it('has exactly the lesson IDs m1-l1..m1-l5 in the approved order', () => {
    expect(lessons.map((l) => l.id)).toEqual(EXPECTED_LESSON_IDS)
    expect(lessons.map((l) => l.number)).toEqual([1, 2, 3, 4, 5])
  })

  it('has unique lesson IDs and titles', () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
    expect(new Set(lessons.map((l) => l.title)).size).toBe(lessons.length)
  })
})

describe.each(lessons.map((lesson) => [lesson.id, lesson] as [string, Lesson]))(
  'lesson %s required sections',
  (_id, lesson) => {
    it('has a 10–15 minute estimate', () => {
      expect(lesson.minutes).toBeGreaterThanOrEqual(10)
      expect(lesson.minutes).toBeLessThanOrEqual(15)
    })

    it('has a visible stage name', () => {
      expectNonEmptyString(lesson.stage, 'stage')
    })

    it('has relevance sentence, goal, and why-it-matters', () => {
      expectNonEmptyString(lesson.relevance, 'relevance')
      expectNonEmptyString(lesson.goal, 'goal')
      expectNonEmptyString(lesson.why, 'why')
    })

    it('has a non-empty plain explanation and real-world analogy', () => {
      expect(lesson.explanation.length).toBeGreaterThan(0)
      lesson.explanation.forEach((paragraph, i) =>
        expectNonEmptyString(paragraph, `explanation[${i}]`),
      )
      expectNonEmptyString(lesson.analogy, 'analogy')
    })

    it('has a worked example with steps', () => {
      expectNonEmptyString(lesson.workedExample.title, 'workedExample.title')
      expect(lesson.workedExample.steps.length).toBeGreaterThan(0)
      lesson.workedExample.steps.forEach((step, i) =>
        expectNonEmptyString(step, `workedExample.steps[${i}]`),
      )
    })

    it('has a try-it activity with steps', () => {
      expectNonEmptyString(lesson.tryIt.label, 'tryIt.label')
      expectNonEmptyString(lesson.tryIt.title, 'tryIt.title')
      expect(lesson.tryIt.steps.length).toBeGreaterThan(0)
      lesson.tryIt.steps.forEach((step, i) => expectNonEmptyString(step, `tryIt.steps[${i}]`))
    })

    it('has common mistakes', () => {
      expect(lesson.mistakes.length).toBeGreaterThan(0)
      lesson.mistakes.forEach((mistake, i) => expectNonEmptyString(mistake, `mistakes[${i}]`))
    })

    it('has key terms with glossary definitions', () => {
      expect(lesson.keyTerms.length).toBeGreaterThan(0)
      lesson.keyTerms.forEach((keyTerm, i) => {
        expectNonEmptyString(keyTerm.term, `keyTerms[${i}].term`)
        expectNonEmptyString(keyTerm.definition, `keyTerms[${i}].definition`)
      })
    })

    it('has 3–5 recall cards with non-empty front and back', () => {
      expect(lesson.recallCards.length).toBeGreaterThanOrEqual(3)
      expect(lesson.recallCards.length).toBeLessThanOrEqual(5)
      lesson.recallCards.forEach((card, i) => {
        expectNonEmptyString(card.id, `recallCards[${i}].id`)
        expectNonEmptyString(card.front, `recallCards[${i}].front`)
        expectNonEmptyString(card.back, `recallCards[${i}].back`)
      })
    })

    it('has exactly three quick-check questions', () => {
      expect(lesson.quickCheck).toHaveLength(3)
    })

    it('has at least two official http(s) sources', () => {
      expect(lesson.sources.length).toBeGreaterThanOrEqual(2)
      lesson.sources.forEach((source, i) => {
        expectNonEmptyString(source.title, `sources[${i}].title`)
        expect(source.url, `sources[${i}].url must be http(s)`).toMatch(/^https?:\/\//)
      })
    })

    it('has a lastChecked date matching "Month YYYY"', () => {
      expect(lesson.lastChecked).toMatch(MONTH_YEAR)
      expect(lesson.lastChecked).toBe('October 2026')
    })

    it('has freshness notes', () => {
      expect(lesson.freshness.length).toBeGreaterThan(0)
      lesson.freshness.forEach((note, i) => expectNonEmptyString(note, `freshness[${i}]`))
    })

    it('has Verify items', () => {
      expect(lesson.verifyItems.length).toBeGreaterThan(0)
      lesson.verifyItems.forEach((item, i) => expectNonEmptyString(item, `verifyItems[${i}]`))
    })
  },
)

describe('lesson 1 brief hardware history', () => {
  it('includes the brief history inside the CPU lesson explanation (not a standalone lesson)', () => {
    const first = lessons[0]
    expect(first.id).toBe('m1-l1')
    const combined = first.explanation.join(' ')
    expect(combined).toMatch(/history/i)
    expect(combined).toMatch(/1971/)
    expect(combined).toMatch(/4004/)
  })
})

describe('question integrity (lessons, capstone, exam)', () => {
  const lessonIds = new Set(lessons.map((l) => l.id))
  const all = allQuestions()

  it('contains 15 lesson quick checks + 5 capstone + 10 exam questions (30 total)', () => {
    expect(lessons.flatMap((l) => l.quickCheck)).toHaveLength(15)
    expect(capstone.questions).toHaveLength(5)
    expect(exam.questions).toHaveLength(10)
    expect(all).toHaveLength(30)
  })

  it('has globally unique question IDs', () => {
    const ids = all.map(({ question }) => question.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has globally unique recall-card IDs', () => {
    const ids = lessons.flatMap((l) => l.recallCards.map((c) => c.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.length).toBeGreaterThan(0)
  })

  it.each(all.map(({ question, owner }) => [`${owner}/${question.id}`, question] as [string, Question]))(
    '%s has four options, four explanations, and a valid correctIndex',
    (_label, question) => {
      expectNonEmptyString(question.prompt, 'prompt')
      expect(question.options).toHaveLength(4)
      question.options.forEach((option, i) => expectNonEmptyString(option, `options[${i}]`))
      expect(question.explanations).toHaveLength(4)
      question.explanations.forEach((explanation, i) =>
        expectNonEmptyString(explanation, `explanations[${i}]`),
      )
      expect(Number.isInteger(question.correctIndex)).toBe(true)
      expect(question.correctIndex).toBeGreaterThanOrEqual(0)
      expect(question.correctIndex).toBeLessThan(question.options.length)
    },
  )

  it.each(all.map(({ question, owner }) => [`${owner}/${question.id}`, question] as [string, Question]))(
    '%s marks exactly the correctIndex explanation as Correct and all others as Wrong',
    (_label, question) => {
      question.explanations.forEach((explanation, i) => {
        if (i === question.correctIndex) {
          expect(explanation).toMatch(/^Correct\./)
        } else {
          expect(explanation).toMatch(/^Wrong\./)
        }
      })
    },
  )

  it.each(all.map(({ question, owner }) => [`${owner}/${question.id}`, question] as [string, Question]))(
    '%s has a reviewLessonId that resolves to a real lesson',
    (_label, question) => {
      expect(lessonIds.has(question.reviewLessonId)).toBe(true)
    },
  )

  it.each(all.map(({ question, owner }) => [`${owner}/${question.id}`, question] as [string, Question]))(
    '%s per-option review targets (when present) have one array per option with valid, unique lesson IDs',
    (_label, question) => {
      if (question.reviewLessonIdsByOption === undefined) return
      expect(question.reviewLessonIdsByOption).toHaveLength(question.options.length)
      question.reviewLessonIdsByOption.forEach((targets, i) => {
        expect(Array.isArray(targets), `reviewLessonIdsByOption[${i}] must be an array`).toBe(true)
        expect(new Set(targets).size, `reviewLessonIdsByOption[${i}] must not repeat a lesson`).toBe(targets.length)
        targets.forEach((lessonId) => {
          expect(lessonIds.has(lessonId), `reviewLessonIdsByOption[${i}] references unknown lesson ${lessonId}`).toBe(true)
        })
      })
    },
  )

  // Exact per-selected-option review targets audited against every lesson reference
  // in each wrong explanation, including secondary references.
  const EXPECTED_REVIEW_TARGETS: Record<string, string[][]> = {
    'm1-l5-q1': [['m1-l5', 'm1-l4'], [], ['m1-l5'], ['m1-l2']],
    'm1-l5-q2': [['m1-l5'], ['m1-l2'], [], ['m1-l4']],
    'm1-l5-q3': [['m1-l5'], ['m1-l4'], ['m1-l5'], []],
    'm1-capstone-t1': [['m1-l2'], [], ['m1-l4'], ['m1-l4']],
    'm1-capstone-t2': [['m1-l4'], ['m1-l2'], [], ['m1-l2']],
    'm1-capstone-t3': [['m1-l3'], ['m1-l3'], ['m1-l2'], []],
    'm1-capstone-t4': [[], ['m1-l3'], ['m1-l4'], ['m1-l5']],
    'm1-capstone-t5': [['m1-l5'], ['m1-l5'], [], ['m1-l1', 'm1-l4']],
    'm1-exam-e1': [['m1-l1'], ['m1-l1', 'm1-l3'], ['m1-l1'], []],
    'm1-exam-e2': [['m1-l1', 'm1-l3'], ['m1-l1'], [], ['m1-l1']],
    'm1-exam-e5': [['m1-l3'], ['m1-l3'], [], ['m1-l3', 'm1-l1']],
    'm1-exam-e6': [['m1-l3'], [], ['m1-l3', 'm1-l4'], ['m1-l2', 'm1-l3']],
    'm1-exam-e7': [['m1-l4', 'm1-l1'], ['m1-l4'], ['m1-l4'], []],
    'm1-exam-e9': [['m1-l5'], [], ['m1-l5'], ['m1-l2', 'm1-l5']],
  }

  it.each(Object.entries(EXPECTED_REVIEW_TARGETS))(
    '%s has the audited exact per-option review targets',
    (questionId, expected) => {
      const found = all.find(({ question }) => question.id === questionId)
      expect(found, `${questionId} must exist`).toBeDefined()
      expect(found?.question.reviewLessonIdsByOption).toEqual(expected)
    },
  )

  it('covers at least the required multi-target questions (L5 Q1–Q3, capstone T1–T5, exam E1, E2, E5, E6, E7, E9)', () => {
    const required = [
      'm1-l5-q1', 'm1-l5-q2', 'm1-l5-q3',
      'm1-capstone-t1', 'm1-capstone-t2', 'm1-capstone-t3', 'm1-capstone-t4', 'm1-capstone-t5',
      'm1-exam-e1', 'm1-exam-e2', 'm1-exam-e5', 'm1-exam-e6', 'm1-exam-e7', 'm1-exam-e9',
    ]
    for (const questionId of required) {
      const found = all.find(({ question }) => question.id === questionId)
      expect(found?.question.reviewLessonIdsByOption, `${questionId} needs per-option review targets`).toBeDefined()
    }
  })

  it('keeps every Stage 1 and Stage 2 formative wrong-answer link on this lesson', () => {
    const formativeLessons = lessons.filter((lesson) => lesson.stage !== 'Advanced Techniques')
    for (const lesson of formativeLessons) {
      for (const question of lesson.quickCheck) {
        question.options.forEach((_option, optionIndex) => {
          if (optionIndex === question.correctIndex) return
          expect(reviewTargetsForOption(question, optionIndex), `${question.id} option ${optionIndex}`).toEqual([lesson.id])
        })
      }
    }
  })
})

function describeAssessment(name: string, assessment: Assessment) {
  return describe(name, () => {
    it('requires 80% to pass', () => {
      expect(assessment.passMark).toBe(80)
    })
    it('has a non-empty id, title, and description', () => {
      expectNonEmptyString(assessment.id, 'id')
      expectNonEmptyString(assessment.title, 'title')
      expect(assessment.description.length).toBeGreaterThan(0)
      assessment.description.forEach((line, i) => expectNonEmptyString(line, `description[${i}]`))
    })
  })
}

describeAssessment('capstone assessment', capstone)
describe('capstone specifics', () => {
  it('has exactly 5 scored tasks and a 15-minute estimate', () => {
    expect(capstone.questions).toHaveLength(5)
    expect(capstone.minutes).toBe(15)
  })

  it('is clearly labeled as simulated', () => {
    expect(capstone.scenario).toBeDefined()
    expect(capstone.scenario?.label).toMatch(/simulated/i)
    expect(capstone.scenario?.title).toMatch(/simulated/i)
    const facts = capstone.scenario?.facts ?? []
    expect(facts.length).toBeGreaterThan(0)
    facts.forEach((fact, i) => {
      expectNonEmptyString(fact.label, `scenario.facts[${i}].label`)
      expectNonEmptyString(fact.value, `scenario.facts[${i}].value`)
      expect(fact.label).toMatch(/simulated/i)
    })
  })
})

describeAssessment('module exam assessment', exam)
describe('module exam specifics', () => {
  it('has exactly 10 questions and a 10-minute estimate', () => {
    expect(exam.questions).toHaveLength(10)
    expect(exam.minutes).toBe(10)
  })

  it('is balanced across all five lessons (2 questions each)', () => {
    const counts = new Map<string, number>()
    for (const question of exam.questions) {
      counts.set(question.reviewLessonId, (counts.get(question.reviewLessonId) ?? 0) + 1)
    }
    for (const id of EXPECTED_LESSON_IDS) {
      expect(counts.get(id), `exam coverage for ${id}`).toBe(2)
    }
  })
})

describe('plain-text rendering', () => {
  function collectStrings(value: unknown, out: string[] = []): string[] {
    if (typeof value === 'string') {
      out.push(value)
    } else if (Array.isArray(value)) {
      value.forEach((item) => collectStrings(item, out))
    } else if (value !== null && typeof value === 'object') {
      Object.values(value).forEach((item) => collectStrings(item, out))
    }
    return out
  }

  const renderableStrings = collectStrings([lessons, capstone, exam])

  it('contains renderable strings', () => {
    expect(renderableStrings.length).toBeGreaterThan(0)
  })

  it('has no Markdown remnants (backticks, emphasis markers, table rows) in renderable strings', () => {
    const markdownRemnant = /[`]|(\*\*)|(__)|(~~)|(^\s*\|)|(\|-)/m
    renderableStrings.forEach((text) => {
      expect(text, `string should render as plain text: ${text.slice(0, 80)}`).not.toMatch(markdownRemnant)
    })
  })
})
