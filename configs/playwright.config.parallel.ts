import {PlaywrightTestConfig, devices} from "@playwright/test";
import {testConfig} from "../testConfig";
import {Timer} from "@lib/HelperAction";
import dotenv from "dotenv";

dotenv.config();

const ENV = process.env.npm_config_ENV;

if (!ENV || ![`prod`, `alpha`, `beta`].includes(ENV)) {
  console.log(
    `ENV='${ENV}'. Please provide a correct environment value after command like "--ENV=prod|alpha|beta"`,
  );
  process.exit();
}

const config: PlaywrightTestConfig = {
  globalSetup: `./global-setup`, //Global Setup to run before all tests
  testDir: `./tests/functional`,
  fullyParallel: process.env.CI ? true : true, //run all tests in parallel, but consumes CPU
  timeout: Timer.XL, // 2 minutes is maximum time for a test case
  expect: {
    timeout: 60 * 1000, //30s, Maximum time expect() should wait for the condition to be met
  },
  retries: 2,
  use: {
    navigationTimeout: 20 * 1000, //page.goto timeout
    actionTimeout: 60 * 1000, //.click, .hover timeout
    screenshot: "off",
    video: "off",
    trace: {
      mode: process.env.CI ? "retain-on-failure" : "retain-on-failure",
      snapshots: process.env.CI ? false : true,
      screenshots: process.env.CI ? false : true,
      sources: process.env.CI ? false : true,
    },
    ignoreHTTPSErrors: true,
    acceptDownloads: true,
  },
  projects: [
    {
      name: "Desktop-Chrome",
      use: {
        ...devices["Desktop Chrome"],
        channel: "chrome",
        viewport: {width: 1920, height: 1080},
        baseURL: testConfig[ENV],
      },
    },
  ],
  reporter: [
    [`./CustomReporterConfig.ts`],
    ["blob", {outputDir: `./tests/blob-report`}],
    ["html", {outputFolder: "tests/playwright-report"}],
    ["junit", {outputFile: "tests/playwright-report/junit-results.xml"}],
  ],
};
export default config;
