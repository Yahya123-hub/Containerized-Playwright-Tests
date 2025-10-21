import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
test.describe.configure({ mode: 'serial' });

const baseUrl = process.env.BASE_URL || 'http://app:8000';

async function login(page: Page) {
  await page.goto(baseUrl);
  await page.getByPlaceholder('Enter username').fill('yahya');
  await page.getByPlaceholder('Enter password').fill('cd677919');
  await page.getByRole('button', {name : 'Log in'}).click()
  await expect(page.getByText('Focalboard')).toBeVisible();
}

test.beforeAll(async ({ browser }) => {
  const authPath = 'auth.json';
  if (!fs.existsSync(authPath)) {
    const page = await browser.newPage();
    await login(page);
    await page.context().storageState({ path: authPath });
    await page.close();
    console.log('✅ Auth session saved to auth.json');
  } else {
    console.log('ℹ️ Using existing auth.json session');
  }
});

if (fs.existsSync('auth.json')) {
  test.use({ storageState: 'auth.json' });
}

test('Focalboard home loads', async ({ page }) => {
  await page.goto(baseUrl);
  await expect(page.getByText('Focalboard')).toBeVisible();
});


test('Create card workflow', async({page})=>{

  await page.goto(baseUrl);
  await page.locator('.add-board').click();
  await page.getByRole('button', {name : 'Create an empty board'}).click()
  await expect(page.getByPlaceholder('Untitled board')).toBeVisible()
  
  const cards =['To Do', 'In Progress', 'Done']

  for(const card of cards){
    await page.getByText('+ Add a group', {exact:true}).click()
    await expect(page.getByTitle('New group')).toBeVisible()
    await page.getByTitle('New group').fill(card)
    await expect(page.getByTitle(card)).toBeVisible()
  }

  await page.getByText('+ New', {exact:true}).nth(1).click()
  await page.getByPlaceholder('Untitled', {exact :true}).fill("Test1")
  await page.getByTestId('preview-element').nth(0).click();
  await page.keyboard.type('Test2');
  await page.getByText("Send", {exact:true}).click()
  await expect(page.getByText('Test2', {exact:true})).toBeVisible()
  await page.getByTestId('preview-element').nth(1).click();
  await page.keyboard.type('Test3');
  await page.getByRole('button', {name : 'Close dialog'}).click()

  const card = page.locator('.KanbanCard', { hasText: 'Test1' });
  const targetColumn = page.locator('.octo-board-column').nth(2)
  await card.dragTo(targetColumn)
  await expect(targetColumn.getByText('Test1')).toBeVisible();
  
})
