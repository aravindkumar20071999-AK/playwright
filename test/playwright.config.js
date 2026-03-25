// playwright.config.js
module.export = {
  use: {
    headless: false,  // headed mode
    viewport: null,   // disables default 1280x720
    launchOptions: {
      args: ['--start-maximized'],  // full screen
    },
  },
};