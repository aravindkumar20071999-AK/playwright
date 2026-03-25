const {test} =require('@playwright/test');
const { chromium } = require ('playwright');
const LoginPage = require ('C:/Users/Hp/Playwright testing/Base/playwright-report/xslx/OrangeHRMlogin page')// Use ./ for same folder


describe("OrangeHRM Login Tests", function () {
  let browser;
  let page;
  let hrmLogin;

  this.timeout(30000);

  before(async function () {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();
    
    hrmLogin = new LoginPage(page);
    
    // Use the method name defined in your class
    await hrmLogin.openURL(); 
  });

  it('Should login successfully using POM', async function () {
    await hrmLogin.login('Admin', 'admin123');
    await page.waitForTimeout(2000); 
  });

  after(async function () {
    
      await browser.close();
    
  });
});