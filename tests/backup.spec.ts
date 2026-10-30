import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { expect, test } from 'playwright/test'
import { completeLesson1, goHome, readStoredProgress } from './helpers'

async function openBackup(page: import('playwright/test').Page) {
  await page.getByRole('button', { name: 'Backup', exact: true }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Backup and restore' })).toBeVisible()
}

test('JSON export downloads a valid backup that restores through the file input', async ({ page }) => {
  await page.goto('/')
  await completeLesson1(page)
  const exported = await readStoredProgress(page)

  await openBackup(page)
  await expect(page.getByText(/Progress saves automatically in this browser on this device/)).toBeVisible()

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export JSON backup' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toMatch(/^ai-foundations-backup-\d{4}-\d{2}-\d{2}\.json$/)
  const backupPath = path.join(os.tmpdir(), `ai-foundations-test-${Date.now()}.json`)
  await download.saveAs(backupPath)
  await expect(page.getByText('Backup exported. Keep the JSON file somewhere safe.')).toBeVisible()

  // The downloaded file is a valid, self-describing backup
  const backup = JSON.parse(await fs.readFile(backupPath, 'utf8'))
  expect(backup.app).toBe('ai-foundations')
  expect(backup.schemaVersion).toBe(2)
  expect(backup.data.completedLessons).toEqual(exported.completedLessons)

  // Simulate data loss: wipe storage and reload
  await page.evaluate(() => window.localStorage.clear())
  await page.reload()
  await goHome(page)
  await expect(page.getByRole('region', { name: 'Module progress summary' }).getByText('0 / 5', { exact: true })).toBeVisible()

  // Restore through the file input
  await openBackup(page)
  await page.locator('#backup-file').setInputFiles(backupPath)
  await expect(page.getByText('Backup validated and restored successfully.')).toBeVisible()

  await goHome(page)
  await expect(page.getByRole('region', { name: 'Module progress summary' }).getByText('1 / 5', { exact: true })).toBeVisible()
  const restored = await readStoredProgress(page)
  expect(restored.completedLessons).toContain('m1-l1')
  expect(Object.keys(restored.cards)).toHaveLength(5)

  // Invalid files are rejected with an honest error and do not clobber progress
  const badPath = path.join(os.tmpdir(), `ai-foundations-bad-${Date.now()}.json`)
  await fs.writeFile(badPath, JSON.stringify({ app: 'something-else', data: {} }))
  await openBackup(page)
  await page.locator('#backup-file').setInputFiles(badPath)
  await expect(page.getByText('This is not a valid AI Foundations backup file.')).toBeVisible()
  const afterBadImport = await readStoredProgress(page)
  expect(afterBadImport.completedLessons).toContain('m1-l1')

  await fs.unlink(backupPath).catch(() => {})
  await fs.unlink(badPath).catch(() => {})
})
