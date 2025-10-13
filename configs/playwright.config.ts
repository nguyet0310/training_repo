import {PlaywrightTestConfig, devices} from "@playwright/test";
import {testConfig} from "../testConfig";
import {Timer} from "@lib/HelperAction";
import dotenv from "dotenv";

dotenv.config();

const ENV = process.env.npm_config_ENV;

if (!ENV || ![`prod`, `alpha`, `beta`].includes(ENV)) {
  console.log(
    `ENV='${ENV}'. Please provide a correct environment value after command like "--ENV=prod|alpha"`,
  );
  process.exit();
}
// const capabilities = {
//   browserName: "Chrome", // Browsers allowed: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` and `pw-webkit`
//   browserVersion: "latest",
//   "LT:Options": {
//     platform: "Windows 10",
//     build: "Playwright Test from config",
//     name: "Playwright Test - 1",
//     user: process.env.LT_USERNAME,
//     accessKey: process.env.LT_ACCESS_KEY,
//     network: true,
//     video: true,
//     console: true,
//     tunnel: false, // Add tunnel configuration if testing locally hosted webpage
//     tunnelName: "", // Optional
//     geoLocation: "", // country code can be fetched from https://www.lambdatest.com/capabilities-generator/
//   },
// };
const config: PlaywrightTestConfig = {
  //Global Setup to run before all tests
  globalSetup: `../global-setup`,
  testDir: `../tests`,
  //sets timeout for each test case
  timeout: Timer.XXL, // 10 minutes is maximum time for a test case, no more, and if you think it needs to be more, please let Moon know

  //number of retries if test case fails
  retries: 0,

  //Reporters
  reporter: [
    [`../CustomReporterConfig.ts`],
    [`html`, {outputFolder: "html-report", open: "never"}],
  ],
  // use: {
  //   connectOptions: {
  //     wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=
  //       ${encodeURIComponent(JSON.stringify(capabilities))}`,
  //   },
  // },

  projects: [
    {
      name: `Chrome`,
      use: {
        // Configure the browser to use.
        browserName: `chromium`,

        //Chrome Browser Config
        channel: `chrome`,

        //Picks Base Url based on User input
        baseURL: testConfig[ENV],

        //Browser Mode
        headless: false,
        //Browser height and width
        viewport: {width: 1500, height: 730},
        // viewport: { width: 500, height: 730 },
        ignoreHTTPSErrors: true,

        //Enable File Downloads in Chrome
        acceptDownloads: true,

        //Artifacts
        screenshot: `only-on-failure`,
        video: `retain-on-failure`,
        trace: `retain-on-failure`,

        //Slows down execution by ms
        launchOptions: {
          slowMo: 0,
        },
      },
    },
    {
      name: `Device`,
      use: {
        ...devices[`Pixel 4a (5G)`],
        browserName: `chromium`,

        channel: `chrome`,
        baseURL: testConfig[ENV],
        // headless: true,
        ignoreHTTPSErrors: true,
        acceptDownloads: true,
        screenshot: `only-on-failure`,
        video: `retain-on-failure`,
        trace: `retain-on-failure`,
        launchOptions: {
          slowMo: 0,
        },
      },
    },
    {
      name: "chrome:latest:MacOS Catalina@lambdatest",
      use: {
        viewport: {width: 1920, height: 1080},
        baseURL: testConfig[ENV],
      },
    },
  ],
};
export default config;
