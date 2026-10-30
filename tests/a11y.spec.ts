import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from 'playwright/test'
import { chooseOption, openExam, openLessonFromHome, questionCard } from './helpers'

async function expectNoViolations(page: Page, viewName: string) {
  const results = await new AxeBuilder({ page }).analyze()
  expect(
    results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join('; ')}`),
    `axe found accessibility violations on ${viewName}`,
  ).toEqual([])
}

test('axe scan: home', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()
  await page.screenshot({ path: 'test-results/full-course-home-desktop.png', fullPage: true })
  await expectNoViolations(page, 'home')
})

test('axe scan: lesson (with answered quick check)', async ({ page }) => {
  await page.goto('/')
  await openLessonFromHome(page, 1, 'CPU: The General-Purpose Processor')
  const q1 = questionCard(page, 'm1-l1-q1')
  await chooseOption(q1, /designed to run many different kinds of programs/)
  await q1.getByRole('button', { name: 'Check answer' }).click()
  await expect(q1.getByRole('status')).toContainText('Correct')
  await expectNoViolations(page, 'lesson')
})

test('axe scan: assessment (scored exam result)', async ({ page }) => {
  await page.goto('/')
  await openExam(page)
  for (const id of ['m1-exam-e1', 'm1-exam-e2', 'm1-exam-e3', 'm1-exam-e4', 'm1-exam-e5', 'm1-exam-e6', 'm1-exam-e7', 'm1-exam-e8', 'm1-exam-e9', 'm1-exam-e10']) {
    await questionCard(page, id).getByRole('radio').first().check()
  }
  await page.getByRole('button', { name: 'Submit for automated scoring' }).click()
  await expect(page.getByRole('status').filter({ hasText: /of 10 correctly/ })).toBeVisible()
  await expectNoViolations(page, 'assessment')
})

test('axe scan: review queue', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /^Review/ }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Your review queue' })).toBeVisible()
  await expectNoViolations(page, 'review')
})

test('axe scan: glossary (with search active)', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Glossary', exact: true }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Key terms' })).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search glossary terms and definitions' }).fill('VRAM')
  await expect(page.getByText(/Showing \d+ of \d+ terms/)).toBeVisible()
  await expectNoViolations(page, 'glossary')
})

test('axe scan: backup and restore', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Backup', exact: true }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Backup and restore' })).toBeVisible()
  await expectNoViolations(page, 'backup')
})

test('axe scan: module overview', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('main').getByRole('button', { name: /Operating Systems and Software/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Operating Systems and Software' })).toBeVisible()
  await page.screenshot({ path: 'test-results/module-overview-desktop.png', fullPage: true })
  await expectNoViolations(page, 'module overview')
})

test('axe scan: offline course capstone', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('main').getByRole('button', { name: /Offline Course Capstone: Evaluate an AI Tool Setup/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Offline Course Capstone: Evaluate an AI Tool Setup' })).toBeVisible()
  await expectNoViolations(page, 'offline course capstone')
})
