import type { AssessmentAttempt, ProgressState, ReviewCardState } from '@/types/learning'

export const STORAGE_KEY = 'ai-foundations-progress-v2'
export const LEGACY_STORAGE_KEY = 'ai-foundations-progress-v1'
export const BACKUP_APP = 'ai-foundations'

export type StorageLike = {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

type LegacyProgressState = {
  version: 1
  completedLessons: string[]
  quizBest: Record<string, number>
  examAttempts: AssessmentAttempt[]
  capstoneAttempts: AssessmentAttempt[]
  cards: Record<string, ReviewCardState>
  lessonReviewQueue: string[]
  updatedAt: string
}

export function createDefaultProgress(updatedAt = new Date().toISOString()): ProgressState {
  return {
    version: 2,
    completedLessons: [],
    quizBest: {},
    assessmentAttempts: {},
    cards: {},
    lessonReviewQueue: [],
    updatedAt,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isAttempt(value: unknown): value is AssessmentAttempt {
  return isRecord(value)
    && typeof value.score === 'number'
    && Number.isFinite(value.score)
    && value.score >= 0
    && value.score <= 100
    && typeof value.passed === 'boolean'
    && typeof value.completedAt === 'string'
}

function isCard(value: unknown): value is ReviewCardState {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.lessonId === 'string'
    && typeof value.step === 'number'
    && Number.isInteger(value.step)
    && value.step >= 0
    && value.step <= 5
    && (typeof value.due === 'string' || value.due === null)
}

function hasCommonProgressFields(value: Record<string, unknown>): boolean {
  const cardValues = isRecord(value.cards) ? Object.values(value.cards) : null
  const quizBestIsValid = isRecord(value.quizBest)
    && Object.values(value.quizBest).every((score) => typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= 100)

  return isStringArray(value.completedLessons)
    && quizBestIsValid
    && cardValues !== null
    && cardValues.every(isCard)
    && isStringArray(value.lessonReviewQueue)
    && typeof value.updatedAt === 'string'
}

export function isProgressState(value: unknown): value is ProgressState {
  if (!isRecord(value) || value.version !== 2 || !hasCommonProgressFields(value)) return false
  return isRecord(value.assessmentAttempts)
    && Object.values(value.assessmentAttempts).every((attempts) => Array.isArray(attempts) && attempts.every(isAttempt))
}

function isLegacyProgressState(value: unknown): value is LegacyProgressState {
  if (!isRecord(value) || value.version !== 1 || !hasCommonProgressFields(value)) return false
  return Array.isArray(value.examAttempts)
    && value.examAttempts.every(isAttempt)
    && Array.isArray(value.capstoneAttempts)
    && value.capstoneAttempts.every(isAttempt)
}

export function migrateLegacyProgress(value: LegacyProgressState): ProgressState {
  const assessmentAttempts: Record<string, AssessmentAttempt[]> = {}
  if (value.capstoneAttempts.length > 0) assessmentAttempts['m1-capstone'] = value.capstoneAttempts
  if (value.examAttempts.length > 0) assessmentAttempts['m1-exam'] = value.examAttempts
  return {
    version: 2,
    completedLessons: value.completedLessons,
    quizBest: value.quizBest,
    assessmentAttempts,
    cards: value.cards,
    lessonReviewQueue: value.lessonReviewQueue,
    updatedAt: value.updatedAt,
  }
}

function parseProgress(value: unknown): ProgressState | null {
  if (isProgressState(value)) return value
  if (isLegacyProgressState(value)) return migrateLegacyProgress(value)
  return null
}

export function loadProgress(storage?: StorageLike): ProgressState {
  const target = storage ?? (typeof window === 'undefined' ? undefined : window.localStorage)
  if (!target) return createDefaultProgress()
  for (const key of [STORAGE_KEY, LEGACY_STORAGE_KEY]) {
    try {
      const raw = target.getItem(key)
      if (!raw) continue
      const loaded = parseProgress(JSON.parse(raw) as unknown)
      if (loaded) return loaded
    } catch {
      // Try the legacy key if the current record is unavailable or corrupt.
    }
  }
  return createDefaultProgress()
}

export function saveProgress(progress: ProgressState, storage?: StorageLike): boolean {
  const target = storage ?? (typeof window === 'undefined' ? undefined : window.localStorage)
  if (!target) return false
  try {
    target.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function serializeBackup(progress: ProgressState, exportedAt = new Date().toISOString()): string {
  return JSON.stringify({
    app: BACKUP_APP,
    schemaVersion: 2,
    exportedAt,
    data: progress,
  }, null, 2)
}

export function parseBackup(raw: string): ProgressState {
  const parsed: unknown = JSON.parse(raw)
  if (!isRecord(parsed)
    || parsed.app !== BACKUP_APP
    || (parsed.schemaVersion !== 1 && parsed.schemaVersion !== 2)
    || typeof parsed.exportedAt !== 'string') {
    throw new Error('This is not a valid AI Foundations backup file.')
  }
  const restored = parseProgress(parsed.data)
  if (!restored) throw new Error('This is not a valid AI Foundations backup file.')
  return restored
}
