import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {testConfig} from "../testConfig";
import {BasePage} from "./BasePage";
import {MovieDetailPage} from "./MovieDetailPage";
import {url} from "../data/url";
import {
  Timer,
  MovieMenu,
  MovieTVGenres,
  MovieRating,
  CTAbuttonMovie,
  VisibilityType,
} from "@lib/HelperAction";
import {messages, labelMessages, movieButtons, movieName} from "../data/MovieTV";
let webActions: WebActions;

const detailOption = (option) => {
  return `//span[.='${option}']`;
};
const genresMenuOption = (option) => {
  return `//li[normalize-space()='${option}']`;
};
const actionBtn = (title) => {
  return `//div[contains(@class,'swiper-slide-active')]//span[.='${title}'] | //div[contains(@class,'swiper-slide-active')]//a[.='${title}']`;
};
const nameDetailOption = (option) => {
  return `//div[normalize-space()='${option}']//a[contains(@class, 'MoviesHomePage_viewAll')]`;
};
const durationOption = (option) => {
  return `//div[contains(@class,'videoDuration')][normalize-space()='${option}']`;
};
const channelIcon = (index) => {
  return `(//div[contains(@class,'MovieSubscriptions_avatar')])[${index}]`;
};
const movieOption = (index) => {
  return `(//div[@class='gjwContent movie group'])[${index}]`;
};
const titleGenreOpt = (title) => {
  return `//h2[normalize-space()='${title}']`;
};
const settingOpt = (option, index) => {
  return `(//span[contains(text(),'${option}')])[${index}]`;
};
const buttonEpisodeOpt = (button) => {
  return `(//div[contains(@id,'episode')]//button[normalize-space()='${button}'])[1]`;
};
const pageOption = (option) => {
  return `//a[normalize-space()='${option}']`;
};
const buttonOpt = (button) => {
  return `//button[contains(normalize-space(.), '${button}')]`;
};
const labelOtp = (title) => {
  return `//div[contains(text(),'${title}')]`;
};
const fullEpisodeButton = (episodeTitle, button) => {
  return `//div[normalize-space()='${episodeTitle}']/ancestor::div[contains(@id,'episode')]//button[contains(.,'${button}')]`;
};
const episodeOpt = `//div[contains(@id,'episode')]`;
const episodeCoverImg = `img.object-cover`;
const episodeDuration = `div.items-center span:nth-of-type(2)`;
const episodePlayBtn = `div.items-center.text-white span`;
const episodeTitleDetail = `div.text-lg`;
const episodeDescription = `div.text-sm`;
const coverTVseries = (title) => {
  return `//div[contains(@class,'relative')]//span//img[@alt='${title}']`;
};

