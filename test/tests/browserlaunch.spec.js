const { test, expect } = require('@playwright/test')

//test('dropdown', async ({ page }) => {
//  await page.goto('https://www.facebook.com/');
//  await page.locator('(//a[@role="button"])[2]').click();
//  await page.waitForTimeout(1000)
//  await page.screenshot({path:'img3.png'})
//  await page.locator('//input[@name="firstname"]').fill('Kumar')
//  await page.waitForTimeout(1000)
//  const day = await page.locator('#day');
//  console.log("dropdown day is displayed: " + await day.isVisible());
//  console.log("dropdown day is enabled: " + await day.isEnabled());
//  day.selectOption({index:9})
 
//  const month = await page.locator('#month');
//  month.selectOption({value:'5'})

//  const year = await page.locator('#year');
//  year.selectOption({label:'2000'})
//  await page.waitForTimeout(1000)
//  await page.screenshot({path:'img5.png'});


//  await page.waitForTimeout(2000)
// })



// //test('allElementtext', async ({ page }) => {
//   await page.goto('https://www.amazon.in/');

//   await page.locator("//a[text()='Mobiles']").click();
//   await page.locator("//span[text()='Mobile Broadband Devices']").click();
//   const data = page.locator("//div[@class='a-section octopus-pc-asin-title']");
//   await data.first().waitFor();

//   const allTexts = await data.allInnerTexts();
//   console.log(allTexts);

//   await page.waitForTimeout(6000);

// });

// //test('locato', async ({page}) => {
//   await page.goto('https://www.instagram.com')
//   await page.locator('/html/body/div[1]/div/div/div[2]/div/div/div[1]/div[1]/div/div/div/div[3]/div/div/div/div/div/div/div/div/div/div/div[2]/form/div/div[1]/div/div[1]/div/div/div/input').fill('9176188928')
//   await waitForTimeout(3000);
// });

test('test', async ({ page }) => {
  await page.goto('https://www.redbus.in/');
  await page.waitForTimeout(10000);
  await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();
  await page.getByText('Chennai').first().click();
  await page.getByRole('heading', { name: 'Tiruchirapalli' }).click();
  await page.getByRole('combobox', { name: 'Select Date of Journey.' }).click();
  await page.getByRole('button', { name: 'Friday, February 27,' }).click();
  await page.getByRole('button', { name: 'Search buses' }).click();
  await page.locator('div').filter({ hasText: 'Koyambedu Tiruchirapalli 569' }).nth(3).click();
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.getByRole('button', { name: 'View seats for ACLS Navigator' }).click();
  await page.getByLabel('Login to get exciting offers').getByLabel('Close').click();
  await page.getByRole('button', { name: 'Seat number U1, upper deck,' }).click();
  await page.getByRole('button', { name: 'Select boarding & dropping' }).click();
  await page.getByRole('radio', { name: '21:20 ACLS TRAVELS Koyambedu' }).first().click();
  await page.getByRole('radio', { name: '03:20, 28 Feb SRM Medical' }).click();
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
});



