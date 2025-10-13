import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {urlNewPage} from "../data/MovieTV";
import {Timer} from "@lib/HelperAction";

let webActions: WebActions;
export class MovieDetailPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
  }

  async verifyGJWPlus(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.GJWPlus);
  }

  async verifyMovieFree(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieFree);
  }

  async verifyMovieCourses(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieCourses);
  }

  async verifyMovieEpic(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieEpic);
  }

  async verifyMovieKid(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieKid);
  }

  async verifyMovieLiveTv(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieLiveTv);
  }

  async verifyMovieSubscription(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MovieSubscription);
  }

  async verifyMoviePurchased(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.MoviePurchased);
  }

  async verifyMovieGenres(page: Page, option: string): Promise<void> {
    const urlMap = {
      "TV Series": urlNewPage.TvSeries,
      Drama: urlNewPage.Drama,
      Romance: urlNewPage.Romance,
      Thriller: urlNewPage.Thriller,
      Documentary: urlNewPage.Documentary,
      Comedy: urlNewPage.Comedy,
      Mystery: urlNewPage.Mystery,
      "Action & Adventure": urlNewPage.ActionAdventure,
      "Sci-Fi": urlNewPage.SciFi,
      "Faith & Spirituality": urlNewPage.FaithSpirituality,
      Fantasy: urlNewPage.Fantasy,
      War: urlNewPage.War,
      "Reality TV": urlNewPage.RealityTv,
      "Sport & Fitness": urlNewPage.SportFitness,
      Historical: urlNewPage.Historical,
      Educational: urlNewPage.Educational,
    };

    const expectedURL = urlMap[option];
    if (!expectedURL) {
      throw new Error(`No expected URL defined for option: ${option}`);
    }

    await expect(page).toHaveURL(expectedURL);
  }

  async verifyDetailMovie(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.DetailMovie);
  }

  async verifyPayPage(page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.Pay);
  }
}
