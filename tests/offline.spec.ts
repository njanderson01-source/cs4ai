import { expect, test } from 'playwright/test'
import { openLessonFromHome } from './helpers'

test('PWA: app reloads offline once the service worker is active and controlling', async ({ page, context }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()

  // Manifest and service worker are wired up for installability
  const manifest = await page.evaluate(async () => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')
    if (!link) return null
    const response = await fetch(link.href)
    return response.json()
  })
  expect(manifest?.name).toBe('AI Foundations')
  expect(manifest?.display).toBe('standalone')

  // Wait until the service worker is active AND controls this page (clientsClaim).
  // If the first load finished before the SW claimed clients, one reload puts it in control.
  const swInControl = async () => {
    if (!('serviceWorker' in navigator)) return false
    const registration = await navigator.serviceWorker.ready
    return Boolean(registration.active) && Boolean(navigator.serviceWorker.controller)
  }
  try {
    await page.waitForFunction(swInControl, undefined, { timeout: 30_000 })
  } catch {
    await page.reload()
    await page.waitForFunction(swInControl, undefined, { timeout: 30_000 })
  }

  // Exercise a lesson while online so the SPA is warm, then go offline entirely
  await openLessonFromHome(page, 1, 'CPU: The General-Purpose Processor')
  await context.setOffline(true)

  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()

  // Core app functions still work offline: open a lesson and answer a quick check
  await openLessonFromHome(page, 3, 'GPU and Why AI Uses It')
  await expect(page.getByRole('heading', { name: /^8\.\s*Quick check$/ })).toBeVisible()
  await page.screenshot({ path: 'test-results/offline-lesson.png', fullPage: false })

  // The separate course capstone is bundled and works offline as a simulation.
  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await page.getByRole('main').getByRole('button', { name: /Offline Course Capstone: Evaluate an AI Tool Setup/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Offline Course Capstone: Evaluate an AI Tool Setup' })).toBeVisible()
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(11)

  // The last module and final course exam are bundled too, not fetched on demand.
  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await page.getByRole('main').getByRole('button', { name: /Cloud and AI Services Basics/ }).click()
  await page.getByRole('main').getByRole('button', { name: 'Lesson 1: Cloud Computing and AI Services' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Lesson 1: Cloud Computing and AI Services' })).toBeVisible()
  const lastModuleQuestion = page.locator('fieldset[data-question-id="m11-l1-q1"]')
  await lastModuleQuestion.getByRole('radio').first().check()
  await lastModuleQuestion.getByRole('button', { name: 'Check answer' }).click()
  await expect(lastModuleQuestion.getByRole('status')).toBeVisible()

  await page.getByRole('button', { name: 'AI Foundations course home' }).click()
  await page.getByRole('main').getByRole('button', { name: /Final Course Exam/ }).click()
  await expect(page.locator('fieldset[data-question-id]')).toHaveCount(22)
  for (const question of await page.locator('fieldset[data-question-id]').all()) {
    await question.getByRole('radio').first().check()
  }
  await page.getByRole('button', { name: 'Submit for automated scoring' }).click()
  await expect(page.getByRole('status').filter({ hasText: /of 22 correctly/ })).toBeVisible()

  await context.setOffline(false)
})
