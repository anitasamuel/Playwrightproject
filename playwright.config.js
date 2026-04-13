//Configuration
const config = ({
  testDir: "./tests",
  timeout: 60000,
  expect: {
    timeout: 5000
  },
  reporter: "html",
  use: {
    browserName: "chromium",
    headless: false,
    screenshot: 'on'
    //screenshot: 'only-on-failure',
    //screenshot: 'off'
  },
})
export default config;
