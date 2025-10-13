import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {HelperActions, Timer} from "@lib/HelperAction";
import {testConfig} from "testConfig";
import dotenv from "dotenv";
const winston = require(`winston`);

dotenv.config();
const {logger, console} = loggerHandle();

const ENV = process.env.npm_config_ENV;

let webActions: WebActions;
const helperActions = new HelperActions();

export class BasePage {
  readonly page: Page;
  readonly context: BrowserContext;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
    webActions = new WebActions(this.page, this.context);
  }
  async navigateToURL(): Promise<void> {
    logger.info("Navigating to URL: " + testConfig[ENV]);
    await this.page.goto("/");
  }

  async navigateToTWurl(): Promise<void> {
    await this.page.goto("/zh-TW");
  }

  async navigateToShortTab(): Promise<void> {
    await this.page.goto("/short");
  }
  async fillInputField({inputField, value}): Promise<void> {
    await this.page.locator(inputField).fill("");
    await this.page.locator(inputField).fill(value);
  }

  async waitForApiResponse(url: string, elementSelector: Locator, page?: Page): Promise<void> {
    const activePage = page || this.page;
    await elementSelector.waitFor({state: "visible", timeout: Timer.SS});
    await Promise.all([elementSelector.click({force: true}), activePage.waitForResponse(url)]);
  }

  async uploadContent(inputSelector: string, filePath: string): Promise<void> {
    // console.log("filePath", filePath);
    await helperActions.getFullPath(filePath);
    await this.page.setInputFiles(inputSelector, filePath);
    await this.page.waitForTimeout(20000);
  }
  async goToLinkVideo({url}): Promise<void> {
    await this.page.goto(url);
  }
  async handleMultipleWindows(elementSelector: Locator | string): Promise<Page> {
    const [newPage] = await Promise.all([
      this.context.waitForEvent("page"),
      typeof elementSelector === "string"
        ? this.page.locator(elementSelector).click()
        : elementSelector.click(),
    ]);
    await newPage.waitForLoadState("domcontentloaded", {timeout: 240000});
    await newPage.bringToFront();
    return newPage;
  }

  async handleNavigationInSameTab(
    elementSelector: Locator | string,
    expectedPartOfURL?: string,
  ): Promise<Page> {
    const waitForURL = expectedPartOfURL
      ? this.page.waitForURL(`**${expectedPartOfURL}**`, {timeout: 10000})
      : Promise.resolve();

    await Promise.all([
      waitForURL,
      typeof elementSelector === "string"
        ? this.page.locator(elementSelector).click()
        : elementSelector.click({force: true}),
    ]);

    return this.page;
  }

  async handleTableElement(
    tableSelector: Locator,
    rowIndex: number,
    columnIndex: number,
  ): Promise<Locator> {
    const cellLocator = tableSelector.locator(
      `tr:nth-child(${rowIndex}) td:nth-child(${columnIndex})`,
    );
    return cellLocator;
  }
  async verifyTextElement(elementSelector: Locator, verifiedText: string): Promise<void> {
    await expect(elementSelector).toBeVisible();
    await expect(elementSelector).toContainText(verifiedText);
  }
  async verifyUrl(textUrl: string): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.page.url().includes(textUrl)).toBe(true);
  }

  async scrollIntoView(elementSelector: Locator): Promise<void> {
    await elementSelector.scrollIntoViewIfNeeded();
  }
  async openRandomContent({contentPath, elementSe}): Promise<void> {
    await this.scrollIntoView(elementSe);
    await elementSe.click();
  }
}
function loggerHandle() {
  const console = new winston.transports.Console();
  const logger = winston.createLogger({
    level: "info",
    format: winston.format.json(),
    transports: [
      // - Write all logs with importance level of `info` or less than it
      new winston.transports.File({filename: "logs/info.log", level: "info"}),
    ],
  });
  logger.add(console);
  return {logger, console};
}
