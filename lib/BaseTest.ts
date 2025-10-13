import {TestInfo, test as baseTest} from "@playwright/test";
import {LoginPage} from "@pages/LoginPage";
import {InteractionsPage} from "@pages/InteractionsPage";
import {WebActions} from "@lib/WebActions";
import {MyChannelPage} from "@pages/MyChannelPage";
import AxeBuilder from "@axe-core/playwright";
import {CollectionPage} from "@pages/CollectionPage";
import {ShortPage} from "@pages/ShortPage";
import {StudioPage} from "@pages/StudioPage";
import {FilterContentPage} from "@pages/FilterContentPage";
import {ChannelDashBoardPage} from "@pages/ChannelDashBoardPage";
import {BasePage} from "@pages/BasePage";
import {VideoDetailPage} from "@pages/VideoDetailPage";
import {HomePage} from "@pages/HomePage";
import {MoviePage} from "@pages/MovieGJWPlus";
import {MovieDetailPage} from "@pages/MovieDetailPage";
import {SearchPage} from "@pages/SearchPage";
import {MePage} from "@pages/MePage";
import {ArticlePage} from "@pages/ArticlePage";

const test = baseTest.extend<{
  articlePage: ArticlePage;
  webActions: WebActions;
  loginPage: LoginPage;
  interactionsPage: InteractionsPage;
  makeAxeBuilder: AxeBuilder;
  testInfo: TestInfo;
  myChannelPage: MyChannelPage;
  collectionPage: CollectionPage;
  shortPage: ShortPage;
  studioPage: StudioPage;
  filterContentPage: FilterContentPage;
  channelDashBoardPage: ChannelDashBoardPage;
  basePage: BasePage;
  videoDetailPage: VideoDetailPage;
  homePage: HomePage;
  moviePage: MoviePage;
  movieDetailPage: MovieDetailPage;
  searchPage: SearchPage;
  mePage: MePage;
}>({
  webActions: async ({page, context}, use) => {
    await use(new WebActions(page, context));
  },
  articlePage: async ({page, context}, use) => {
    await use(new ArticlePage(page, context));
  },
  loginPage: async ({page, context}, use) => {
    await use(new LoginPage(page, context));
  },
  interactionsPage: async ({page, context}, use) => {
    await use(new InteractionsPage(page, context));
  },
  myChannelPage: async ({page, context}, use) => {
    await use(new MyChannelPage(page, context));
  },
  collectionPage: async ({page, context}, use) => {
    await use(new CollectionPage(page, context));
  },
  studioPage: async ({page, context}, use) => {
    await use(new StudioPage(page, context));
  },
  filterContentPage: async ({page, context}, use) => {
    await use(new FilterContentPage(page, context));
  },
  channelDashBoardPage: async ({page, context}, use) => {
    await use(new ChannelDashBoardPage(page, context));
  },
  basePage: async ({page, context}, use) => {
    await use(new BasePage(page, context));
  },
  makeAxeBuilder: async ({page}, use) => {
    await use(
      new AxeBuilder({page})
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .exclude("#commonly-reused-element-with-known-issue"),
    );
  },
  shortPage: async ({page, context}, use) => {
    await use(new ShortPage(page, context));
  },
  videoDetailPage: async ({page, context}, use) => {
    await use(new VideoDetailPage(page, context));
  },
  homePage: async ({page, context}, use) => {
    await use(new HomePage(page, context));
  },
  moviePage: async ({page, context}, use) => {
    await use(new MoviePage(page, context));
  },
  mePage: async ({page, context}, use) => {
    await use(new MePage(page, context));
  },
  movieDetailPage: async ({page, context}, use) => {
    await use(new MovieDetailPage(page, context));
  },
  searchPage: async ({page, context}, use) => {
    await use(new SearchPage(page, context));
  },
});

export default test;
