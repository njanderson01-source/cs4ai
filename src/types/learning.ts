export type Stage =
  | 'Introduction to Fundamentals'
  | 'Core Methodologies'
  | 'Advanced Techniques'
  | 'Final Project & Assessment'

export type Source = {
  title: string
  url: string
}

export type Question = {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanations: string[]
  reviewLessonId: string
  /**
   * Optional exact review targets per option index (one entry per option).
   * When present, the entry for the selected option replaces the
   * `reviewLessonId` fallback; an empty entry means no review target
   * (used for correct options). Derived from every lesson referenced in
   * that option's explanation, including secondary references.
   */
  reviewLessonIdsByOption?: string[][]
}

export type KeyTerm = {
  term: string
  definition: string
}

export type RecallCard = {
  id: string
  front: string
  back: string
}

export type Lesson = {
  id: string
  number: number
  moduleId?: string
  moduleNumber?: number
  title: string
  stage: Stage
  minutes: number
  relevance: string
  goal: string
  why: string
  explanation: string[]
  analogy: string
  workedExample: {
    title: string
    steps: string[]
  }
  tryIt: {
    label: 'On your Windows laptop' | 'In-app simulation'
    title: string
    steps: string[]
  }
  mistakes: string[]
  quickCheck: Question[]
  keyTerms: KeyTerm[]
  recallCards: RecallCard[]
  sources: Source[]
  lastChecked: string
  freshness: string[]
  verifyItems: string[]
}

export type Module = {
  id: string
  number: number
  title: string
  shortTitle: string
  description: string
  lessons: Lesson[]
  capstone: Assessment
  exam: Assessment
}

export type Assessment = {
  id: string
  title: string
  minutes: number
  passMark: number
  description: string[]
  scenario?: {
    label: string
    title: string
    facts: { label: string; value: string }[]
  }
  questions: Question[]
}

export type ReviewCardState = {
  id: string
  lessonId: string
  step: number
  due: string | null
}

export type AssessmentAttempt = {
  score: number
  passed: boolean
  completedAt: string
}

export type ProgressState = {
  version: 2
  completedLessons: string[]
  quizBest: Record<string, number>
  assessmentAttempts: Record<string, AssessmentAttempt[]>
  cards: Record<string, ReviewCardState>
  lessonReviewQueue: string[]
  updatedAt: string
}
