import { test, expect } from '@playwright/test';

test('add to cart process', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  await page.getByRole('link', { name: 'Signup / Login' }).click();

  const email = `aravind${Date.now()}@test.com`;

  await page.getByRole('textbox', { name: 'Name' }).fill('Aravindkumar');
  await page.getByPlaceholder('Email Address').fill(email);
  await page.getByRole('button', { name: 'Signup' }).click();

  await page.getByRole('radio', { name: 'Mr.' }).check();
  await page.getByRole('textbox', { name: 'Password *' }).fill('Aravind@123');

  await page.locator('#days').selectOption('15');
  await page.locator('#months').selectOption('10');
  await page.locator('#years').selectOption('1999');

  await page.getByRole('textbox', { name: 'First name *' }).fill('Aravind');
  await page.getByRole('textbox', { name: 'Last name *' }).fill('Kumar');
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('Avadi');

  await page.getByRole('textbox', { name: 'State *' }).fill('Tamilnadu');
  await page.getByRole('textbox', { name: 'City *' }).fill('Chennai');
  await page.locator('#zipcode').fill('600001');
  await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('9876543210');

  await page.getByRole('button', { name: 'Create Account' }).click();
  await page.getByRole('link', { name: 'Continue' }).click();

  // Add product
  await page.getByText('Add to cart').first().click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();

  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByText('Proceed To Checkout').click();
  await page.getByRole('link', { name: 'Place Order' }).click();

  await page.locator('input[name="name_on_card"]').fill('Aravind');
  await page.locator('input[name="card_number"]').fill('1234567812345678');
  await page.getByRole('textbox', { name: 'ex.' }).fill('534');
  await page.getByRole('textbox', { name: 'MM' }).fill('03');
  await page.getByRole('textbox', { name: 'YYYY' }).fill('2030');

  await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();

  await page.screenshot({ path: 'screenshotcart.png' });

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download Invoice' }).click()
  ]);

  await download.saveAs('invoice.pdf');
});