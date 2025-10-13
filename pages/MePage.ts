import {BasePage} from "./BasePage";
import {WebActions} from "@lib/WebActions";
import {HelperActions, Timer} from "@lib/HelperAction";
import {BrowserContext, Locator, Page} from "playwright";
import {expect} from "playwright/test";

let webActions: WebActions;
const helperActions = new HelperActions();

export class MePage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly summerAvatar: Locator;
  readonly purchasesOptions: Locator;
  readonly purchasesTab: Locator;
  readonly rentLabel: Locator;
  readonly contentTitle: Locator;
  readonly rentBtn: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.summerAvatar = page.locator("//img[@alt='Summer Scent']");
    this.purchasesOptions = page.locator("//span[contains(text(),'Purchases & Subscriptions')]");
    this.purchasesTab = page.locator("//span[contains(text(),'Purchases')]");
    this.rentLabel = page.locator("//div[contains(text(),'Rental')]");
    this.contentTitle = page.locator("//a[contains(text(),'Personally Yours')]");
    this.rentBtn = page.locator("//span[contains(text(),'Rent')]");
  }

  async verifySomeLabelsInVideoList() {
    await this.summerAvatar.click();
    await this.purchasesOptions.click();
    await this.purchasesTab.click();
    await expect(this.rentLabel.first()).toBeVisible();
  }
  async gotoContentDetail() {
    await this.contentTitle.click();
  }
  async verifyContentDetailPage() {
    await expect(this.contentTitle).toBeVisible();
    await expect(this.rentBtn).toBeVisible();
  }
}
