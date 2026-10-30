import { expect, test } from 'playwright/test'
import { LESSONS, chooseOption, goHome, openLessonFromHome, questionCard } from './helpers'

const REQUIRED_SECTIONS: RegExp[] = [
  /^1\.\s*Goal$/,
  /^2\.\s*Why it matters for AI work$/,
  /^3\.\s*Plain explanation$/,
  /^4\.\s*Real-world analogy$/,
  /^5\.\s*Worked example/,
  /^6\.\s*Try it/,
  /^7\.\s*Common mistakes$/,
  /^8\.\s*Quick check$/,
  /^9\.\s*Key terms$/,
  /^10\.\s*Recall cards$/,
]

test('all five lessons open and show all ten required section headings', async ({ page }) => {
  await page.goto('/')

  for (const lesson of LESSONS) {
    await openLessonFromHome(page, lesson.number, lesson.title)
    for (const section of REQUIRED_SECTIONS) {
      await expect(
        page.getByRole('heading', { name: section }),
        `Lesson ${lesson.number} should show section ${String(section)}`,
      ).toBeVisible()
    }
    // Sources and freshness block with the last-checked date
    await expect(page.getByRole('heading', { name: 'Sources and freshness' })).toBeVisible()
    await expect(page.getByText(/Last checked: October 2026/).first()).toBeVisible()
    await goHome(page)
  }
})

test('lesson quick check gives feedback for right and wrong answers and completes the lesson', async ({ page }) => {
  await page.goto('/')
  await openLessonFromHome(page, 1, LESSONS[0].title)

  // Correct answer path
  const q1 = questionCard(page, 'm1-l1-q1')
  await chooseOption(q1, /designed to run many different kinds of programs/)
  await q1.getByRole('button', { name: 'Check answer' }).click()
  await expect(q1.getByRole('status')).toContainText('Correct')

  // Wrong answer path: explanation and a link to the exact lesson
  const q2 = questionCard(page, 'm1-l1-q2')
  await chooseOption(q2, /From permanent storage, directly, every time/)
  await q2.getByRole('button', { name: 'Check answer' }).click()
  await expect(q2.getByRole('status')).toContainText('Not quite')
  await expect(q2.getByRole('status')).toContainText('Correct answer: From RAM.')
  await q2.getByRole('button', { name: /Review the exact lesson/ }).click()
  // Lesson 1 reviewLessonId is the current lesson, so we stay on Lesson 1
  await expect(page.getByRole('heading', { level: 1, name: /Lesson 1: CPU/ })).toBeVisible()

  // Complete the remaining question; the complete button enables only when all are checked.
  // Navigating to the same lesson keeps quick-check state (q2 stays checked).
  const completeButton = page.getByRole('button', { name: 'Complete lesson & add recall cards' })
  await expect(completeButton).toBeDisabled()

  const q3 = questionCard(page, 'm1-l1-q3')
  await chooseOption(q3, /one programmable chip could replace/)
  await q3.getByRole('button', { name: 'Check answer' }).click()
  await expect(q3.getByRole('status')).toContainText('Correct')

  await expect(completeButton).toBeEnabled()
  await completeButton.click()
  await expect(page.getByRole('button', { name: 'Save updated quick-check result' })).toBeVisible()
  await expect(page.getByText('Completed', { exact: true })).toBeVisible()

  // Completion adds the lesson's 5 recall cards to today's review queue
  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByText('5 cards remaining')).toBeVisible()
})

test('quick check Try again resets the question without leaving the lesson', async ({ page }) => {
  await page.goto('/')
  await openLessonFromHome(page, 1, LESSONS[0].title)

  const q1 = questionCard(page, 'm1-l1-q1')
  await chooseOption(q1, /only run one fixed program/)
  await q1.getByRole('button', { name: 'Check answer' }).click()
  await expect(q1.getByRole('status')).toContainText('Not quite')
  await q1.getByRole('button', { name: 'Try again' }).click()

  await expect(q1.getByRole('status')).toHaveCount(0)
  await expect(q1.getByRole('button', { name: 'Check answer' })).toBeDisabled()
  await expect(q1.getByRole('radio').first()).toBeEnabled()
  await expect(q1.getByRole('radio').first()).not.toBeChecked()
  await expect(page.getByRole('heading', { level: 1, name: /Lesson 1: CPU/ })).toBeVisible()

  await chooseOption(q1, /designed to run many different kinds of programs/)
  await q1.getByRole('button', { name: 'Check answer' }).click()
  await expect(q1.getByRole('status')).toContainText('Correct')
})
