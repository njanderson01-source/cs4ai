import { expect, test } from 'playwright/test'
import { goHome, openExam, openLessonFromHome } from './helpers'

test.describe('mobile 390px layout', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  async function expectNoHorizontalOverflow(page: import('playwright/test').Page) {
    const overflow = await page.evaluate(() => {
      const el = document.scrollingElement ?? document.documentElement
      return { scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }
    })
    expect(
      overflow.scrollWidth,
      `page should not overflow horizontally at 390px (scrollWidth ${overflow.scrollWidth} > ${overflow.clientWidth})`,
    ).toBeLessThanOrEqual(overflow.clientWidth + 1)
  }

  test('no horizontal overflow on home, lesson, and exam at 390px', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Build the foundations for AI evaluation work.' })).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.screenshot({ path: 'test-results/mobile-390-home.png', fullPage: true })

    await openLessonFromHome(page, 4, 'Running Locally: Models, Memory, and Laptop Limits')
    await expectNoHorizontalOverflow(page)

    await goHome(page)
    await openExam(page)
    // Answer one question so the sticky submit bar renders as it would in use
    await page.locator('fieldset[data-question-id="m1-exam-e1"]').getByRole('radio').first().check()
    await expectNoHorizontalOverflow(page)
  })
})

test('keyboard: skip link is the first tab stop and moves focus to the main content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible() // visible once focused (not translated off-screen)

  await page.keyboard.press('Enter')
  const activeId = await page.evaluate(() => document.activeElement?.id)
  expect(activeId).toBe('main-content')
  // Hash navigation landed on the main content anchor
  expect(page.url()).toContain('#main-content')
})

test('responsive course, module, and lesson views do not overflow at 375, 768, 1024, or 1440px', async ({ page }) => {
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const expectWidth = async () => {
      const dimensions = await page.evaluate(() => ({
        scroll: (document.scrollingElement ?? document.documentElement).scrollWidth,
        client: (document.scrollingElement ?? document.documentElement).clientWidth,
      }))
      expect(dimensions.scroll, `course should not overflow at ${width}px`).toBeLessThanOrEqual(dimensions.client + 1)
    }

    await expectWidth()
    await page.getByRole('main').getByRole('button', { name: /Operating Systems and Software/ }).click()
    await expectWidth()
    await page.getByRole('main').getByRole('button', { name: 'Lesson 1: What an Operating System Does' }).click()
    await expectWidth()
  }
})
