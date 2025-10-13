import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {Timer} from "@lib/HelperAction";

let webActions: WebActions;

export class ShortPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly FIRST_SHORT: Locator;
  readonly SAVE_BUTTON: Locator;
  private visibilityInput: Locator;
  private createButton: Locator;
  private saveToPopUp: Locator;
  private privateOption: Locator;
  private addNewCollectionButton: Locator;
  private publicOption: Locator;
  private textField: Locator;
  private dropdown: Locator;
  private collectionName: Locator;
  private collectionTitle: Locator;
  private newCollectionCheckbox: Locator;
  private closeButton: Locator;
  private threeDotBtn: Locator;
  private removeCollection: Locator;
  private clickConfirmDelete: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.FIRST_SHORT = page.locator("(//h2[@class='contentTitle block'])[1]");
    // this.SAVE_BUTTON = page.getByTitle("Save").first()
    this.SAVE_BUTTON = page.locator("(//span[contains(@class, 'save')])[1]/ancestor::button");
    this.threeDotBtn = page.locator(
      "(//div[@class='contentBlock'])[1]//div[contains(@class,'dropdown-toggler-container')]",
    );
    this.removeCollection = page.locator("//span[normalize-space()='Delete']");
    this.clickConfirmDelete = page.locator("//button[contains(@class,'dialog_btn ok_btn black')]");
  }

  async clickOnFirstShort(): Promise<void> {
    await this.FIRST_SHORT.click();
  }

  async clickOnSaveButton(): Promise<void> {
    await this.SAVE_BUTTON.click();
  }

  async verifySaveToPopUpIsShown(): Promise<boolean> {
    await this.page.waitForTimeout(3000);
    // TODO: fix below hard coded values
    this.saveToPopUp = this.page.locator(".dialog_saveto_popup");
    const isPopupVisible = await this.saveToPopUp.isVisible();
    const isForLaterTitleVisible = await this.page.getByTitle("For later").isVisible();
    const isCreateNewCollectionVisible = await this.page
      .getByText("Create new collection")
      .isVisible();
    return isPopupVisible && isForLaterTitleVisible && isCreateNewCollectionVisible;
  }

  async verifyUserCanNotChangeDefaultVisibility(): Promise<boolean> {
    this.privateOption = this.page.getByTitle("Private").first();
    const isVisable = await this.privateOption.isVisible();
    return isVisable;
  }

  async verifyUserCanClickNewCollectionButton(): Promise<void> {
    // TODO: fix below hard coded values
    this.addNewCollectionButton = this.page.locator('//button[text()="Create new collection"]');
    expect(await this.addNewCollectionButton.isVisible());
    await this.addNewCollectionButton.click();
  }

  async verifyNewCollectionPopUpIsShown(): Promise<void> {
    expect(await this.saveToPopUp.isVisible());
  }

  async verifyDefaultVisibility(): Promise<void> {
    this.visibilityInput = this.page.getByPlaceholder("Private");
    expect(await this.visibilityInput.isVisible());
  }

  async verifyVisibilityOptions(): Promise<void> {
    this.publicOption = this.page.getByText("Public");
    await expect(this.privateOption).toBeHidden();
    await expect(this.publicOption).toBeHidden();
  }

  async clickOnTextField(): Promise<void> {
    // TODO: fix below hard coded values
    this.textField = this.page.locator('//div[text()="Visibility"]/following-sibling::div[1]');
    await this.textField.click();
  }

  async verifyDropdownIsShown(): Promise<void> {
    // TODO: fix below hard coded values
    this.dropdown = this.page.locator('//input[@placeholder="Public"]/following-sibling::div');
    await expect(this.dropdown).toBeVisible();
  }

  async fillCollectionName(value: string): Promise<void> {
    this.collectionName = this.page.locator('//div[text()="Name"]/following-sibling::input[1]');
    await this.collectionName.fill(value);
  }

  async verifyButtonIsDisable(): Promise<boolean> {
    this.createButton = this.page.getByTitle("Create");
    return await this.createButton.isDisabled();
  }

  async clickCreateButton(): Promise<void> {
    await this.createButton.click();
    await this.page.waitForTimeout(3000);
  }

  async verifyNewCollectionIsCreated(collectionName: string): Promise<boolean> {
    this.collectionTitle = this.page.getByTitle(collectionName);
    const isVisible = await this.collectionTitle.first().isVisible();
    // TODO: fix below hard coded values
    this.newCollectionCheckbox = this.page.locator(
      '//*[@title="test123"]/parent::*/preceding-sibling::*[1]/input',
    );
    const isChecked = await this.newCollectionCheckbox.first().isChecked();
    return isVisible && isChecked;
  }

  async closePopUp(): Promise<void> {
    // TODO: fix below hard coded values
    this.closeButton = this.page.locator('//*[@data-testid="common-xmark"]/parent::*');
    await this.closeButton.click();
  }

  async deleteCollection(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.threeDotBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.removeCollection.click();
    await this.clickConfirmDelete.click();
  }
}