export class MoviePage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly gjwBtn: Locator;
  readonly menuBtn: Locator;
  readonly GJW_logo: Locator;
  readonly gjwPlus: Locator;
  readonly searchMovie: Locator;
  readonly languageMovie: Locator;
  readonly signinMovie: Locator;
  readonly avatarAcc: Locator;
  readonly noticeMovie: Locator;
  readonly genresMovieBtn: Locator;
  readonly moviePlayAuto: Locator;
  readonly subtitleMovie: Locator;
  readonly playMovieBtn: Locator;
  readonly pauseMovieBtn: Locator;
  readonly volumeMovieBtn: Locator;
  readonly leftSwiperBtn: Locator;
  readonly rightSwiperBtn: Locator;
  readonly movieTVTitle: Locator;
  readonly movieTVGenre: Locator;
  readonly movieTime: Locator;
  readonly subtitleMovieBtn: Locator;
  readonly rateInfo: Locator;
  readonly movieDescription: Locator;
  readonly movieTitleInDes: Locator;
  readonly movieDescriptionDetail: Locator;
  readonly moviePublishedYear: Locator;
  readonly closeBtn: Locator;
  readonly CTAbutton: Locator;
  readonly viewAll: Locator;
  readonly allContent: Locator;
  readonly thumbnailMovieTV: Locator;
  readonly TVSeriesSection: Locator;
  readonly planToSubscribe: Locator;
  readonly gjwPlusSubscribeTitle: Locator;
  readonly mySubscriptionsSection: Locator;
  readonly GJWChannelIcon: Locator;
  readonly rightSwiperChannelBtn: Locator;
  readonly leftSwiperChannelBtn: Locator;
  readonly signUpChannel: Locator;
  readonly SUBMIT_SIGNIN_BUTTON: Locator;
  readonly moviePlayerDirectly: Locator;
  readonly movieTVDescriptionDetail: Locator;
  readonly movieTVGenresInDes: Locator;
  readonly movieTvGenresDetail: Locator;
  readonly titleMovieTV: Locator;
  readonly expiredTime: Locator;
  readonly trailerBtn: Locator;
  readonly playMovieTV: Locator;
  readonly clickBackBtn: Locator;
  readonly clickSaveBtn: Locator;
  readonly saveCollection: Locator;
  readonly clickCloseBtn: Locator;
  readonly likeBtn: Locator;
  readonly volumeAdjust: Locator;
  readonly clickMovieBanner: Locator;
  readonly movieTitleDetail: Locator;
  readonly volumeMuted: Locator;
  readonly fastForward: Locator;
  readonly rewindForward: Locator;
  readonly playMovieDetail: Locator;
  readonly pauseMovieDetail: Locator;
  readonly volumeMovieDetail: Locator;
  readonly movieTVtime: Locator;
  readonly adsMovie: Locator;
  readonly skipAds: Locator;
  readonly viewAdsMovie: Locator;
  readonly captionBtn: Locator;
  readonly settingDetail: Locator;
  readonly playSpeed: Locator;
  readonly qualityMovie: Locator;
  readonly advancedMovie: Locator;
  readonly clickNativeCap: Locator;
  readonly volumeSlider: Locator;
  readonly volumeSliderDetail: Locator;
  readonly clickFullScreen: Locator;
  readonly progressBar: Locator;
  readonly priceBuyOrRent: Locator;
  readonly buyOrRentPopup: Locator;
  readonly imgMovieTVContinue: Locator;
  readonly progressBarContinue: Locator;
  readonly shareBtn: Locator;
  readonly shareTitle: Locator;
  readonly sharePost: Locator;
  readonly myAvatarOption: Locator;
  readonly thumbMovieTvPost: Locator;
  readonly urlMovieTvPost: Locator;
  readonly titleMovieTvPost: Locator;
  readonly descriptionMovieTvPost: Locator;
  readonly labelTimeMovieTv: Locator;
  readonly followOption: Locator;
  readonly followChannel: Locator;
  readonly postMovieTv: Locator;
  readonly clickThreeDot: Locator;
  readonly clickConfirmDelete: Locator;
  readonly createNewCollect: Locator;
  readonly newCollection: Locator;
  readonly createCollection: Locator;
  readonly movieTitleInCollection: Locator;
  readonly backToCollection: Locator;
  readonly threeDotBtn: Locator;
  readonly removeMovie: Locator;
  readonly movieMayLike: Locator;
  readonly movieMoreLike: Locator;
  readonly tvEpisodes: Locator;
  readonly detailInfoMovieTV: Locator;
  readonly buttonOnTV: Locator;
  readonly cancelPlans: Locator;
  readonly watchSeasonEpisodes: Locator;
  readonly movieBanner: Locator;
  readonly postOption: Locator;
  readonly videoOption: Locator;
  readonly clickMoreOpt: Locator;
  readonly movieItem: Locator;
  readonly popupSubscribe: Locator;
  readonly clickEmailOtp: Locator;
  readonly subscribeCloseBtn: Locator;
  readonly episodeLocator: Locator;
  readonly totalMovieTvTime: Locator;
  readonly currentMovieTvTime: Locator;
  readonly bannerMovie: Locator;
  readonly clickReplayBtn: Locator;
  readonly bannerMovieOn: Locator;
  readonly seasonMovieTv: Locator;
  readonly selectionSeason: Locator;
  readonly ratingInfo: Locator;
  readonly castInfo: Locator;
  readonly genresInfo: Locator;
  readonly coverTVseries: Locator;
  readonly clickEpisodesDetail: Locator;
  readonly progressBarBanner: Locator;
  readonly tvSeriesGenrePage: Locator;
  readonly timeOfMovie: Locator;
  readonly bannerTitleGJwPlus: Locator;
  readonly movieDetailBan: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.gjwBtn = page.locator(`//div[@class='headerMenu']//a[1]`);
    this.menuBtn = page.locator(`//div[contains(@class,'HamburgerMenu_menuBtn')]`);
    this.GJW_logo = page.locator(`//img[@alt='Gan Jing World']`);
    this.gjwPlus = page.locator(`//li[contains(@class,'MoviesHeader_active')]`);
    this.searchMovie = page.locator(`//input[@placeholder='Search movies']`);
    this.languageMovie = page.locator(`//button[@data-testid='header-lang']`);
    this.signinMovie = page.locator(`//div[@class='signinInfo']`);
    this.avatarAcc = page.locator(`//div[@class='userInfo']`);
    this.noticeMovie = page.locator(`//div[@class='notifyPopover navItem']`);
    this.genresMovieBtn = page.locator(`//div[contains(@class,'title MoviesHeader')]`);
    this.moviePlayAuto = page.locator(`//div[contains(@class,'MoviePlayer_active')]`);
    this.subtitleMovie = page.locator(`(//div[contains(@class,'rating')])[2]`);
    this.playMovieBtn = page.locator(`//div[contains(@class,'playBtn')]`);
    this.pauseMovieBtn = page.locator(`//div[contains(@class,'pauseBtn')]`);
    this.volumeMovieBtn = page.locator(`//div[contains(@class,'volumeWrap')]`);
    this.leftSwiperBtn = page.locator(`(//div[contains(@class,'swiper-button-prev')])[1]`);
    this.rightSwiperBtn = page.locator(`(//div[contains(@class,'swiper-button-next')])[1]`);
    this.movieTVTitle = page.locator(
      `//div[contains(@class,'swiper-slide-active')]//a[contains(@class,'mainTitle')] | //h1[contains(@class,'mainTitle')]`,
    );
    this.movieTVGenre = page.locator(
      `(//div[contains(@class,'swiper-slide-active')]//div[contains(@class,'MovieMetaInfos_metaItem')])[1]`,
    );
    this.movieTime = page.locator(
      `(//div[contains(@class,'movieSlide')]//div[contains(@class,'dotBefore')])[1] | //div[contains(@class,'infoGroup')]//div[contains(@class,'dotBefore')][2]`,
    );
    this.subtitleMovieBtn = page.locator(
      `//div[contains(@class,'swiper-slide-active')]//div[normalize-space()='CC'] | //div[contains(@class,'infoWrap')]//div[normalize-space()='CC']`,
    );
    this.rateInfo = page.locator(
      `(//div[contains(@class,'swiper-slide-active')]//div[contains(@class,'rating')])[1] | (//div[contains(@class,'infoWrap')]//div[contains(@class,'rating')])[1]`,
    );
    this.movieDescription = page.locator(
      `//div[contains(@class,'swiper-slide-active')]//div[contains(@class,'shTxt')]`,
    );
    this.movieTitleInDes = page.locator(`//h4[@class='dialog_title']`);
    this.movieDescriptionDetail = page.locator(
      `//div[@class='sh-content break-words dialog_content']`,
    );
    this.moviePublishedYear = page.locator(
      `((//div[contains(@class,'dialog_wrap')]//div[contains(@class,'dotBefore')])[1] | //div[contains(@class,'infoWrap')]//div[contains(@class,'dotBefore')])[1]`,
    );
    this.closeBtn = page.locator(`//button[contains(@class,'MovieInfoDialog_closeBtn')]`);
    this.CTAbutton = page.locator(
      `(//div[contains(@class,'swiper-slide-active')]//a[contains(@class,'MovieButton_movieButton')] | //div[contains(@class,'swiper-slide-active')]//button//span[contains(@class,'MovieButton_title')])[1]`,
    );
    this.viewAll = page.locator(`//a[contains(@class,'MoviesHomePage_viewAll')]`);
    this.allContent = page.locator(
      `//div[@class='block_x']//div[@class='contentGrid contentBlocksContainer']`,
    );
    this.thumbnailMovieTV = page.locator(`//div[@class='vidThumbWrap thumbnail relative']`);
    this.TVSeriesSection = page.locator(`//div[contains(text(),'TV Series')]`);
    this.planToSubscribe = page.locator(
      `(//button[contains(@aria-label,'Subscribe to standard plan')])[1]`,
    );
    this.gjwPlusSubscribeTitle = page.locator(
      `(//div[contains(@class,'StreamingPromoBanner_subTitle')])[1]`,
    );
    this.mySubscriptionsSection = page.locator(`//div[contains(@class,'flex items-center')]//h2`);
    this.GJWChannelIcon = page.locator(`(//div[contains(@class,'MovieSubscriptions_plus')])[1]`);
    this.rightSwiperChannelBtn = page.locator(
      `(//div[@class='swiper-button-next swiper-button movie-slider-next'])[1]`,
    );
    this.leftSwiperChannelBtn = page.locator(
      `(//div[@class='swiper-button-prev swiper-button movie-slider-prev'])[1]`,
    );
    this.signUpChannel = page.locator(
      `(//button[contains(@class,'MoviesHomePage_btnSubscribe')])[1]`,
    );
    this.SUBMIT_SIGNIN_BUTTON = page.getByTestId(`signin-dialog-signin`);
    this.moviePlayerDirectly = page.locator(
      `//div[@class='gjwContent movie group']//img[@alt='I Lived on Parker Avenue']`,
    );
    this.movieTVDescriptionDetail = page.locator(`//div[contains(@class,'shTxt')]`);
    this.movieTVGenresInDes = page.locator(
      `//div[contains(@class,'dialog_wrap')]//div[contains(@class,'metaInfo')]//div[1]`,
    );
    this.movieTvGenresDetail = page.locator(
      `//div[contains(@class,'infoWrap')]//div[contains(@class,'metaInfo')]//div[1]`,
    );
    this.titleMovieTV = page.locator(`(//h3[@class='contentTitle'])[1]`);
    this.expiredTime = page.locator(`//div[@class='movieLabels']`);
    this.trailerBtn = page.locator(`//button[@title='Trailer']`);
    this.playMovieTV = page.locator(`//button[contains(@class,'MovieButton_watch')]`);
    this.clickBackBtn = page.locator(
      `//button[@class='btn-basic btn-icon btn-text closePopupBtn']`,
    );
    this.clickSaveBtn = page.locator(`(//button[contains(@class,'MovieDetailPage_circleBtn')])[2]`);
    this.saveCollection = page.locator(`//label[normalize-space()='For later']`);
    this.clickCloseBtn = page.locator(`//div[contains(@class,'SaveToPopup_header')]//button`);
    this.likeBtn = page.locator(`//button[@title='Like']`);
    this.volumeAdjust = page.locator(`//div[contains(@class,'MovieBanner_slider')]`);
    this.clickMovieBanner = page.locator(`//div[contains(@class,'MovieDetailPage_movieBanner')]`);
    this.movieTitleDetail = page.locator(`//span[@class='vds-chapter-title']`);
    this.volumeMuted = page.locator(`//div[contains(@class,'unMuteBtn player_unMuteBtn')]`);
    this.fastForward = page.locator(
      `(//div[contains(@class,'player_floatBns')]//button[@class='vds-button'])[2]`,
    );
    this.rewindForward = page.locator(
      `(//div[contains(@class,'player_floatBns')]//button[@class='vds-button'])[1]`,
    );
    this.playMovieDetail = page.locator(`(//button[@data-testid='player-play'])[2]`);
    this.pauseMovieDetail = page.locator(`(//button[@data-testid='player-pause'])[2]`);
    this.volumeMovieDetail = page.locator(`//button[@data-testid='player-mute']`);
    this.movieTVtime = page.locator(`//div[@class='vds-time-group']`);
    this.adsMovie = page.locator(`//div[contains(@class,'adPlayer adShowing')]`);
    this.skipAds = page.locator(
      `//span[normalize-space()='Skip Ads'] | //span[normalize-space()='跳過廣告']`,
    );
    this.viewAdsMovie = page.locator(`(//span[.='Learn More'] | //span[.='了解更多'])[1]`);
    this.captionBtn = page.locator(`//button[@data-testid='player-caption']`);
    this.settingDetail = page.locator(`//button[@data-testid='player-settings']`);
    this.playSpeed = page.locator(`(//button[@data-testid='player-speed'])[1]`);
    this.qualityMovie = page.locator(`//button[@data-testid='player-quality']`);
    this.advancedMovie = page.locator(`//button[@data-testid='player-advanced']`);
    this.clickNativeCap = page.locator(`//button[@class='toggle-button']`);
    this.volumeSlider = page.locator(
      `(//div[contains(@class,'InlineTrailerControlButtons_bar')])[1]`,
    );
    this.volumeSliderDetail = page.locator(`//div[@aria-label='Volume']`);
    this.clickFullScreen = page.locator(`(//button[@data-testid='player-fullscreen'])[1]`);
    this.progressBar = page.locator(`(//div[@class='vds-slider-chapters'])[1]`);
    this.priceBuyOrRent = page.locator(`//div[contains(@class,'MovieDetailPage_buyOrRent')]`);
    this.buyOrRentPopup = page.locator(`(//div[contains(@class,'buyOrRentDialog')])[1]`);
    this.imgMovieTVContinue = page.locator(`(//div[@class='thumbWrap']//img)[1]`);
    this.progressBarContinue = page.locator(`(//div[contains(@class,'absolute bottom')])[1]`);
    this.shareBtn = page.locator(`//button[@title='Share']`);
    this.shareTitle = page.locator(`//h3[contains(@class,'ShareLinkV2Dialog_title')]`);
    this.sharePost = page.locator(`//div[contains(@class,'ShareLinkV2Dialog_postMain')]`);
    this.myAvatarOption = page.locator("button.navItem div.navIcon.user-avatar");
    this.thumbMovieTvPost = page.locator("(//div[contains(@class,'thumbWrap')]//img)[1]");
    this.urlMovieTvPost = page.locator("(//div[contains(@class,'postBlock_domainName')])[1]");
    this.titleMovieTvPost = page.locator("(//div[contains(@class,'postBlock_movieTitle')])[1]");
    this.descriptionMovieTvPost = page.locator(
      "(//div[contains(@class,'postBlock_movieDescription')])[1]",
    );
    this.labelTimeMovieTv = page.locator("(//div[contains(text(),'Season')])[1]");
    this.followOption = page.locator(
      "//button[contains(@class,'btn-basic btn-text channel_subTab')]",
    );
    this.followChannel = page.locator("(//a[contains(@class,'overflow-hidden')])[1]");
    this.postMovieTv = page.locator("//a[contains(@class,'cursor-pointer flex items-baseline')]");
    this.clickThreeDot = page.locator(
      "//div[contains(@class,'postBlock')]//span[contains(@class,'startIcon')]",
    );
    this.clickConfirmDelete = page.locator("//button[contains(@class,'dialog_btn ok_btn black')]");
    this.createNewCollect = page.locator("//div[contains(@class,'SaveToPopup_createNewBtn')]");
    this.newCollection = page.locator("//input[@placeholder='Please enter a collection name...']");
    this.createCollection = page.locator("//button[@title='Create']");
    this.movieTitleInCollection = page.locator('(//h3[contains(@class,"cascadingTitle")])[1]');
    this.backToCollection = page.locator("//a[contains(@class,'collectionPage_container')]");
    this.threeDotBtn = page.locator(
      "//div[@class='gjwContent movie group']//div[@class='pm-menuWrapper']//button | (//div[contains(@class,'dropdown ChannelCollection')])[1]",
    );
    this.removeMovie = page.locator(
      "//span[contains(text(),'Remove from')] | //span[normalize-space()='Delete']",
    );
    this.movieMayLike = page.locator("//div[normalize-space()='You may like']");
    this.movieMoreLike = page.locator("//div[normalize-space()='More like this']");
    this.tvEpisodes = page.locator("//div[normalize-space()='Episodes']");
    this.detailInfoMovieTV = page.locator("//div[normalize-space()='Details']");
    this.buttonOnTV = page.locator(
      "(//div[contains(@class,'MovieDetailPage_content')]//button)[1]",
    );
    this.cancelPlans = page.locator("//button[contains(@class,'absolute top')]");
    this.watchSeasonEpisodes = page.locator("(//div[contains(text(),'S1E2')])[1]");
    this.movieBanner = page.locator("//div[contains(@class,'MoviePlayer_moviePlayer')]");
    this.postOption = page.locator("//span[normalize-space()='Posts']");
    this.videoOption = page.locator("//span[normalize-space()='Videos']");
    this.clickMoreOpt = page.locator("//button[@title='More']");
    this.movieItem = page.locator(
      "//div[@class='gjwContent movie group'] | (//div[@class='contentBlock'])[1]",
    );
    this.popupSubscribe = page.locator("//div[contains(@class,'SubscriptionPopup_title')]");
    this.clickEmailOtp = page.locator("//button[@title='Email'] | //button[@title='電子郵件']");
    this.subscribeCloseBtn = page.locator(
      "//div[contains(@class,'SubscriptionPopup_closeButton')]",
    );
    this.episodeLocator = page.locator("//div[contains(@id,'episode')]");
    this.totalMovieTvTime = page.locator(".vds-time-group span.vds-time:last-of-type");
    this.bannerMovie = page.locator("(//div[contains(@class,'MovieDetailPage_movieBanner')])[1]");
    this.currentMovieTvTime = page.locator(".vds-time-group span.vds-time:first-of-type");
    this.clickReplayBtn = page.locator("(//button[@class='vds-button play-button'])[1]");
    this.bannerMovieOn = page.locator("(//div[@role='group']");
    this.seasonMovieTv = page.locator("//div[contains(@class,'customDropdown_top')]");
    this.selectionSeason = page.locator("//div[@id='headlessui-portal-root']//li");
    this.ratingInfo = page.locator(
      "//div[normalize-space()='Rating Information']/following-sibling::div",
    );
    this.castInfo = page.locator("//div[normalize-space()='Cast']/following-sibling::div");
    this.genresInfo = page.locator("//div[normalize-space()='Genres']/following-sibling::div");
    this.coverTVseries = page.locator(
      "//div[contains(@class,'relative')]//img[@alt='Fantastic Friends']",
    );
    this.clickEpisodesDetail = page.locator(
      "(//button[contains(@class,'rounded-md black')][contains(text(),'Buy Episode')])[1]",
    );
    this.progressBarBanner = page.locator("//span[contains(@class,'MovieButton_progress')]");
    this.tvSeriesGenrePage = page.locator("section[data-zone='tvseries']");
    this.timeOfMovie = page.locator("(//div[contains(@class,'videoDuration')])[1]");
    this.bannerTitleGJwPlus = page.locator("//div[contains(@class,'StreamingPromoBanner_title')]");
    this.movieDetailBan = page.locator("//div[contains(@class,'vds-movie Movie')]");
  }

  async navigateToPage({loginPage}): Promise<void> {
    await loginPage.navigateToURL();
    await this.page.waitForTimeout(Timer.SS);
  }

  async loginAccount({loginPage}, accountData) {
    const {email, password} = accountData;
    await loginPage.login({
      username: email,
      password: password,
    });
    await this.page.waitForTimeout(Timer.SS);
  }

  async loginAccGJW({loginPage}, accountData) {
    const {email, password} = accountData;
    await loginPage.loginThisPage({
      username: email,
      password: password,
    });
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickGJWMovie(): Promise<void> {
    await this.gjwBtn.click();
    await this.page.waitForTimeout(Timer.SM);
  }

  async clickXPlansPremium(): Promise<void> {
    await this.cancelPlans.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickBack(): Promise<void> {
    await this.clickBackBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickOptionMenu({option}): Promise<void> {
    await this.page.locator(detailOption(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickLeftRightSwiperBtn(): Promise<void> {
    await this.rightSwiperChannelBtn.click();
    await this.page.waitForTimeout(Timer.SM);
    await this.leftSwiperChannelBtn.click();
    await this.page.waitForTimeout(Timer.SM);
  }

  async clickGJWLanguage({option}): Promise<void> {
    await this.languageMovie.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.clickOptionMenu({option});
  }

  async clickGJWPlus(): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(this.gjwPlus);
    return newPage;
  }
  async clickPlanToSubscribe(): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(this.SUBMIT_SIGNIN_BUTTON);
    return newPage;
  }

  async clickCTAbutton(): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(this.CTAbutton.first());
    return newPage;
  }

  async clickKidMovie(option): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(detailOption(option));
    return newPage;
  }

  async clickGJWChannelIcon(): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(this.GJWChannelIcon);
    return newPage;
  }

  async clickMovieTVContinue(): Promise<Page> {
    const newPage = await this.handleNavigationInSameTab(this.imgMovieTVContinue);
    return newPage;
  }

  async clickGenreViewAll(option: string): Promise<Page> {
    const locator = this.page.locator(nameDetailOption(option));
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickChannelIcon(index: string): Promise<Page> {
    const locator = this.page.locator(channelIcon(index));
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickGJWMenu(option: string): Promise<Page> {
    const locator = this.page.locator(detailOption(option));
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickGenresMenu(option: string): Promise<Page> {
    const locator = this.page.locator(genresMenuOption(option));
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickActionButton(title: string): Promise<Page> {
    const locator = this.page.locator(actionBtn(title)).first();
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickPayNow(button: String): Promise<Page> {
    const locator = this.page.locator(buttonOpt(button));
    const newPage = await this.handleNavigationInSameTab(locator);
    return newPage;
  }

  async clickGenresMovie() {
    await this.genresMovieBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickSubscription({option}) {
    const subscribeBtn = this.page.locator(detailOption(option));
    await subscribeBtn.click();
  }

  async verifyText({locator, title}) {
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(title);
  }

  async verifyMenuShow({
    options,
    signinMovie,
    avatarAcc,
    notice,
    locator,
  }: {
    options;
    signinMovie?: string;
    avatarAcc?: string;
    notice?: Locator;
    locator;
  }): Promise<void> {
    await expect(this.menuBtn).toBeVisible();
    await expect(this.GJW_logo).toBeVisible();
    await expect(this.gjwPlus).toBeVisible();

    const detailsToCheck = [
      ...options.map((option) => ({
        locator: detailOption(option),
        text: option,
      })),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
    await expect(this.searchMovie).toBeVisible();
    if (signinMovie) {
      await this.verifyText({locator, title: signinMovie});
    }

    if (notice) {
      await expect(notice).toBeVisible();
    }

    if (avatarAcc) {
      await this.verifyText({locator, title: avatarAcc});
    }

    await this.page.waitForTimeout(Timer.SS);
  }

  async gjwNewPage({options}) {
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    const newGJWPage = await this.clickGJWPlus();
    await movieDetailPage.verifyGJWPlus(newGJWPage);
    await this.page.waitForTimeout(Timer.SS);

    for (const opt of options) {
      const newPage = await this.clickGJWMenu(opt);

      switch (opt) {
        case MovieMenu.free:
          await movieDetailPage.verifyMovieFree(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.courses:
          await movieDetailPage.verifyMovieCourses(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.epic:
          await movieDetailPage.verifyMovieEpic(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.kid:
          await movieDetailPage.verifyMovieKid(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.liveTv:
          await movieDetailPage.verifyMovieLiveTv(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.subscription:
          await movieDetailPage.verifyMovieSubscription(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        case MovieMenu.purchased:
          await movieDetailPage.verifyMoviePurchased(newPage);
          await newPage.waitForTimeout(Timer.SS);
          break;
        default:
          throw new Error(`Unknown option: ${opt}`);
      }
    }
    await this.page.waitForTimeout(Timer.SS);
  }

  async GenresNewPage({options}) {
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    for (const opt of options) {
      await this.clickGenresMovie();
      const newPage = await this.clickGenresMenu(opt);

      await movieDetailPage.verifyMovieGenres(newPage, opt);
      await this.page.waitForTimeout(Timer.SS);
    }
  }

  async clickGenrePage({option, index}) {
    await this.clickGenresMovie();
    await this.page.locator(genresMenuOption(option)).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(movieOption(index)).click();
  }

  async verifyGJWSaleOff(): Promise<void> {
    for (const msg of messages.SaleOff) {
      const locatorMsg = this.page.locator(actionBtn(msg));

      if (await locatorMsg.isVisible()) {
        await expect(locatorMsg).toBeVisible();
        await this.rightSwiperBtn.click();
      } else {
        await expect(locatorMsg).not.toBeVisible();
      }
      await this.page.waitForTimeout(Timer.SS);
    }
  }

  async verifyWatchMovieInBanner(): Promise<void> {
    const movieBannerActive = await this.moviePlayAuto.isVisible().catch(() => false);

    if (movieBannerActive) {
      await expect(this.moviePlayAuto).toBeVisible();
      await expect(this.subtitleMovieBtn).toBeEnabled();
    } else {
      await expect(this.moviePlayAuto).not.toBeVisible();
      await this.page.waitForTimeout(Timer.SS);
      await this.rightSwiperBtn.click();
    }
  }

  async clickPlayOrPauseMovie(): Promise<void> {
    await this.playMovieBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.pauseMovieBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickVolumeMovie(): Promise<void> {
    await this.volumeMovieBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.volumeMovieBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickSwiperButton(): Promise<void> {
    await this.leftSwiperBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.rightSwiperBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async navigateAndVerifyDetail(clickFn: () => Promise<Page>): Promise<void> {
    const newPage = await clickFn();
    const moviePage = new MovieDetailPage(newPage, newPage.context());

    const checks = [
      () => moviePage.verifyDetailMovie(newPage),
      () => moviePage.verifyPayPage(newPage),
      () => moviePage.verifyGJWPlus(newPage),
    ];

    for (const check of checks) {
      try {
        await check();
        break;
      } catch (e) {}
    }
    await newPage.waitForTimeout(Timer.SS);
  }

  async verifyDetailPage({title}) {
    const clickPlayMovie = await this.playMovieBtn.isVisible().catch(() => false);

    if (clickPlayMovie) {
      await expect(this.playMovieBtn).toBeVisible();
      await this.playMovieBtn.click();
    } else {
      await expect(this.playMovieBtn).not.toBeVisible();
    }

    await this.page.waitForTimeout(Timer.SS);
    let found = false;

    const titles = Array.isArray(title) ? title : [title];

    while (!found) {
      for (const opt of titles) {
        const actionBtnLocator = this.page.locator(actionBtn(opt)).first();
        const isVisible = await actionBtnLocator.isVisible();

        if (isVisible) {
          await this.navigateAndVerifyDetail(() => this.clickActionButton(opt));
          found = true;
          break;
        }
      }

      if (!found) {
        await this.rightSwiperBtn.click();
        let playMovie = false;
        try {
          await this.playMovieBtn.waitFor({state: "visible", timeout: Timer.SM});
          playMovie = true;
        } catch {
          playMovie = false;
        }

        if (playMovie) {
          await this.playMovieBtn.click();
        } else {
          await expect(this.playMovieBtn).not.toBeVisible();
        }
      }
    }
  }

  async verifyMovieFullScreen(): Promise<void> {
    const isMovieFullScreen = await this.page.evaluate(
      (selector) => {
        const el = document.querySelector(selector);
        return document.fullscreenElement === el;
      },
      await this.movieBanner.evaluate((el) => el.getAttribute("selector")),
    );
    expect(isMovieFullScreen).toBeTruthy();
  }

  async scrollToBottomToLoadMore(): Promise<void> {
    await this.page.evaluate(() => window.scrollBy(0, 1000));
    await this.page.waitForTimeout(Timer.SS);
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(Timer.SM);
  }

  async scrollDown(): Promise<void> {
    await this.page.evaluate(() => window.scrollBy(0, 500));
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyGenreMovieTV(locator): Promise<void> {
    await expect(locator).toBeVisible();
    const genreText = await locator.textContent();
    if (!genreText) {
      throw new Error("Genre text is empty or not found");
    }
    const allowedGenres = MovieTVGenres as readonly string[];
    if (genreText.includes("/")) {
      const genres = genreText.split("/").map((g) => g.trim());
      for (const genre of genres) {
        expect(allowedGenres).toContain(genre);
      }
    } else {
      const genre = genreText.trim();
      expect(allowedGenres).toContain(genre);
    }
  }

  async verifyTVorMovie(): Promise<void> {
    const movieTimeVisible = await this.movieTime.isVisible().catch(() => false);

    if (movieTimeVisible) {
      await expect(this.movieTime).toBeVisible();
    } else {
      await expect(this.movieTime).not.toBeVisible();
    }
    if ((await this.subtitleMovieBtn.count()) > 0) {
      await expect(this.subtitleMovieBtn).toBeVisible();
    }
  }

  async verifyRateMovieTv(): Promise<void> {
    await expect(this.rateInfo).toBeVisible();
    const rateText = await this.rateInfo.textContent();
    const allowedGenres = MovieRating as readonly string[];
    const genre = rateText.trim();
    expect(allowedGenres).toContain(genre);
  }

  async verifyDescription({locator}): Promise<void> {
    await expect(this.movieTitleInDes).toBeVisible();
    await this.verifyGenreMovieTV(locator);
    await expect(this.moviePublishedYear).toBeVisible();
    await this.verifyTVorMovie();
    await this.verifyRateMovieTv();
    await expect(this.movieDescriptionDetail).toBeVisible();
    await this.closeBtn.click();
  }

  async verifyCTAbutton(): Promise<void> {
    await expect(this.CTAbutton.first()).toBeVisible();
    const CTATitle = await this.CTAbutton.first().textContent();
    const allowedCTA = CTAbuttonMovie as readonly string[];
    const genre = CTATitle.trim();
    expect(allowedCTA).toContain(genre);
    await this.navigateAndVerifyDetail(this.clickCTAbutton.bind(this));
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyInfoOnTrailer({genreInDes, locator}): Promise<void> {
    await expect(this.movieTVTitle).toBeVisible();
    await expect(this.movieDescription).toBeVisible();
    await this.movieDescription.click();
    await this.verifyDescription({locator: genreInDes});

    await this.verifyGenreMovieTV(locator);

    await this.verifyTVorMovie();
    await this.verifyRateMovieTv();
    await this.clickPlayOrPauseMovie();
    await this.clickVolumeMovie();
    await this.verifyCTAbutton();
  }

  async verifyContinueWatching({title}): Promise<void> {
    const continueWatch = await this.page.locator(titleGenreOpt(title));
    await continueWatch.scrollIntoViewIfNeeded();
    await this.verifyText({locator: continueWatch, title});
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.imgMovieTVContinue).toBeVisible();
    await expect(this.progressBarContinue).toBeVisible();
    await this.navigateAndVerifyDetail(this.clickMovieTVContinue.bind(this));
  }

  async verifyNotSeeSubscribe({option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    const subscribeBtn = this.page.locator(labelOtp(option));
    await expect(subscribeBtn).not.toBeVisible();
  }

  async verifyWatchDetailMovieTV({option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    const watchDetailBtn = this.page.locator(detailOption(option));
    await expect(watchDetailBtn.first()).toBeVisible();
  }

  async clickWatchDetailMovieTV({option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    const watchDetailBtn = this.page.locator(buttonOpt(option));
    await watchDetailBtn.first().click({force: true});
    await this.page.waitForTimeout(Timer.SM);
  }

  async verifySeeSubscribe({option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    const subscribeBtn = this.page.locator(labelOtp(option));
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyText({locator: subscribeBtn, title: option});
  }

  async verifySubscribe({title, locator, option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(labelOtp(option)).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyText({locator, title});
  }

  async verifySubscribeGJWPre({loginPage, option}, accountData): Promise<void> {
    const watchDetailBtn = this.page.locator(detailOption(option));
    await watchDetailBtn.first().click({force: true});
    await this.loginAccGJW({loginPage}, accountData);
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    const newPage = await this.clickPlanToSubscribe();
    await movieDetailPage.verifyPayPage(newPage);
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyPopupSubscribeGJWPre(
    {loginPage, option, locator, title},
    accountData,
  ): Promise<void> {
    const watchDetailBtn = this.page.locator(detailOption(option));
    await watchDetailBtn.first().click({force: true});
    await this.verifyText({locator, title});
    await this.clickEmailOtp.click();
    await this.loginAccGJW({loginPage}, accountData);
  }

  async clickBtnGJWPre({option, button}: {option?: string; button?: string}): Promise<void> {
    const detail = this.page.locator(detailOption(option));
    const buttonOp = this.page.locator(buttonEpisodeOpt(button));

    const watchDetailBtn = detail.or(buttonOp);
    await watchDetailBtn.first().hover();
    await expect(watchDetailBtn).toBeVisible({timeout: Timer.SM});
    await watchDetailBtn.first().click({force: true});
  }

  async verifyPopupGJWPre(): Promise<void> {
    await this.subscribeCloseBtn.click();
    await this.verifyText({locator: this.popupSubscribe, title: labelMessages.SubscribeGJW});
  }

  async clickViewAllMovieTV(): Promise<void> {
    await this.scrollDown();
    await this.viewAll.first().click();
    await expect(this.allContent).toBeVisible();
  }

  async verifyDurationContentOnFeatured({option}): Promise<void> {
    const durationContent = this.page.locator(durationOption(option));
    await expect(durationContent.first()).toBeVisible();
    await expect(durationContent.first()).toContainText(option);
  }

  async verifyShowElementFeatured({getDuration, seasonNumber}): Promise<void> {
    await this.clickViewAllMovieTV();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.thumbnailMovieTV.first()).toBeVisible();
    const durationMovie = await getDuration();
    await this.verifyDurationContentOnFeatured({option: durationMovie});
    await this.page.waitForTimeout(Timer.SS);

    await this.page.goBack();
    await expect(this.TVSeriesSection).toBeVisible();
    await this.TVSeriesSection.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyDurationContentOnFeatured({option: seasonNumber});
  }

  async verifyGJWChannel({locator, title}): Promise<void> {
    await this.verifyText({locator, title});
    await expect(this.GJWChannelIcon).toBeVisible();
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    const newGJWPage = await this.clickGJWChannelIcon();
    await movieDetailPage.verifyMovieSubscription(newGJWPage);
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyCooperatedChannel({locator, title, index}): Promise<void> {
    await this.verifyText({locator, title});
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    const newGJWPage = await this.clickChannelIcon(index);
    await movieDetailPage.verifyMovieSubscription(newGJWPage);
    await this.page.waitForTimeout(Timer.SS);
    await newGJWPage.goBack();
  }

  async verifySignUpChannel({locator, title, loginPage, option}, accountData): Promise<void> {
    await this.verifyText({locator, title});
    await this.signUpChannel.click();
    await this.verifySubscribeGJWPre({loginPage, option}, accountData);
  }
  // await this.verifyPopupSubscribeGJWPre({loginPage, option, locator, title}, accountData);

  async verifyMoviePlayer({index}): Promise<void> {
    await this.scrollDown();
    await this.page.locator(movieOption(index)).click();
    await expect(this.movieBanner).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.goBack();
  }

  async clickMovie({index}): Promise<void> {
    await this.scrollDown();
    await this.page.locator(movieOption(index)).click();
  }

  async clickFreeMovie({index, option}): Promise<void> {
    await this.clickOptionMenu({option});
    await this.page.waitForTimeout(Timer.SS);
    await this.clickMovie({index});
  }

  async verifyWatchFreeMovieSignIn({loginPage, option}, accountData): Promise<void> {
    await this.clickWatchDetailMovieTV({option});
    await this.loginAccGJW({loginPage}, accountData);
    await this.navigateAndVerifyDetail(this.clickPlanToSubscribe.bind(this));
  }

  async verifyMovieTVDetailPage({locatorGenre}): Promise<void> {
    await expect(this.movieTVTitle).toBeVisible();
    await expect(this.movieTVDescriptionDetail).toBeVisible();
    await this.verifyGenreMovieTV(locatorGenre);
    await expect(this.moviePublishedYear).toBeVisible();
    await this.verifyRateMovieTv();
  }

  async genresViewAll({option}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());
    for (const opt of option) {
      await this.tvSeriesGenrePage.scrollIntoViewIfNeeded({timeout: Timer.SM});
      const locator = this.page.locator(nameDetailOption(opt));
      await expect(locator).toBeVisible();
      await this.page.waitForTimeout(Timer.SM);
      const newPage = await this.clickGenreViewAll(opt);
      await this.page.waitForTimeout(Timer.SS);
      await movieDetailPage.verifyMovieGenres(newPage, opt);
    }
  }

  async verifyGenresPage({title, index, locatorGenre}): Promise<void> {
    const genresOption = this.page.locator(titleGenreOpt(title));
    await this.verifyText({locator: genresOption, title});
    await expect(this.allContent).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(movieOption(index)).click();
    await this.verifyTVorMovie();
    await this.verifyMovieTVDetailPage({locatorGenre});
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyPurchasedPage({option, titlePage, titleMovie, locator}): Promise<void> {
    await this.clickOptionMenu({option});
    const purchasedTitle = this.page.locator(titleGenreOpt(titlePage));
    await this.verifyText({locator: purchasedTitle, title: titlePage});

    await this.verifyText({locator, title: titleMovie});
    /* await this.verifyDurationContentOnFeatured({option: durationMovie});*/
    await expect(this.expiredTime).toBeVisible();
  }

  async watchTrailer({index, title}): Promise<void> {
    await this.verifyDetailPage({title});
    await this.subscribeCloseBtn.click();
    await this.clickMovie({index});
    await this.page.waitForTimeout(Timer.SS);
    await this.page.goBack();
  }

  async saveMovie(): Promise<void> {
    await this.clickSaveBtn.click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    await this.saveCollection.click();
    await this.clickCloseBtn.click();
  }

  async volumeAdjustMovie({locator, volumeSlider}): Promise<void> {
    await locator.click();
    const slider = volumeSlider;
    const box = await slider.boundingBox();
    await this.page.waitForTimeout(Timer.SS);

    if (box) {
      await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await this.page.mouse.down();
      await this.page.waitForTimeout(Timer.SS);
      await this.page.mouse.move(box.x + box.width - 5, box.y + box.height / 2);
      await this.page.mouse.up();
    }
  }

  async verifyUIControlsAligned({locators}: {locators: Locator[]}): Promise<void> {
    const boxes = await Promise.all(locators.map((el) => el.boundingBox()));

    for (const box of boxes) {
      expect(box).toBeTruthy();
    }

    for (let i = 0; i < boxes.length - 1; i++) {
      const current = boxes[i]!;
      const next = boxes[i + 1]!;

      const sameRow = Math.abs(current.y - next.y) < 10;
      const closeEnough = next.x > current.x && next.x - current.x < 200;

      expect(sameRow).toBeTruthy();
      expect(closeEnough).toBeTruthy();

      await expect(locators[i]).toBeVisible();
      await expect(locators[i + 1]).toBeVisible();
    }
  }

  async clickMovieTvDetailAndBack(): Promise<void> {
    await this.playMovieTV.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyAdsMovieTV();
    await this.clickMovieBanner.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyMovieFullScreen();
    await this.clickBack();
  }

  async verifyTrailerDetail({locator, volumeSlider}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyMovieFullScreen();
    if (await this.moviePlayAuto.isVisible()) await expect(this.moviePlayAuto).toBeVisible();
    if (locator && (await locator.isVisible()))
      await this.volumeAdjustMovie({locator, volumeSlider});
    const movieTrailerVisible = await this.trailerBtn.isVisible().catch(() => false);

    if (movieTrailerVisible) {
      await expect(this.trailerBtn).toBeVisible();
      await this.trailerBtn.click();
      await this.clickBack();
    } else {
      await expect(this.trailerBtn).not.toBeVisible();
    }
    await this.saveMovie();
    await this.page.waitForTimeout(Timer.SS);
    await this.saveMovie();
    await this.likeBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.likeBtn.click();
    await expect(this.shareBtn).toBeVisible();
  }

  async fastOrRewindForward(): Promise<void> {
    await this.fastForward.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.rewindForward.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async playOrPauseMovieDetail(): Promise<void> {
    await this.playMovieDetail.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.pauseMovieDetail.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyTitleInBottomCenter(): Promise<void> {
    await this.pauseMovieDetail.click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    const box = await this.movieTitleDetail.boundingBox();
    const viewport = this.page.viewportSize();

    expect(box).toBeTruthy();
    expect(viewport).toBeTruthy();
    const horizontallyCentered = Math.abs(box!.x + box!.width / 2 - viewport!.width / 2) < 50;
    const nearBottom = box!.y + box!.height >= viewport!.height * 0.9;
    expect(horizontallyCentered).toBeTruthy();
    expect(nearBottom).toBeTruthy();

    await expect(this.movieTitleDetail).toBeVisible();
  }

  async verifyAdsMovieTV(): Promise<void> {
    let ads = 0;
    let maxAds = 5;
    while (true) {
      let adsMovieDetail = false;
      try {
        await this.viewAdsMovie.waitFor({state: "visible", timeout: Timer.SM});
        adsMovieDetail = true;
      } catch {
        adsMovieDetail = false;
      }

      if (adsMovieDetail) {
        await this.skipAds.click();
        await this.page.waitForTimeout(Timer.SS);
        ads++;
      } else {
        await expect(this.viewAdsMovie).not.toBeVisible();
        break;
      }

      if (ads >= maxAds) {
        throw new Error("Max ads reached");
      }
    }
  }

  async progressBarMovie(): Promise<void> {
    const slider = this.progressBar;
    const box = await slider.boundingBox();
    await this.page.waitForTimeout(Timer.SS);
    if (box) {
      const startX = box.x + 10;
      const startY = box.y + 5;

      await this.page.mouse.move(startX, startY);
      await this.page.mouse.down();
      await this.page.waitForTimeout(Timer.SS);

      const endX = startX + 400;
      await this.page.mouse.move(endX, startY);
      await this.page.mouse.up();
    }
  }

  async captionButtonDetail({langCaption}): Promise<void> {
    await this.captionBtn.click();
    await this.page.locator(detailOption(langCaption)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickSpaceBottomNoPauseMovie(): Promise<void> {
    const box = await this.movieTitleDetail.boundingBox();
    if (box) {
      const randomX = box.x + Math.random() * box.width;
      const randomY = box.y + Math.random() * box.height;
      await this.page.mouse.click(randomX, randomY);
    }
  }

  async settingMovieTvDetail({speedOption, qualityOption, indexQuality}): Promise<void> {
    await this.settingDetail.click();
    await this.playSpeed.click();
    await this.page.locator(detailOption(speedOption)).click();
    await this.page.waitForTimeout(Timer.SS);

    await this.qualityMovie.click();
    await this.page.locator(settingOpt(qualityOption, indexQuality)).click();
    await this.page.waitForTimeout(Timer.SS);

    await this.advancedMovie.click();
    await this.clickNativeCap.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async watchMovieTVDetail({
    locator,
    title,
    volumeLocator,
    langCaption,
    speedOption,
    qualityOption,
    volumeSlider,
    indexQuality,
  }): Promise<void> {
    await expect(this.movieTVTitle).toBeVisible();
    const titleMovieTV = await this.movieTVTitle.innerText();
    await this.playMovieTV.click();
    await this.page.waitForTimeout(Timer.SM);
    await this.verifyAdsMovieTV();

    await this.verifyTitleInBottomCenter();
    const titleMovieTVDetail = await this.movieTitleDetail.innerText();
    expect(titleMovieTV.trim()).toContain(titleMovieTVDetail.trim());

    await this.playOrPauseMovieDetail();
    await this.fastOrRewindForward();

    await this.volumeMovieDetail.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyText({locator, title});
    await this.volumeAdjustMovie({locator: volumeLocator, volumeSlider});

    await this.verifyUIControlsAligned({locators: [this.volumeMovieDetail, this.movieTVtime]});
    await this.clickFullScreen.click();
    await this.progressBarMovie();
    await this.clickSpaceBottomNoPauseMovie();
    await this.captionButtonDetail({langCaption});
    await this.settingMovieTvDetail({speedOption, qualityOption, indexQuality});
    await this.playMovieTV.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyPriceBuyOrRent({locator, title, titleOption}): Promise<void> {
    await this.verifyDetailPage({title: titleOption});
    await this.verifyText({locator, title});
  }

  async clickBtnGoToStripe({button}): Promise<void> {
    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());
    const newPage = await this.clickPayNow(button);
    await movieDetailPage.verifyPayPage(newPage);
    await this.page.waitForTimeout(Timer.SM);
  }

  async clickBuyOrRent({title, option, index, button}): Promise<void> {
    await this.priceBuyOrRent.click();
    await expect(this.buyOrRentPopup).toBeVisible();
    const buyOrRent = this.page.locator(settingOpt(option, index));
    await this.verifyText({locator: buyOrRent, title});
    await this.clickBtnGoToStripe({button});
  }

  async verifyPageOption({option}) {
    await this.myAvatarOption.click();
    await this.page.locator(pageOption(option)).click();
  }

  async verifyMenuOption({option}) {
    await this.myAvatarOption.click();
    await this.page.locator(buttonOpt(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyContentOption({contentTitle, index, pageOpt}) {
    await this.verifyPageOption({option: pageOpt});
    await this.page.waitForTimeout(Timer.SM);
    const locator = this.page.locator(settingOpt(contentTitle, Number(index)));
    const menuOtpTitle = await locator.isVisible().catch(() => false);

    if (menuOtpTitle) {
      await locator.click();
    } else {
      await this.clickMoreOpt.click();
      await locator.click();
    }
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyPostMovieTv({type}: {type: string}): Promise<void> {
    await expect(this.thumbMovieTvPost).toBeVisible();

    if (type === "Movie") {
      const elements = await this.page.locator("//div").allTextContents();
      const found = elements.find((text) => /\b(\d{1,2}:)?\d{1,2}:\d{2}\b/.test(text));
      expect(found).toBeTruthy();
    } else if (type === "TV") {
      await expect(this.page.locator(labelOtp("Season")).first()).toBeVisible();
    }

    await expect(this.urlMovieTvPost).toBeVisible();
    await expect(this.titleMovieTvPost).toBeVisible();
    await expect(this.descriptionMovieTvPost).toBeVisible();
  }

  async verifyShareMovieTV({title, locator, option, index, pageOpt, contentTitle}): Promise<void> {
    await this.verifyUIControlsAligned({locators: [this.likeBtn, this.shareBtn]});
    await this.shareBtn.click();
    await this.verifyText({locator, title});
    await expect(this.sharePost).toBeVisible();
    await this.page.locator(detailOption(option)).click();
    await this.verifyContentOption({contentTitle, index, pageOpt});
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyPostFollowChannel({contentTitle, index, pageOpt}): Promise<void> {
    await this.verifyContentOption({contentTitle, index, pageOpt});
    await this.followOption.click();
    await this.followChannel.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.videoOption.click({force: true});
    await this.page.waitForTimeout(Timer.SM);
    await this.postOption.click({force: true});
  }

  async deletePost({contentTitle, index, option, pageOpt}): Promise<void> {
    await this.verifyContentOption({contentTitle, index, pageOpt});
    await this.page.waitForTimeout(Timer.SS);
    await this.scrollDown();
    await this.clickThreeDot.first().click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(detailOption(option)).click();
    await this.clickConfirmDelete.click();
  }

  async createNewCollection({title}): Promise<void> {
    await this.clickSaveBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.createNewCollect.click();
    await this.newCollection.fill(title);
    await this.createCollection.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.clickCloseBtn.click({force: true});
  }

  async verifyLikeAndSave({title}): Promise<void> {
    await this.likeBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.likeBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.saveMovie();
    await this.createNewCollection({title});
  }

  async verifyMovieSaveCollection({
    contentTitle,
    index,
    pageOpt,
    option,
    optionNew,
  }): Promise<void> {
    await expect(this.movieTVTitle).toBeVisible();
    const titleMovieTV = await this.movieTVTitle.textContent();

    await this.page.waitForTimeout(Timer.SS);
    await this.verifyContentOption({contentTitle, index, pageOpt});
    await this.page.locator(pageOption(option)).click();
    await this.page.waitForTimeout(Timer.SM);
    const fullText = await this.movieTitleInCollection.textContent();
    await this.page.waitForTimeout(Timer.SS);
    const spanLocator = this.movieTitleInCollection.locator("span");
    let labelText = "";
    if ((await spanLocator.count()) > 0) {
      await expect(spanLocator.first()).toBeVisible();
      labelText = await spanLocator.first().textContent();
    }

    const titleMovieTVInCollection = fullText.replace(labelText, "").trim();
    expect(titleMovieTV.trim()).toContain(titleMovieTVInCollection);
    await this.deleteMovieTV();

    await this.backToCollection.click();
    await this.page.locator(pageOption(optionNew)).first().click();
    const titleMovieTVNewCollection = fullText.replace(labelText, "").trim();
    expect(titleMovieTV.trim()).toContain(titleMovieTVNewCollection);
    await this.backToCollection.click();
    await this.deleteMovieTV();
  }

  async deleteMovieTV(): Promise<void> {
    await this.movieItem.first().hover();
    await expect(this.threeDotBtn.first()).toBeVisible();
    await this.threeDotBtn.first().click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    await this.removeMovie.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.clickConfirmDelete.click();
  }

  async verifyBannerMovieTVDetail({
    locatorGenre,
    genreInDes,
    locator,
    volumeSlider,
  }): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyTVorMovie();
    await this.verifyMovieTVDetailPage({locatorGenre});

    await expect(this.movieTVDescriptionDetail).toBeVisible();
    await this.movieTVDescriptionDetail.click();
    await this.verifyDescription({locator: genreInDes});

    await this.verifyTrailerDetail({locator, volumeSlider});
  }

  async verifyInfoUnderBannerMovieTV(): Promise<void> {
    const movieMayLike = await this.movieMayLike.isVisible().catch(() => false);
    const movieMoreLike = await this.movieMoreLike.isVisible().catch(() => false);
    await this.page.waitForTimeout(Timer.SS);

    if (movieMoreLike && !movieMayLike) {
      await this.movieMoreLike.click();
    } else if (movieMayLike) {
      await this.movieMayLike.click();
      await this.page.waitForTimeout(Timer.SS);
      if (movieMoreLike) {
        await this.movieMoreLike.click();
      }
    } else {
      await expect(this.tvEpisodes).toBeVisible();
      await this.tvEpisodes.click();
    }
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.detailInfoMovieTV).toBeVisible();
    await this.detailInfoMovieTV.click();
  }

  async clickGJWPremiumOnTV({title}): Promise<void> {
    const premiumBtn = this.page.locator(detailOption(title));
    await this.verifyText({locator: premiumBtn, title});

    const movieDetailPage = new MovieDetailPage(this.page, this.page.context());

    const newPage = await this.clickGJWMenu(title);
    await movieDetailPage.verifyPayPage(newPage);
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickPremiumTVseries({title, locator}): Promise<void> {
    await this.verifyText({locator, title});
    await locator.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async watchPremiumTVseries({title}): Promise<void> {
    const premiumBtn = this.page.locator(detailOption(title)).first();
    await this.verifyText({locator: premiumBtn, title});
    await premiumBtn.click();
    await this.page.waitForTimeout(Timer.SM);
    await this.clickBack();
  }

  async verifyGJWPreAndBuyTvOnBanner({titles}: {titles: string[]}): Promise<void> {
    for (const title of titles) {
      await expect(this.page.locator(detailOption(title))).toBeVisible();
    }
  }

  async verifyDontSeeGJWPreAndBuyTvOnBanner({
    titles,
    buttonWatch,
  }: {
    titles: string[];
    buttonWatch;
  }): Promise<void> {
    for (const title of titles) {
      await expect(this.page.locator(detailOption(title))).not.toBeVisible();
    }
    await expect(this.page.locator(detailOption(buttonWatch)).first()).toBeVisible();
  }

  async verifyGJWPreAndBuyTvEpisode(params: {
    buttons: string[];
    visibilityType?: VisibilityType;
  }): Promise<void> {
    const {buttons, visibilityType = VisibilityType.visible} = params;
    for (let i = 1; i <= 9; i++) {
      const episodeTitle = `S1E${i} 兵仙韓信0${i}`;
      for (const button of buttons) {
        const buttonLocator = this.page.locator(fullEpisodeButton(episodeTitle, button));

        if (visibilityType === VisibilityType.visible) {
          await expect(buttonLocator).toBeVisible();
        } else if (visibilityType === VisibilityType.notVisible) {
          await expect(buttonLocator).not.toBeVisible();
        }
      }
    }
  }

  async verifyDontSeeGJWPreAndBuyMovieOnBanner({
    titles,
    option,
  }: {
    titles: string[];
    option;
  }): Promise<void> {
    await this.movieTVTitle.click();
    for (const title of titles) {
      await expect(this.page.locator(detailOption(title))).not.toBeVisible();
    }
    await expect(this.page.locator(detailOption(option)).first()).toBeVisible();
  }

  async clickWatchMovieFullScreen({option}): Promise<void> {
    const watchDetailBtn = this.page.locator(detailOption(option));
    await watchDetailBtn.first().click();
    // await this.clickFullScreen.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyGJWPreAndBuyOrRentMovieOnBanner({
    titleGJW,
    titleBuy,
    titleRent,
  }: {
    titleGJW;
    titleBuy?: string | string[];
    titleRent?: string | string[];
  }): Promise<void> {
    const getVisibleLocator = async (titles?: string | string[]) => {
      if (!titles) return null;
      const values = Array.isArray(titles) ? titles : [titles];

      for (const title of values) {
        const locator = this.page.locator(detailOption(title));
        if (await locator.isVisible().catch(() => false)) return locator;
      }

      return null;
    };
    const goToMovieBtnLocator = this.page.locator(actionBtn(movieButtons.GoToMovie)).first();
    const isGoToMovieVisible = await goToMovieBtnLocator.isVisible().catch(() => false);

    if (isGoToMovieVisible) {
      await expect(goToMovieBtnLocator).toBeVisible();
      await this.rightSwiperBtn.click();
      await this.movieTVTitle.click();
    } else {
      await expect(goToMovieBtnLocator).not.toBeVisible();
      await this.movieTVTitle.click();
    }
    await this.page.waitForTimeout(Timer.SM);
    const movieBtnGJWPlus = await getVisibleLocator(titleGJW);
    const buyBtnMovie = await getVisibleLocator(titleBuy);
    const rentBtnMovie = await getVisibleLocator(titleRent);

    if (movieBtnGJWPlus) {
      await expect(movieBtnGJWPlus).toBeVisible();

      if (buyBtnMovie && rentBtnMovie) {
        await expect(buyBtnMovie).toBeVisible();
        await expect(rentBtnMovie).toBeVisible();
      } else if (buyBtnMovie) {
        await expect(buyBtnMovie).toBeVisible();
      } else if (rentBtnMovie) {
        await expect(rentBtnMovie).toBeVisible();
      }
    } else if (rentBtnMovie) {
      await expect(rentBtnMovie).toBeVisible();
    } else {
      throw new Error("Not Button Show");
    }
  }

  async clickWatchMovieFree({option, title}): Promise<void> {
    await this.clickOptionMenu({option});
    await this.verifyDetailPage({title});
    await this.playMovieTV.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  // async clickWatchSelectMovie({option, title, index}): Promise<void> {
  //   await this.clickOptionMenu({option});
  //   await this.page.locator(movieOption(index)).click();
  //   await this.verifyDetailPage({title});
  //   await this.playMovieTV.click();
  //   await this.page.waitForTimeout(Timer.SS);
  // }

  async verifyWithAds(): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    let ads = 0;
    let maxAds = 5;
    while (ads < maxAds) {
      try {
        await this.viewAdsMovie.waitFor({state: "visible", timeout: Timer.SM});
        await this.skipAds.click();
        await this.page.waitForTimeout(Timer.XS);
        ads++;
      } catch {
        await expect(this.viewAdsMovie).not.toBeVisible();
        break;
      }
    }
  }

  async verifyWithoutAds(): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.viewAdsMovie).not.toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }
  async getMovieDurationInSeconds({locator}: {locator: Locator}): Promise<number> {
    const timeText = await locator.textContent();
    if (!timeText) return 0;

    const parts = timeText.trim().split(":").map(Number);

    let seconds = 0;
    if (parts.length === 3) {
      const [h, m, s] = parts;
      seconds = h * 3600 + m * 60 + s;
    } else if (parts.length === 2) {
      const [m, s] = parts;
      seconds = m * 60 + s;
    }

    return seconds;
  }

  async movieTVTimeAdjustment({minutes}: {minutes: string}): Promise<void> {
    const totalSeconds = await this.getMovieDurationInSeconds({locator: this.totalMovieTvTime});
    const [min, sec] = minutes.split(":").map(Number);
    const targetSeconds = min * 60 + sec;

    const ratio = targetSeconds / totalSeconds;

    const slider = this.progressBar;
    const box = await slider.boundingBox();
    await this.page.waitForTimeout(Timer.SS);

    if (box) {
      const startX = box.x + 5;
      const startY = box.y + box.height / 2;

      const endX = box.x + box.width * ratio;

      await this.page.mouse.move(startX, startY);
      await this.page.mouse.down();
      await this.page.mouse.move(endX, startY);
      await this.page.mouse.up();
    }
  }

  async seekToTime({minutes, steps = 15}: {minutes: string; steps?: number}): Promise<void> {
    await this.movieDetailBan.click();
    await expect(this.progressBar).toBeVisible();
    const totalSeconds = await this.getMovieDurationInSeconds({locator: this.totalMovieTvTime});
    const [min, sec] = minutes.split(":").map(Number);
    const targetSeconds = min * 60 + sec;

    const safeRatio = Math.min(Math.max(targetSeconds / totalSeconds, 0), 1);
    const box = await this.progressBar.boundingBox();

    if (!box) throw new Error("Progress bar not found!");
    const currentSeconds = await this.getMovieDurationInSeconds({locator: this.currentMovieTvTime});
    const currentRatio = currentSeconds / totalSeconds;

    const startX = box.x + box.width * currentRatio;
    const endX = box.x + box.width * safeRatio;
    const y = box.y + box.height / 2;

    await this.page.mouse.move(startX, y);
    await this.page.mouse.down();
    await this.page.mouse.move(endX, y, {steps: 15});
    await this.page.mouse.up();

    await this.movieDetailBan.click();
  }

  async verifyAdsRunToFifteenMinutes({minutes}: {minutes: string}): Promise<void> {
    await this.verifyAdsMovieTV();
    await this.movieTVTimeAdjustment({minutes});
    await this.verifyWithAds();
    await this.verifyRewindAds();
  }

  async verifyRewindAds(): Promise<void> {
    await this.movieDetailBan.hover();
    await this.pauseMovieDetail.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.rewindForward.click();
    await this.playMovieDetail.click();
    await this.verifyWithoutAds();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyMovieRunFastShowAds(): Promise<void> {
    await this.verifyAdsMovieTV();
    await this.progressBarMovie();
    await this.verifyWithAds();
  }

  async verifyDisplayAdsStartToPerMinute({
    minuteFirst,
    minuteSecond,
  }: {
    minuteFirst: string;
    minuteSecond: string;
  }): Promise<void> {
    await this.verifyAdsMovieTV();
    await this.movieTVTimeAdjustment({minutes: minuteFirst});
    await this.page.waitForTimeout(Timer.SS);
    await this.seekToTime({minutes: minuteSecond});
    await this.verifyWithAds();
  }

  async verifyDisplayAdsPerMinute({
    minuteFirst,
    minuteSecond,
  }: {
    minuteFirst: string;
    minuteSecond: string;
  }): Promise<void> {
    await this.verifyAdsMovieTV();
    await this.seekToTime({minutes: minuteFirst});
    await this.verifyWithoutAds();
    await this.page.waitForTimeout(Timer.SS);
    await this.seekToTime({minutes: minuteSecond});
    await this.verifyWithAds();
  }

  async VerifyAdsResetOnRefreshMovie({option, minutes}: {option; minutes: string}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.page.reload();
    await this.clickWatchDetailMovieTV({option});
    await this.verifyAdsMovieTV();
    await this.page.waitForTimeout(Timer.SS);
    await this.seekToTime({minutes});
    await this.verifyWithAds();
  }

  async VerifyAdsResetOnLeaveMovie({option, minutes}: {option; minutes: string}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.clickBack();
    await this.clickWatchDetailMovieTV({option});
    await this.page.waitForTimeout(Timer.SS);
    await this.seekToTime({minutes});
    await this.verifyWithAds();
  }

  async clickTimeEndMovie({minutes}: {minutes: string}): Promise<void> {
    await this.seekToTime({minutes});
    await this.verifyWithAds();
    const totalSeconds = await this.getMovieDurationInSeconds({locator: this.totalMovieTvTime});
    const lastMinute = `${Math.floor(totalSeconds / 60)}:${totalSeconds % 60}`;
    await this.seekToTime({minutes: lastMinute});
    await this.page.waitForTimeout(Timer.XS);
    await this.clickReplayBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyAdsMovieTV();
    await this.seekToTime({minutes});
    await this.verifyWithoutAds();
  }

  async verifyEpisodesAndDetail({titles}: {titles: string[]}): Promise<void> {
    await this.scrollDown();
    for (const title of titles) {
      await expect(this.page.locator(labelOtp(title))).toBeVisible();
    }
  }

  async verifySeasonButton(): Promise<void> {
    await this.clickGenresMovie();
    await this.page.locator(genresMenuOption("TV Series")).click();
    await this.page.waitForTimeout(Timer.SS);

    const movieLocator = this.page.locator(`${movieOption("1")}//a`);
    const baseHref = await movieLocator.getAttribute("href");
    await this.page.locator(movieOption("1")).click();
    await this.page.waitForTimeout(Timer.SS);

    const isVisible = await this.seasonMovieTv.isVisible().catch(() => false);
    if (isVisible) {
      await expect(this.seasonMovieTv).toBeVisible();
      await this.seasonMovieTv.click();
      const validSeason = await this.selectionSeason.all();
      const randomSeasonIndex = Math.floor(Math.random() * validSeason.length);
      const randomSeason = validSeason[randomSeasonIndex];
      const seasonText = await randomSeason.textContent();
      const seasonNumber = seasonText?.match(/\d+/)?.[0];
      await this.page.waitForTimeout(Timer.SS);
      await randomSeason.click();
      const currentUrl = this.page.url();
      await expect(currentUrl).toContain(`${baseHref}/s${seasonNumber}`);

      await this.verifyMovieTVDetailPage({locatorGenre: this.movieTvGenresDetail});
      await this.verifyEpisodesListAndInfoDetail();
    } else {
      await expect(this.seasonMovieTv).toBeHidden();
    }
  }

  async verifyEpisodesListAndInfoDetail(): Promise<void> {
    await this.page.locator(labelOtp("Episodes")).click();
    await this.scrollToBottomToLoadMore();
    await this.page.locator(labelOtp("Details")).click();
    await expect(this.ratingInfo).toBeVisible();
    await expect(this.castInfo).toBeVisible();
    await expect(this.genresInfo).toBeVisible();
  }

  async verifyInfoEachEpisode(): Promise<void> {
    const episodes = this.page.locator(episodeOpt);
    const count = await episodes.count();

    for (let i = 0; i < count; i++) {
      const container = episodes.nth(i);
      await expect(container).toBeVisible();
      await expect(container.locator(episodeCoverImg)).toBeVisible();
      await expect(container.locator(episodePlayBtn)).toBeVisible();
      await expect(container.locator(episodeDuration)).toBeVisible();
      await expect(container.locator(episodeTitleDetail)).toBeVisible();
      const descriptionLocator = container.locator(episodeDescription);
      if (await descriptionLocator.isVisible()) {
        await expect(descriptionLocator).toBeVisible();
      }
    }
  }

  async verifyEpisodesList(): Promise<void> {
    const locator = this.page.locator(labelOtp("Episodes"));
    await locator.scrollIntoViewIfNeeded();
    await expect(locator).toBeVisible();
    await this.scrollToBottomToLoadMore();
  }

  async clickBuySeasonOrEpisodes({button}): Promise<void> {
    const buySeasonOrEpisodes = this.page.locator(detailOption(button));
    await expect(buySeasonOrEpisodes).toBeVisible();
    await buySeasonOrEpisodes.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickEpisodes({button}): Promise<void> {
    const buySeasonOrEpisodes = this.page.locator(detailOption(button));
    await expect(buySeasonOrEpisodes).toBeVisible();
    await buySeasonOrEpisodes.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyBuySeasonOrEpisodes({
    title,
    option,
    payButton,
  }: {
    title: String;
    option: String;
    payButton: String;
  }): Promise<void> {
    await expect(this.page.locator(coverTVseries(title))).toBeVisible();
    const titleMovieTv = this.page.locator(labelOtp(title)).first();
    await expect(titleMovieTv).toBeVisible();
    await expect(this.page.locator(labelOtp(option))).toBeVisible();
    await this.clickBtnGoToStripe({button: payButton});
  }

  async verifyWatchAgainWhenMovieTimeout({button}): Promise<void> {
    await this.verifyAdsMovieTV();
    await this.page.waitForTimeout(Timer.SS);
    const totalSeconds = await this.getMovieDurationInSeconds({locator: this.totalMovieTvTime});
    const lastMinute = `${Math.floor(totalSeconds / 60)}:${totalSeconds % 60}`;
    await this.seekToTime({minutes: lastMinute});
    await this.clickBack();
    await expect(this.page.locator(buttonOpt(button))).toBeVisible();
  }

  async verifyContinueWhenMovieTimeout({button}): Promise<void> {
    await this.clickBack();
    await expect(this.page.locator(buttonOpt(button))).toBeVisible();
    await expect(this.progressBarBanner).toBeVisible();
  }

  async verifySeeMovie(): Promise<void> {
    const locatorMsg = this.page.locator(actionBtn(movieName.Mina));
    if (await locatorMsg.isVisible()) {
      await expect(locatorMsg).toBeVisible();
      await this.rightSwiperBtn.click();
    } else {
      await expect(locatorMsg).not.toBeVisible();
    }
    await this.page.waitForTimeout(Timer.SS);
  }
}
