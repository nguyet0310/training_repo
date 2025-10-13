import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {BasePage} from "./BasePage";
import {ContentType, Timer} from "@lib/HelperAction";

export class HomePage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly filterContentButton: Locator;
  readonly contentTab: Locator;
  readonly closeFilterButton: Locator;
  readonly visibilityButton: Locator;
  readonly noFilterResult: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
  }

  async gotoHomePage() {
    await this.page.goto("/");
    await this.page.waitForTimeout(Timer.M);
  }
}
