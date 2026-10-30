import { describe, expect, it } from 'vitest'
import { createDefaultProgress, LEGACY_STORAGE_KEY, loadProgress, parseBackup, saveProgress, serializeBackup, STORAGE_KEY } from './progress'
import type { StorageLike } from './progress'

class MemoryStorage implements StorageLike {
  private values = new Map<string, string>()
  getItem(key: string) { return this.values.get(key) ?? null }
  setItem(key: string, value: string) { this.values.set(key, value) }
}

const attempt = { score: 80, passed: true, completedAt: '2026-10-28T00:30:00.000Z' }

function legacyProgress() {
  return {
    version: 1,
    completedLessons: ['m1-l1'],
    quizBest: { 'm1-l1': 100 },
    examAttempts: [attempt],
    capstoneAttempts: [],
    cards: {},
    lessonReviewQueue: [],
    updatedAt: '2026-10-28T00:00:00.000Z',
  }
}

describe('progress persistence and backups', () => {
  it('saves and reloads version 2 progress', () => {
    const storage = new MemoryStorage()
    const progress = createDefaultProgress('2026-10-28T00:00:00.000Z')
    progress.completedLessons = ['m1-l1']
    progress.assessmentAttempts = { 'm1-exam': [attempt] }
    expect(saveProgress(progress, storage)).toBe(true)
    expect(loadProgress(storage)).toEqual(progress)
  })

  it('falls back safely when saved data is corrupt', () => {
    const storage = new MemoryStorage()
    storage.setItem(STORAGE_KEY, '{broken')
    const loaded = loadProgress(storage)
    expect(loaded.version).toBe(2)
    expect(loaded.completedLessons).toEqual([])
  })

  it('migrates Module 1 local progress without losing lesson or exam history', () => {
    const storage = new MemoryStorage()
    storage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacyProgress()))
    const loaded = loadProgress(storage)
    expect(loaded.version).toBe(2)
    expect(loaded.completedLessons).toEqual(['m1-l1'])
    expect(loaded.assessmentAttempts['m1-exam']).toEqual([attempt])
    expect(loaded.assessmentAttempts['m1-capstone']).toBeUndefined()
  })

  it('round-trips a valid version 2 backup', () => {
    const progress = createDefaultProgress('2026-10-28T00:00:00.000Z')
    progress.quizBest = { 'm1-l1': 100 }
    const restored = parseBackup(serializeBackup(progress, '2026-10-28T01:00:00.000Z'))
    expect(restored).toEqual(progress)
  })

  it('imports and migrates a valid legacy backup', () => {
    const raw = JSON.stringify({
      app: 'ai-foundations',
      schemaVersion: 1,
      exportedAt: '2026-10-28T01:00:00.000Z',
      data: legacyProgress(),
    })
    const restored = parseBackup(raw)
    expect(restored.version).toBe(2)
    expect(restored.assessmentAttempts['m1-exam']).toEqual([attempt])
  })

  it('rejects invalid backups instead of replacing progress', () => {
    expect(() => parseBackup('{"app":"other","data":{}}')).toThrow('valid AI Foundations backup')
    expect(() => parseBackup('not json')).toThrow()
    expect(() => parseBackup(JSON.stringify({
      app: 'ai-foundations',
      schemaVersion: 2,
      exportedAt: '2026-10-28T01:00:00.000Z',
      data: { ...createDefaultProgress(), assessmentAttempts: { broken: [null] } },
    }))).toThrow('valid AI Foundations backup')

    for (const step of [-1, 6]) {
      expect(() => parseBackup(JSON.stringify({
        app: 'ai-foundations',
        schemaVersion: 2,
        exportedAt: '2026-10-28T01:00:00.000Z',
        data: {
          ...createDefaultProgress(),
          cards: { broken: { id: 'broken', lessonId: 'm1-l1', step, due: null } },
        },
      }))).toThrow('valid AI Foundations backup')
    }
  })
})
