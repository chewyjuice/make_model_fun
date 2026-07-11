import { expect, test } from '@playwright/test'

test('shows an accessible empty model board', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', {
      name: 'Build the picture. Discover the maths.',
    }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Your model board' }),
  ).toBeVisible()
  await expect(page.getByText('Marble groups')).toBeVisible()
  await expect(
    page.getByText(/Amy has three times as many marbles/),
  ).toBeVisible()
})
