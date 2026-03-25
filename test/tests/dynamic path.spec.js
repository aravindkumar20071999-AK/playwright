const {test } = require("@playwright/test");

const { default: test } = require("@playwright/test");

// test('axis path',async({ page})=>{
// await page.goto ('https://www.amazon.in/');
// const getus =page.locator('//div[text()="Get to Know Us"]//parent::div//child::li');

// let texts=getus.allInnerTexts();
// await page.waitForTimeout(5000);
// console.log(texts)
// })

// test('webtable', async ({page})=>{

//     await page.goto('https://www.w3schools.com/html/html_tables.asp');
//     await page.waitForTimeout(1000);

//     let textContent  = await page.locator ('//table[1]//tr[3]//td[3]').textContent();
//     console.log(textContent);

// })
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('iphone');
  await page.getByRole('button', { name: 'iphone 17 pro', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'iPhone Air 256 GB: Thinnest' }).click();
  const page1 = await page1Promise;
  await page1.goto('https://www.amazon.in/iPhone-Air-256-GB-Promotion/dp/B0FQFBDQJ1/ref=sr_1_5?crid=1VDO8SLWPPMEU&dib=eyJ2IjoiMSJ9.zWDHrMUVyeYN-TLbL-WxuKK2scvqRq2AU76W6yZnXPg6lZ7Uw1JCZ166qI_zRIa-Ub9tpboY_3XbBhxHxEBwIEDeTnVj34wuCf-0eXjGasNZVyR2JFVmuLnCcsKw6vnNNVgBQ7QSpVKU4XI7wxEgsTR7-74h0sbOXVFyHhav6OBputtSdyYShG7sKL2KzwUDHw8lMZb_sgzimEad8qxiau1GYZvATFfz3TeUVHY-v1M.yvij4_6-JmH1C6rF_yPgWErnxWiZM7aE0a1kx2f9IWU&dib_tag=se&keywords=iphone%2B17%2Bpro&qid=1772372404&sprefix=iphone%2Caps%2C434&sr=8-5&th=1');
  await page1.getByRole('button', { name: 'Add to cart' }).click();
});


test ('Webtable', async({page})=>{

    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    await page.locator('//table[1]//tbody[1]//tr')
    await page.waitForTimeout(4000);
    
})

// Get the first table on the page
let table = document.querySelector("//table[1]//tbody[1]//tr");

// Get all rows of the table
let rows = table.rows;

// Extract 2nd and 3rd rows (index 1 and 2, since index 0 is the header)
let secondRow = rows[1];
let thirdRow = rows[2];

// Convert row cells into arrays of text
let secondRowData = Array.from(secondRow.cells).map(cell => cell.textContent);
let thirdRowData = Array.from(thirdRow.cells).map(cell => cell.textContent);

console.log("Second row data:", secondRowData);
console.log("Third row data:", thirdRowData);

test ('Pageload', async({page})=>{

    await page.goto('https://www.facebook.com/');
    await page.waitForTimeout(3000);
    await page.reload();
    await page.goForward();
    await page.goto ('https://www.amazon.in/');
    await page.goBack();

})

test('hover', async ({ page }) => {
  await page.goto('https://www.greenstechnologys.com/');

  // Hover on COURSES menu
  await page.locator('//a[text()="COURSES"]').hover();

  // Hover on Oracle submenu (instead of using brittle absolute XPath)
  await page.locator('//span[text()="Oracle Training"]').hover();

  // Click on Oracle RAC Training
  await page.locator('//span[text()="Oracle RAC Training"]').click();
});
