import { expect, test, type Page } from 'playwright/test'
import { chooseOption, openCapstone, questionCard, readStoredProgress } from './helpers'

const CORRECT: Record<string, RegExp> = {
  'm1-capstone-t1': /90 GB free is comfortably more than the 8 GB file/,
  'm1-capstone-t2': /It is marginal/,
  'm1-capstone-t3': /Fully offloading is impossible/,
  'm1-capstone-t4': /3\.5 GB quantized variant, with partial GPU offload/,
  'm1-capstone-t5': /Readiness: storage pass \(90 GB free vs 8 GB file\)/,
}

// Deliberately wrong choices for the failing attempt: t4 reviews Lesson 3, t5 reviews Lesson 5.
const WRONG: Record<string, RegExp> = {
  'm1-capstone-t4': /full 8 GB model fully on the GPU/,
  'm1-capstone-t5': /laptop is bad for AI and should be replaced/,
}

async function answerCapstone(page: Page, wrong = false) {
  for (const [questionId, correctName] of Object.entries(CORRECT)) {
    await chooseOption(questionCard(page, questionId), wrong && WRONG[questionId] ? WRONG[questionId] : correctName)
  }
  await page.getByRole('button', { name: 'Submit for automated scoring' }).click()
}

test('capstone: 3/5 fails below the 80% mark, queues review lessons, retake can pass at 100%', async ({ page }) => {
  await page.goto('/')
  await openCapstone(page)

  // Simulated scenario is clearly labelled
  await expect(page.getByText(/SIMULATED — all hardware and model details/)).toBeVisible()

  // Failing attempt: 3 of 5 correct => 60% < 80% pass mark
  await answerCapstone(page, true)
  const failResult = page.getByRole('status').filter({ hasText: 'You answered 3 of 5 correctly' })
  await expect(failResult).toContainText('60% — Not passed yet')
  await expect(failResult).toContainText('The pass mark is 80%')

  // The wrong t4 option's explanation names Lesson 3, so its exact review target is Lesson 3
  // (not the question's primary Lesson 4); t5's wrong option targets Lesson 5.
  const t4 = questionCard(page, 'm1-capstone-t4')
  await expect(t4.getByText('Not quite')).toBeVisible()
  await expect(t4.getByText(/Review Lesson 3 — GPU/).first()).toBeVisible()
  await expect(t4.getByRole('button', { name: 'Review the exact lesson — Module 1 · Lesson 3: GPU and Why AI Uses It' })).toBeVisible()
  const t5 = questionCard(page, 'm1-capstone-t5')
  await expect(t5.getByRole('button', { name: 'Review the exact lesson — Module 1 · Lesson 5: Case Study: Why a Model Will Not Run on This Laptop' })).toBeVisible()

  // Wrong tasks queue the exact earlier lessons named by the selected explanations (3 and 5)
  let progress = await readStoredProgress(page)
  expect(progress.lessonReviewQueue).toEqual(expect.arrayContaining(['m1-l3', 'm1-l5']))
  expect(progress.assessmentAttempts['m1-capstone']).toHaveLength(1)
  expect(progress.assessmentAttempts['m1-capstone'][0]).toMatchObject({ score: 60, passed: false })

  // Retake resets the form; a perfect attempt passes
  await page.getByRole('button', { name: /Retake assessment/ }).click({ noWaitAfter: true })
  await expect(page.getByRole('button', { name: 'Submit for automated scoring' })).toBeVisible()
  await answerCapstone(page)
  await expect(page.getByRole('status').filter({ hasText: 'You answered 5 of 5 correctly' })).toContainText('100% — Passed')

  progress = await readStoredProgress(page)
  expect(progress.assessmentAttempts['m1-capstone']).toHaveLength(2)
  expect(progress.assessmentAttempts['m1-capstone'][1]).toMatchObject({ score: 100, passed: true })

  // Attempt history shows both attempts
  await expect(page.getByRole('heading', { name: 'Saved attempt history' })).toBeVisible()
  await expect(page.getByText('60% — Not passed')).toBeVisible()
  await expect(page.getByText('100% — Passed').last()).toBeVisible()
})
