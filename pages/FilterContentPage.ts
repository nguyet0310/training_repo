import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {BasePage} from "./BasePage";
import {ContentType, Timer} from "@lib/HelperAction";

export class FilterContentPage extends BasePage {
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
    this.filterContentButton = page.locator("//button[contains(text(),'Filters')]");
    this.contentTab = page.locator("//div[contains(text(),'Content')]");
    this.closeFilterButton = page.locator(
      "(//*[contains(@class,'MuiButtonBase-root MuiChip-root MuiChip-filled')])//*[local-name()='svg']",
    );
    this.visibilityButton = page.locator(
      "//*[contains(@class,'col items-center content-start')]//span",
    );
    this.noFilterResult = page.locator(
      "//*[contains(@class,'absolute-center col items-center')]//span",
    );
  }
  async filterContent({visibilityFilter, visibility}) {
    await this.filterContentButton.click();
    await this.page.getByRole("menuitem").filter({hasText: visibility}).click();
    await this.page.waitForTimeout(Timer.XS);
    await expect(this.page.getByText(visibilityFilter)).toBeVisible();
  }
  async verifyVisibilityFilterResults(expectedVisibility: string): Promise<void> {
    const count = await this.visibilityButton.count();
    for (let i = 0; i < count; i++) {
      await expect(this.visibilityButton.nth(i)).toHaveText(expectedVisibility);
    }
  }
  async verifyNoFilterResults({message}) {
    await expect(this.noFilterResult).toHaveText(message);
  }

  async closeFilterModal() {
    await this.closeFilterButton.click();
    await this.page.waitForTimeout(Timer.XS);
  }
}
