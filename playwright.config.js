// @ts-check

 
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  // Timeout for each test
  timeout: 50 * 1000,

  // Timeout for expect assertions
  expect: {
    timeout: 50 * 1000,

  },
  reporter: [
    ['line'],
    ['allure-playwright'],
    ['html']
  ],
  use: {
    browserName: 'chromium',
    //browserName: 'firefox',
    //channel: 'msedge',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    //trace: 'off',
    //Only failure test cases will be returned == trace: 'retain-on-failure',
  },

});
