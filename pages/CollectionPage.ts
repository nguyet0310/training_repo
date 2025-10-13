import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {Timer} from "@lib/HelperAction";

let webActions: WebActions;

export class CollectionPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly EDIT_BUTTON: Locator;
  readonly SAVE_BUTTON: Locator;
  readonly COLLECTION_DESCRIPTION: Locator;
  readonly EDIT_TXT: Locator;
  private firstThreeDotBtn: Locator;
  private dropdownListAction: Locator;
  private clickConfirmDelete: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.EDIT_BUTTON = page.locator("//button[@title='Edit']");
    this.SAVE_BUTTON = page.locator("//button[.='Save']");
    this.COLLECTION_DESCRIPTION = page.locator("//div[@aria-label='safe html']");
    this.EDIT_TXT = page.locator('textarea[maxlength="2000"]');
    this.firstThreeDotBtn = page.locator(
      "(//div[@class='contentBlock'])[1]//div[contains(@class,'dropdown-toggler-container')]",
    );
    this.dropdownListAction = page.locator(`//div[contains(@class,'dropdown-list-container')]`);

    this.clickConfirmDelete = page.locator("//button[contains(@class,'dialog_btn ok_btn black')]");
  }

  async editACollection({collectionDescription}): Promise<void> {
    console.log("Edit a Collection");
    await this.EDIT_BUTTON.click();
    await super.fillInputField({
      inputField: 'textarea[maxlength="2000"]',
      value: collectionDescription,
    });
    await this.SAVE_BUTTON.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.reload();
    await this.page.waitForTimeout(Timer.SS);
    const descContent = await this.COLLECTION_DESCRIPTION.textContent();
    expect(descContent).toContain(collectionDescription);
  }

  async deleteFirstCollection(): Promise<void> {
    console.log("Delete a Collection");
    await this.firstThreeDotBtn.click();
    await expect(this.dropdownListAction).toBeVisible();
    //
    const removeCollection = this.dropdownListAction.locator(
      "//button[normalize-space()='Delete']",
    );
    await expect(removeCollection).toBeVisible();
    await removeCollection.click();
    await this.page.waitForTimeout(Timer.XS);
    await expect(this.clickConfirmDelete).toBeVisible();
    await this.clickConfirmDelete.click();
    await this.page.waitForTimeout(Timer.XS);
  }
}
