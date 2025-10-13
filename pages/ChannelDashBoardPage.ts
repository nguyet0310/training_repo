import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {BasePage} from "./BasePage";
import {dashBoard} from "../data/Studio";
import {Timer} from "@lib/HelperAction";

export class ChannelDashBoardPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly likeCount: Locator;
  readonly thumb: Locator;
  readonly likeShareCount: Locator;
  readonly bannerAds: Locator;
  readonly avatar: Locator;
  readonly viewMoreVideos: Locator;
  readonly dashboardTab: Locator;
  readonly ads: Locator;
  readonly selectFileButton: Locator;
  readonly latestVideoTitle: Locator;
  readonly followersProgressBar: Locator;
  readonly watchHoursProgressBar: Locator;
  readonly viewMoreButton: Locator;
  readonly gjwStories: Locator;
  readonly gjwStoriesLogo: Locator;
  readonly followersNumber: Locator;
  readonly gjwStoriesChannelName: Locator;
  readonly gotItBtn: Locator;
  readonly contentTitle: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.thumb = page.locator("//*[contains(@class,'MuiBox-root')]//img");
    this.likeShareCount = page.locator("//*[contains(@class,'MuiStack-root content-meta')]");
    this.bannerAds = page.locator("//div[@class='swiper-wrapper']");
    this.avatar = page.locator(".MuiStack-root > .avatar_wrap").first();
    this.dashboardTab = page.locator("//div[contains(text(),'Dashboard')]");
    this.viewMoreVideos = page.locator(
      '//p[contains(text(),"Latest Videos")]/following-sibling::div//button',
    );
    this.ads = page.locator("//div[@class='swiper-slide swiper-slide-active']");
    this.selectFileButton = page.locator("button:has-text('Select File')");
    this.latestVideoTitle = page.getByText("Latest Videos");
    this.followersProgressBar = page.locator(
      '//span[(text()="Followers")]/following-sibling::span',
    );
    this.watchHoursProgressBar = page.locator('//p[(text()="")]/following-sibling::div//span');
    this.viewMoreButton = page.locator("//a[text()='View more']");
    this.gjwStories = page.locator("//h3[contains(text(),'Gan Jing World Stories')]");
    this.gjwStoriesLogo = page.locator("//img[@alt='Gan Jing World Stories']");
    this.followersNumber = page.locator("//span[contains(text(),'Followers')]");
    this.gjwStoriesChannelName = page.locator("//h3[contains(text(),'Gan Jing World Stories')]");
    this.gotItBtn = page.locator("//button[contains(text(),'Got it')]");
    this.contentTitle = page.locator("//*[contains(@class,'content-title')]");
  }

  async verifyLatestVideos() {
    // await expect(this.thumb).toBeVisible();
    await this.latestVideoTitle.isVisible();
    await this.viewMoreVideos.click();
    await expect(this.page.url()).toContain("content");
    await this.page.waitForTimeout(Timer.SM);
  }
  async verifyEarnOnGanJing() {
    await expect(this.page.getByText(dashBoard.EarnGJW_Section_Title)).toBeVisible();
    await this.followersProgressBar.isVisible();
    await this.watchHoursProgressBar.isVisible();
  }
  async verifyLatestComments() {
    await expect(this.page.getByText(dashBoard.Latest_Comments_Title)).toBeVisible();
    await expect(this.avatar).toBeVisible();
  }
  async verifyContentPerformances() {
    await expect(this.page.getByText(dashBoard.Content_Performances_Title)).toBeVisible();
  }
  async openAds() {
    await expect(this.bannerAds).toBeVisible();
    await this.ads.click();
    await this.page.waitForTimeout(Timer.XS);
  }
  async verifyNewTabIsOpened({text}) {
    const allPages = this.context.pages();
    const newTab = allPages[allPages.length - 1];

    // Verify new tab properties
    expect(newTab).toBeDefined();
    expect(newTab.url()).toContain(text);
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyLatestCommentsIsHidden() {
    await expect(this.page.getByText(dashBoard.Latest_Comments_Title)).toBeHidden();
  }
  async verifyUserHasNoVideos() {
    await expect(this.latestVideoTitle).toBeVisible();
    await expect(this.selectFileButton).toBeVisible();
    await expect(this.page.getByText(dashBoard.Upload_First_Video_Title)).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }
  async openNewCreator() {
    await expect(this.page.getByText(dashBoard.New_Creator_Title)).toBeVisible();
    await this.viewMoreButton.click();
  }
  async openContentDetail() {
    await this.contentTitle.first().click();
  }
  async openGjwStories() {
    await this.gjwStories.click();
  }
  async verifyGjwStories() {
    await expect(this.gjwStoriesLogo).toBeVisible();
    await expect(this.gjwStoriesChannelName).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }
}
