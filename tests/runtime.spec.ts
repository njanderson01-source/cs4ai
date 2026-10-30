import { expect, test } from 'playwright/test'

test('cold load and main navigation have no console errors, page errors, or failed local responses', async ({ page }) => {
  const consoleErrors: string[] = []
  const pageErrors: string[] = []
  const failedResponses: string[] = []
  const requests = new Set<string>()

  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('request', (request) => requests.add(request.url()))
  page.on('response', (response) => {
    if (response.url().startsWith('http://127.0.0.1:4173') && response.status() >= 400) {
      failedResponses.push(`${response.status()} ${response.url()}`)
    }
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()
  await page.getByRole('main').getByRole('button', { name: /Operating Systems and Software/ }).click()
  await page.getByRole('main').getByRole('button', { name: 'Lesson 1: What an Operating System Does' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Lesson 1: What an Operating System Does' })).toBeVisible()
  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await page.getByRole('main').getByRole('button', { name: /Offline Course Capstone: Evaluate an AI Tool Setup/ }).click()
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(11)

  expect(consoleErrors).toEqual([])
  expect(pageErrors).toEqual([])
  expect(failedResponses).toEqual([])
  expect(requests.size).toBeLessThan(80)
  console.log(`Cold-load and navigation request count: ${requests.size}`)
})
