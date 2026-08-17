// @ts-check

 
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',
   workers:3,//it's using to run our test case parallely
  // Timeout for each test
  timeout: 50 * 1000,

  // Timeout for expect assertions
  expect: {
    timeout: 50 * 1000,
  },

  reporter: 'html',

  projects: [
    {
      name: 'safari',
      use: {
        channel1: 'webkit',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        video:'retain-on-failure',
        ignoreHTTPSErrors:true,
        permissions:['geolocation'],//Avoid popup
        ...devices["iPhone 11"]//run our test case on multiple devices
        //viewport:{width:720,height:720}//this is used for change the behaviour of the browser.
        //trace:'off',
        //Only failure test cases will be returned==trace:'retain-on-failure',
      }
    },
    {
      name: 'msedge',
      use: {
        channel: 'msedge',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        //...devices["Galaxy Note II"]
        //viewport:{width:720,height:720}//this is used for change the behaviour of the browser.
        //trace:'off',
        //Only failure test cases will be returned==trace:'retain-on-failure',
      }
    },

    {
      name: 'Chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        ignoreHTTPSErrors:true,
        //viewport:{width:720,height:720}//this is used for change the behaviour of the browser.
        ...devices["Galaxy Note 3"]
        //trace:'off',
        //Only failure test cases will be returned==trace:'retain-on-failure',
      }
    },
      {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        viewport:{width:720,height:720}//this is used for change the behaviour of the browser.
        //...devices["Galaxy Note 3"]

        //trace:'off',
        //Only failure test cases will be returned==trace:'retain-on-failure',
      },
    },
  ],
});
//npx playwright test file name.spec.js  --config playwright.config1.js  --project= chromium