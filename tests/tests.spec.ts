import { test, expect } from '@playwright/test';

const baseUrl = process.env.BASE_URL || 'http://localhost:8081';

test.describe('Docker Getting Started App', () => {

  test('App loads successfully', async ({ page }) => {
    await page.goto(baseUrl);
    await expect(page.locator('h1')).toContainText('Docker');
  });

  test('Add a todo', async ({ page }) => {
    await page.goto(baseUrl);
    await page.fill('input[placeholder="Add todo"]', 'Test automation');
    await page.keyboard.press('Enter');
    await expect(page.locator('.list-group-item')).toContainText('Test automation');
  });

  test('Delete a todo', async ({ page }) => {
    await page.goto(baseUrl);
    const todo = page.locator('.list-group-item').filter({ hasText: 'Test automation' });
    await todo.locator('button:has-text("Delete")').click();
    await expect(todo).toHaveCount(0);
  });

});
