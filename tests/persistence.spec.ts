import { expect, test } from 'playwright/test'
import { addDays, completeLesson1, goHome, readStoredProgress, todayLocal } from './helpers'

test('progress survives a full page reload', async ({ page }) => {
  await page.goto('/')
  await completeLesson1(page)

  // Saved automatically before any export
  const before = await readStoredProgress(page)
  expect(before.completedLessons).toContain('m1-l1')
  expect(Object.keys(before.cards)).toHaveLength(5)

  await page.reload()

  // Module home shows the restored completion state
  await goHome(page)
  await expect(page.getByText('1 / 5', { exact: true })).toBeVisible()
  await page.getByRole('main').getByRole('button', { name: 'Lesson 1: CPU: The General-Purpose Processor' }).click()
  await expect(page.getByText('Completed', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Save updated quick-check result' })).toBeVisible()

  // Review queue still holds the 5 recall cards after reload
  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByText('5 cards remaining')).toBeVisible()
})

test('review cards: remembered advances to the next interval, forgotten restarts at 1 day', async ({ page }) => {
  await page.goto('/')
  await completeLesson1(page)

  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Your review queue' })).toBeVisible()
  await expect(page.getByText('5 cards remaining')).toBeVisible()

  const today = todayLocal()
  const tomorrow = addDays(today, 1)

  // First card: remember it -> leaves today's queue, scheduled 1 day out at step 1
  await expect(page.getByText('What does CPU stand for, and what is its job?')).toBeVisible()
  await page.getByRole('button', { name: 'Show answer' }).click()
  await expect(page.getByText(/Central processing unit; it executes the instructions/)).toBeVisible()
  await page.getByRole('button', { name: 'Remembered — schedule next review' }).click()
  await expect(page.getByText('4 cards remaining')).toBeVisible()

  // Next card: forget it -> restarts at the 1-day step
  await expect(page.getByText('What does "general-purpose" mean for a CPU?')).toBeVisible()
  await page.getByRole('button', { name: 'Show answer' }).click()
  await page.getByRole('button', { name: 'Forgot — restart at 1 day' }).click()
  await expect(page.getByText('3 cards remaining')).toBeVisible()

  const progress = await readStoredProgress(page)
  expect(progress.cards['M1L1-RC1']).toMatchObject({ step: 1, due: tomorrow })
  expect(progress.cards['M1L1-RC2']).toMatchObject({ step: 0, due: tomorrow })
  // Untouched cards are still due today
  expect(progress.cards['M1L1-RC3'].due).toBe(today)

  // Reviewed cards stay out of today's queue after a reload
  await page.reload()
  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByText('3 cards remaining')).toBeVisible()
})

test('legacy Module 1 progress migrates in the running app', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    window.localStorage.removeItem('ai-foundations-progress-v2')
    window.localStorage.setItem('ai-foundations-progress-v1', JSON.stringify({
      version: 1,
      completedLessons: ['m1-l1'],
      quizBest: { 'm1-l1': 100 },
      examAttempts: [{ score: 80, passed: true, completedAt: '2026-10-28T00:30:00.000Z' }],
      capstoneAttempts: [],
      cards: {},
      lessonReviewQueue: [],
      updatedAt: '2026-10-28T00:30:00.000Z',
    }))
  })
  await page.reload()
  await goHome(page)
  await expect(page.getByText('1 / 5', { exact: true })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Module progress summary' }).getByText('80%', { exact: true })).toBeVisible()
  const migrated = await readStoredProgress(page)
  expect(migrated.version).toBe(2)
  expect(migrated.assessmentAttempts['m1-exam'][0].score).toBe(80)
})
