import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {Timer} from "@lib/HelperAction";
import {error} from "console";
import {commonData} from "data/common";

let webActions: WebActions;

export class ArticlePage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly SAVE_BUTTON: Locator;
  private createButton: Locator;
  private saveToPopUp: Locator;
  private privateOption: Locator;
  private addNewCollectionButton: Locator;
  private dropdown: Locator;
  private dropdownListAction: Locator;
  private collectionName: Locator;
  private collectionTitle: Locator;
  private newCollectionCheckbox: Locator;
  private closeButton: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;

    this.SAVE_BUTTON = page.locator(
      '(//div[contains(@class, "ArticleActionBar")]//button[contains(@class,"save") and contains(@class, "ArticleActionBar_buttonWrapper") and contains(@class, "ArticleActionBar_iconText")])[1]',
    );
    this.dropdownListAction = page.locator(`//div[contains(@class,'dropdown-list-container')]`);
  }

  async clickOnSaveButton(): Promise<void> {
    await this.SAVE_BUTTON.click();
  }

  async verifySaveToPopUpIsShown(): Promise<boolean> {
    await this.page.waitForTimeout(Timer.SS);
    // TODO: fix below hard coded values
    this.saveToPopUp = this.page.locator(".dialog_saveto_popup");
    const isPopupVisible = await this.saveToPopUp.isVisible();
    const isForLaterTitleVisible = await this.page.getByTitle("For later").isVisible();
    const isCreateNewCollectionVisible = await this.page
      .getByText(commonData.createNewCollection)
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
    this.addNewCollectionButton = this.page.locator(
      `//button[text()="${commonData.createNewCollection}"]`,
    );
    expect(await this.addNewCollectionButton.isVisible());
    await this.addNewCollectionButton.click();
  }

  async verifyNewCollectionPopUpIsShown(): Promise<void> {
    expect(await this.saveToPopUp.isVisible());
  }

  async verifyDropdownIsShown(): Promise<void> {
    // TODO: fix below hard coded values
    this.dropdown = this.page.locator(
      `//input[@placeholder="${commonData.public}"]/following-sibling::div`,
    );
    await expect(this.dropdown).toBeVisible();
  }

  async fillCollectionName(value: string): Promise<void> {
    this.collectionName = this.page.locator(
      `//div[text()="${commonData.name}"]/following-sibling::input[1]`,
    );
    await this.collectionName.fill(value);
  }

  async verifyButtonIsDisable(): Promise<boolean> {
    this.createButton = this.page.getByTitle(commonData.create).first();
    return await this.createButton.isDisabled();
  }

  async clickCreateButton(): Promise<void> {
    await this.createButton.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyNewCollectionIsCreated(collectionName: string): Promise<boolean> {
    this.collectionTitle = this.page.getByTitle(collectionName);
    const isVisible = await this.collectionTitle.first().isVisible();
    // TODO: fix below hard coded values
    this.newCollectionCheckbox = this.page.locator(
      '//*[@title="' + collectionName + '"]/parent::*/preceding-sibling::*[1]/input',
    );
    const isChecked = await this.newCollectionCheckbox.first().isChecked();
    return isVisible && isChecked;
  }

  async closePopUp(): Promise<void> {
    // TODO: fix below hard coded values
    this.closeButton = this.page.locator('//*[@data-testid="common-xmark"]/parent::*');
    await this.closeButton.click();
  }
}
