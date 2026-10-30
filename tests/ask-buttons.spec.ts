import { expect, test } from 'playwright/test'
import { chooseOption, openLessonFromHome, questionCard } from './helpers'

test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

test('Ask Grok and Ask Kimi copy lesson + question + answer and send nothing over the network', async ({ page }) => {
  const externalRequests: string[] = []
  page.on('request', (request) => {
    const url = request.url()
    if (!url.startsWith('http://127.0.0.1:4173') && !url.startsWith('data:') && !url.startsWith('blob:')) {
      externalRequests.push(url)
    }
  })

  await page.goto('/')
  await openLessonFromHome(page, 1, 'CPU: The General-Purpose Processor')

  const q1 = questionCard(page, 'm1-l1-q1')
  const answer = /designed to run many different kinds of programs/
  await chooseOption(q1, answer)

  // Ask Grok copies the packet and reports honestly that nothing was sent
  await q1.getByRole('button', { name: 'Ask Grok — copy lesson, question, and your answer' }).click()
  await expect(q1.getByText(/Copied for Grok\. Paste it into Grok; nothing was sent automatically\./)).toBeVisible()

  const grokPacket = await page.evaluate(() => navigator.clipboard.readText())
  expect(grokPacket).toContain('=== LESSON ===')
  expect(grokPacket).toContain('CPU: The General-Purpose Processor')
  expect(grokPacket).toContain('1. Goal')
  expect(grokPacket).toContain('10. Recall cards')
  expect(grokPacket).toContain('=== QUESTION ===')
  expect(grokPacket).toContain('What does "general-purpose" mean when we describe a CPU?')
  expect(grokPacket).toContain('=== MY ANSWER ===')
  expect(grokPacket).toContain('It is designed to run many different kinds of programs by following whatever instructions it is given.')
  // The packet must not silently name a different service
  expect(grokPacket).not.toMatch(/Grok|Kimi/)

  // Ask Kimi copies the same lesson/question/answer packet for Kimi
  await q1.getByRole('button', { name: 'Ask Kimi — copy lesson, question, and your answer' }).click()
  await expect(q1.getByText(/Copied for Kimi\. Paste it into Kimi; nothing was sent automatically\./)).toBeVisible()
  const kimiPacket = await page.evaluate(() => navigator.clipboard.readText())
  expect(kimiPacket).toContain('=== LESSON ===')
  expect(kimiPacket).toContain('=== QUESTION ===')
  expect(kimiPacket).toContain('It is designed to run many different kinds of programs by following whatever instructions it is given.')

  // Changing the selected answer changes what is copied
  await chooseOption(q1, /only run one fixed program built into it/)
  await q1.getByRole('button', { name: 'Ask Grok — copy lesson, question, and your answer' }).click()
  const updatedPacket = await page.evaluate(() => navigator.clipboard.readText())
  expect(updatedPacket).toContain('It can only run one fixed program built into it.')

  // No automatic AI request: no request left the local preview server at any point
  expect(externalRequests).toEqual([])
})
