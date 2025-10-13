import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {url} from "../data/url";
import {Timer} from "@lib/HelperAction";

let webActions: WebActions;

export class SearchPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly searchInput: Locator;
  readonly showMoreBtn: Locator;
  readonly channelNameShenYun: Locator;
  readonly gotoMoviesBtn: Locator;
  readonly movieTitle: Locator;
  readonly gjwLogo: Locator;
  readonly gotoSeries: Locator;
  readonly episodesTab: Locator;
  readonly detailTab: Locator;
  readonly episodesTitle: Locator;
  readonly playlistSearchTab: Locator;
  readonly viewFullPlaylistBtn: Locator;
  readonly playlistTitle: Locator;
  readonly playlistThumb: Locator;
  readonly playlistTitleDetail: Locator;
  readonly summerChannelName: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.searchInput = page.locator("//input[@id='search_q']");
    this.showMoreBtn = page.locator("//span[contains(text(),'Show More')]");
    this.channelNameShenYun = page.locator("//h3[contains(text(),'Shen Yun')]");
    this.gotoMoviesBtn = page.locator("//span[contains(text(),'Go to movie')]");
    this.movieTitle = page.locator("(//h1[contains(text(),'ETERNAL SPRING ')])[1]");
    this.gjwLogo = page.locator("//img[@alt='Gan Jing World']");
    this.gotoSeries = page.locator("//span[contains(text(),'Go to series')]");
    this.episodesTab = page.locator("//div[contains(text(),'Episodes')]");
    this.detailTab = page.locator("//div[contains(text(),'Details')]");
    this.episodesTitle = page.locator(
      "(//h1[contains(text(),'5,000 Years of Heroes - Han Xin')])[1]",
    );
    this.playlistSearchTab = page.locator(
      "(//ul[contains(@class,'scrollableMenu_menuItems')])//li[4]",
    );
    this.viewFullPlaylistBtn = page.locator("(//a[contains(text(),'View Full Playlist')])[1]");
    this.playlistTitle = page.locator("(//span[contains(@class,'SearchDetailPage_text')])[1]");
    this.playlistThumb = page.locator("//img[@alt='Hello summer']");
    this.playlistTitleDetail = page.locator("//h1[normalize-space()='Hello Summer']");
    this.summerChannelName = page.locator("//a[contains(text(),'Summer Scent')]");
  }
  async searchTerm({searchKey}): Promise<void> {
    const input = this.searchInput;
    await input.fill(searchKey);
    await input.press("Enter");
    await this.page.waitForTimeout(Timer.SM);
  }
  async clickShowMoreChannel() {
    await this.showMoreBtn.click();
  }
  async verifyChannel({channelName}) {
    await expect(this.page.getByText(channelName).first()).toBeVisible();
    await this.page.waitForURL(url.channelUrl);
    await this.page.waitForTimeout(Timer.SS);
  }
  async gotoMoviesFromSearchResults() {
    await this.gotoMoviesBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async verifyMovieDetail({movieTab}) {
    await expect(this.movieTitle).toBeVisible();
    await this.page.waitForURL(url.detailPageUrl);
    await expect(this.page.getByText(movieTab)).toBeVisible();
  }
  async gotoEpisodesFromSearchResults() {
    await this.gotoSeries.click();
  }
  async verifyEpisodesDetail() {
    await expect(this.episodesTab).toBeVisible();
    await expect(this.detailTab).toBeVisible();
    await this.page.waitForURL(url.detailPageUrl);
    await expect(this.episodesTitle).toBeVisible();
  }
  async verifyPlaylistShow() {
    if (!url.playlistUrl) await this.page.reload();
    await this.page.waitForURL(url.playlistUrl);
    await expect(this.playlistTitleDetail).toBeVisible();
    await this.page.waitForTimeout(Timer.SM);
  }
  async goBack() {
    await this.page.goBack();
    await this.page.waitForTimeout(Timer.SM);
  }
  async openPlaylistTab() {
    await this.playlistSearchTab.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async openFullPlaylist() {
    await this.viewFullPlaylistBtn.click();
    await this.page.waitForTimeout(Timer.SM);
  }
}
