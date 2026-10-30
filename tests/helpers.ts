import { expect, type Locator, type Page } from 'playwright/test'

export const LESSONS = [
  { id: 'm1-l1', number: 1, title: 'CPU: The General-Purpose Processor' },
  { id: 'm1-l2', number: 2, title: 'RAM vs Storage: Working Space vs Keeping Data' },
  { id: 'm1-l3', number: 3, title: 'GPU and Why AI Uses It' },
  { id: 'm1-l4', number: 4, title: 'Running Locally: Models, Memory, and Laptop Limits' },
  { id: 'm1-l5', number: 5, title: 'Case Study: Why a Model Will Not Run on This Laptop' },
] as const

export function questionCard(page: Page, questionId: string): Locator {
  return page.locator(`fieldset[data-question-id="${questionId}"]`)
}

export async function chooseOption(card: Locator, optionName: string | RegExp) {
  await card.getByRole('radio', { name: optionName }).check()
}

export async function openModule1FromCourse(page: Page) {
  await page.getByRole('main').getByRole('button', { name: /Hardware Basics for AI Work/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Hardware Basics for AI Work' })).toBeVisible()
}

/** Opens a lesson from the Module 1 home learning path, entering Module 1 first when needed. */
export async function openLessonFromHome(page: Page, number: number, title: string) {
  const button = page.getByRole('main').getByRole('button', { name: `Lesson ${number}: ${title}` })
  if (await button.count() === 0) await openModule1FromCourse(page)
  await page.getByRole('main').getByRole('button', { name: `Lesson ${number}: ${title}` }).click()
  await expect(page.getByRole('heading', { level: 1, name: `Lesson ${number}: ${title}` })).toBeVisible()
}

export async function goHome(page: Page) {
  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()
  await openModule1FromCourse(page)
}

export async function openExam(page: Page) {
  const button = page.getByRole('main').getByRole('button', { name: /Hardware Basics Module Exam/ })
  if (await button.count() === 0) await openModule1FromCourse(page)
  await page.getByRole('main').getByRole('button', { name: /Hardware Basics Module Exam/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Hardware Basics Module Exam' })).toBeVisible()
}

export async function openCapstone(page: Page) {
  const button = page.getByRole('main').getByRole('button', { name: /Capstone: Can This Computer Run This Model\?/ })
  if (await button.count() === 0) await openModule1FromCourse(page)
  await page.getByRole('main').getByRole('button', { name: /Capstone: Can This Computer Run This Model\?/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Capstone: Can This Computer Run This Model?' })).toBeVisible()
}

/** Answers and checks all three quick-check questions of Lesson 1, then completes the lesson. */
export async function completeLesson1(page: Page) {
  await goHome(page)
  await openLessonFromHome(page, 1, LESSONS[0].title)

  const q1 = questionCard(page, 'm1-l1-q1')
  await chooseOption(q1, /designed to run many different kinds of programs/)
  await q1.getByRole('button', { name: 'Check answer' }).click()
  await expect(q1.getByRole('status')).toContainText('Correct')

  const q2 = questionCard(page, 'm1-l1-q2')
  await chooseOption(q2, /A\.\s*From RAM\./)
  await q2.getByRole('button', { name: 'Check answer' }).click()
  await expect(q2.getByRole('status')).toContainText('Correct')

  const q3 = questionCard(page, 'm1-l1-q3')
  await chooseOption(q3, /one programmable chip could replace/)
  await q3.getByRole('button', { name: 'Check answer' }).click()
  await expect(q3.getByRole('status')).toContainText('Correct')

  await page.getByRole('button', { name: 'Complete lesson & add recall cards' }).click()
  await expect(page.getByRole('button', { name: 'Save updated quick-check result' })).toBeVisible()
  await expect(page.getByText('Completed', { exact: true })).toBeVisible()
}

export function todayLocal(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function addDays(dateString: string, days: number): string {
  const date = new Date(`${dateString}T00:00:00.000Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export type StoredCard = { id: string; lessonId: string; step: number; due: string | null }
export type StoredAttempt = { score: number; passed: boolean; completedAt: string }
export type StoredProgress = {
  version: number
  completedLessons: string[]
  quizBest: Record<string, number>
  assessmentAttempts: Record<string, StoredAttempt[]>
  cards: Record<string, StoredCard>
  lessonReviewQueue: string[]
  updatedAt: string
}

export async function readStoredProgress(page: Page): Promise<StoredProgress> {
  const raw = await page.evaluate(() => window.localStorage.getItem('ai-foundations-progress-v2'))
  expect(raw, 'progress should be stored in localStorage').not.toBeNull()
  return JSON.parse(raw as string) as StoredProgress
}
