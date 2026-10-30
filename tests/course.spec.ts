import { expect, test } from 'playwright/test'
import { questionCard, readStoredProgress } from './helpers'

test('complete course path opens Modules 2 and 11 and both course assessments', async ({ page }) => {
  await page.goto('/')
  const main = page.getByRole('main')
  await expect(main.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()
  await expect(main.locator('ol > li')).toHaveCount(11)

  await main.getByRole('button', { name: /Operating Systems and Software/ }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Operating Systems and Software' })).toBeVisible()
  for (const stage of ['Introduction to Fundamentals', 'Core Methodologies', 'Advanced Techniques', 'Final Project & Assessment']) {
    await expect(main.getByRole('heading', { name: new RegExp(`^\\d ${stage}$`) })).toBeVisible()
  }
  await main.getByRole('button', { name: 'Lesson 1: What an Operating System Does' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Lesson 1: What an Operating System Does' })).toBeVisible()
  await expect(main.getByText(/Module 2 · Introduction to Fundamentals/)).toBeVisible()

  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await main.getByRole('button', { name: /Cloud and AI Services Basics/ }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Cloud and AI Services Basics' })).toBeVisible()
  await expect(main.getByRole('button', { name: /Lesson 5: Case Study:/ })).toBeVisible()

  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await main.getByRole('button', { name: /Offline Course Capstone: Evaluate an AI Tool Setup/ }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Offline Course Capstone: Evaluate an AI Tool Setup' })).toBeVisible()
  await expect(main.getByText('Course assessment · Offline simulation')).toBeVisible()
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(11)

  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await main.getByRole('button', { name: /Final Course Exam/ }).click()
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(22)
  for (const question of await page.locator('fieldset[data-question-id]').all()) {
    await question.getByRole('radio').first().check()
  }
  await page.getByRole('button', { name: 'Submit for automated scoring' }).click()
  await expect(page.getByRole('status').filter({ hasText: /of 22 correctly/ })).toBeVisible()
  const progress = await readStoredProgress(page)
  expect(progress.assessmentAttempts['course-final-exam']).toHaveLength(1)
})

test('Module 11 quick check supports immediate Try again through the shared lesson component', async ({ page }) => {
  await page.goto('/')
  const main = page.getByRole('main')
  await main.getByRole('button', { name: /Cloud and AI Services Basics/ }).click()
  await main.getByRole('button', { name: 'Lesson 1: Cloud Computing and AI Services' }).click()
  const first = page.locator('fieldset[data-question-id="m11-l1-q1"]')
  await first.getByRole('radio').first().check()
  await first.getByRole('button', { name: 'Check answer' }).click()
  await first.getByRole('button', { name: 'Try again' }).click()
  await expect(first.getByRole('status')).toHaveCount(0)
  await expect(first.getByRole('radio').first()).toBeEnabled()
  await expect(first.getByRole('radio').first()).not.toBeChecked()
  await expect(questionCard(page, 'm11-l1-q1')).toBeVisible()
})
