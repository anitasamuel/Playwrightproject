import { devices } from '@playwright/test';

//Configuration
const config = ({
  testDir: "./tests",
  retries: 1,
  workers: 3,
  timeout: 60000,
  expect: {
    timeout: 5000
  },
  reporter: "html",
 
  projects: [
    {
      name: "safari",
      use: {
        browserName: "webkit",
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'on'
      },
    },

    {
      name: "chrome",
      use: {
        browserName: "chromium",
        headless: false,
        screenshot: 'on',
        trace: 'on',
        //viewport: {width:720, height:720},
        //...devices["iPhone 11"],
        ignoreHttpsErrors: true,
        permissions: ["geolocation"],
        video : 'on'
      }
    }
  ]
})
module.exports = config;



