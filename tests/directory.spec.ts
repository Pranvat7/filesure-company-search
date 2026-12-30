import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.count')).toHaveText('600')
})

test('a former name opens the current record, with the correct CIN and saved state', async ({ page }) => {
  await page.getByRole('button', { name: 'Search tips' }).click()
  await page.getByRole('button', { name: 'Everline Foods' }).click()
  await expect(page.locator('.count')).toHaveText('1')
  await expect(page.locator('.alias')).toContainText('Everline Foods Pvt Ltd')
  await page.getByRole('button', { name: 'Quillon Agro India Private Limited' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('U91543WB1991PTC100411')
  await dialog.getByText('Save company').click()
  await page.keyboard.press('Escape')
  await page.reload()
  await page.getByRole('button', { name: /Saved companies/ }).click()
  await expect(page.locator('.record')).toHaveCount(1)
  await page.getByRole('button', { name: /Remove from saved/ }).click()
  await expect(page.getByText('No saved companies yet')).toBeVisible()
  await page.getByRole('button', { name: 'Browse companies' }).click()
  await expect(page.locator('.count')).toHaveText('600')
})

test('search, filters, sort and reset stay consistent on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  const input = page.getByRole('searchbox')
  await input.fill('Manthan Logistcs')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page.getByText(/Showing similar names/)).toBeVisible()
  await page.getByLabel('State', { exact: true }).selectOption('Telangana')
  await page.getByLabel('Status', { exact: true }).selectOption('Active')
  await page.getByLabel('Sort by').selectOption('Newest first')
  await expect(page.locator('.record')).toHaveCount(2)
  await expect(page.locator('.record').first()).toContainText('U98736TG2000PTC157129')
  await page.getByLabel('Status', { exact: true }).selectOption('Under Liquidation')
  await expect(page.getByText('No companies found')).toBeVisible()
  await page.getByRole('button', { name: 'Reset filters' }).click()
  await expect(input).toHaveValue('Manthan Logistcs')
  await expect(page.locator('.count')).toHaveText('7')
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(page.locator('.count')).toHaveText('600')
})

test('shortcut, exact CIN, copy and one-digit mismatch warning', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.keyboard.press('/')
  const input = page.getByRole('searchbox')
  await expect(input).toBeFocused()
  await input.fill('U91543WB1991PTC100412')
  await expect(page.getByText(/Possible CIN match/)).toBeVisible()
  await input.fill('U91543WB1991PTC100411')
  await expect(page.getByText(/Possible CIN match/)).toHaveCount(0)
  await page.getByRole('button', { name: /Copy CIN/ }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('U91543WB1991PTC100411')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('pagination restarts for a new query, including no results and long input', async ({ page }) => {
  await page.getByRole('button', { name: 'Page 60' }).click()
  await expect(page.locator('.record').last()).toContainText('U33535DL1998PTC182063')
  const input = page.getByRole('searchbox')
  await input.fill('bluepeak')
  await expect(page.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page')
  await input.fill('skddjkk000000')
  await expect(page.getByText('No companies found')).toBeVisible()
  await input.fill('x'.repeat(2000))
  await expect(page.getByText('Search is too long')).toBeVisible()
  await input.press('Escape')
  await expect(page.locator('.count')).toHaveText('600')
})

test('table, filters and cards fit narrow phones, tablets and laptops', async ({ page }) => {
  await page.getByLabel('State', { exact: true }).selectOption('Maharashtra')
  await page.getByLabel('Status', { exact: true }).selectOption('Under Liquidation')
  await page.getByLabel('Sort by').selectOption('Highest capital')
  for (const width of [320, 360, 375, 390, 430, 568, 740, 768, 900, 901, 1024, 1100, 1280, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    const overflow = await page.evaluate(() => {
      const outside = Array.from(document.querySelectorAll('td, .toolbar, .record, .identity > div, .pagination, .searchbox'))
        .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className)
      if (document.documentElement.scrollWidth > innerWidth) outside.push('document')
      return [...new Set(outside)]
    })
    expect.soft(overflow, 'Overflow at ' + width + 'px').toEqual([])
  }
})

test('directory errors can be retried without a reload', async ({ page }) => {
  await page.route('**/companies.csv', route => route.fulfill({ status: 503 }), { times: 1 })
  await page.reload()
  await expect(page.getByText(/Couldn’t load/)).toBeVisible()
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.locator('.count')).toHaveText('600')
})

test('check the record list for common accessibility failures', async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 844 })
    const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    const violations = report.violations.map(v => ({ issue: v.id, example: v.nodes[0]?.failureSummary, target: v.nodes[0]?.target }))
    expect.soft(violations, 'Accessibility at ' + width + 'px').toEqual([])
  }
})
