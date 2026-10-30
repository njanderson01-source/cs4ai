import { expect, test } from 'playwright/test'
import { chooseOption, goHome, openExam, questionCard, readStoredProgress } from './helpers'

const CORRECT: Record<string, RegExp> = {
  'm1-exam-e1': /general-purpose processor that executes the instructions of every program/,
  'm1-exam-e2': /small number of powerful cores suited to varied/,
  'm1-exam-e3': /RAM — working space for what is open now/,
  'm1-exam-e4': /Free up drive space or use a machine with more free storage/,
  'm1-exam-e5': /vast numbers of similar independent operations/,
  'm1-exam-e6': /must fit in the memory the GPU can reach/,
  'm1-exam-e7': /Format support; storage fit; available-memory fit/,
  'm1-exam-e8': /numbers more compactly to reduce memory use/,
  'm1-exam-e9': /ran entirely on CPU\/RAM and exhausted it/,
  'm1-exam-e10': /A verdict, a resource, the supporting evidence, and a fix direction/,
}

// Deliberately wrong choices: e1 reviews Lesson 1, e9 reviews Lesson 5.
const WRONG: Record<string, RegExp> = {
  'm1-exam-e1': /It stores files permanently/,
  'm1-exam-e9': /The GPU is defective and must be replaced/,
}

test('module exam: exactly 8/10 gives 80% pass and wrong answers queue the exact lessons and cards', async ({ page }) => {
  await page.goto('/')
  await openExam(page)

  // 10 questions, submit disabled until all answered
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(10)
  const submit = page.getByRole('button', { name: 'Submit for automated scoring' })
  await expect(submit).toBeDisabled()

  for (const [questionId, correctName] of Object.entries(CORRECT)) {
    const card = questionCard(page, questionId)
    await chooseOption(card, WRONG[questionId] ?? correctName)
  }

  await expect(page.getByText('10 of 10 answered')).toBeVisible()
  await expect(submit).toBeEnabled()
  await submit.click()

  // Exactly 8 of 10 correct => 80% => pass at the 80% pass mark
  const result = page.getByRole('status').filter({ hasText: 'You answered 8 of 10 correctly' })
  await expect(result).toContainText('80% — Passed')

  // Wrong answers show per-option explanations and a link to the exact earlier lesson
  const e1 = questionCard(page, 'm1-exam-e1')
  await expect(e1.getByText('Not quite')).toBeVisible()
  await expect(e1.getByText(/Review Lesson 1 — CPU/).first()).toBeVisible()
  await e1.getByRole('button', { name: 'Review the exact lesson — Module 1 · Lesson 1: CPU: The General-Purpose Processor' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Lesson 1: CPU: The General-Purpose Processor' })).toBeVisible()

  // The wrong answers queue the exact earlier lessons (1 and 5) plus their recall cards
  const progress = await readStoredProgress(page)
  expect(progress.lessonReviewQueue).toEqual(expect.arrayContaining(['m1-l1', 'm1-l5']))
  expect(progress.assessmentAttempts['m1-exam']).toHaveLength(1)
  expect(progress.assessmentAttempts['m1-exam'][0].score).toBe(80)
  expect(progress.assessmentAttempts['m1-exam'][0].passed).toBe(true)

  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Your review queue' })).toBeVisible()
  const revisit = page.getByRole('region', { name: 'Lessons to revisit' })
  await expect(revisit.getByText('Module 1 · Lesson 1: CPU: The General-Purpose Processor')).toBeVisible()
  await expect(revisit.getByText('Module 1 · Lesson 5: Case Study: Why a Model Will Not Run on This Laptop')).toBeVisible()
  // 5 cards from Lesson 1 + 4 cards from Lesson 5 are due today
  await expect(page.getByText('9 cards remaining')).toBeVisible()

  // Attempt history persists on the exam screen
  await goHome(page)
  await openExam(page)
  await expect(page.getByRole('heading', { name: 'Saved attempt history' })).toBeVisible()
  await expect(page.getByText('80% — Passed').last()).toBeVisible()
})
