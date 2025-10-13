import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {BasePage} from "./BasePage";
import {MoviePage} from "./MovieGJWPlus";
import {urlVideo} from "../data/video";
import {url} from "../data/url";
import {urlNewPage} from "../data/Studio";
import {Timer} from "@lib/HelperAction";

let webActions: WebActions;
const videoTitle = "//h1//span";
const shortTitle = "(//div[contains(@class, 'shortSlide_title__DG3F_')])[1]";
const articleTitle = "//h1//span//span";
const addComment = "//textarea[@placeholder='Add a comment…']";
const buttonComment = "//button[@title='Comment']";
const playListTitle = "//div[contains(@class,'playlist_playlist')]//h1";
const fromChannel = "//button[@id='channel']";
const videoItem = ".vt-item";
// const videoPlayList = ".relatedContentWrapper";
const videoPlayList = "//div[contains(@class, 'gjwContent group PlaylistWidget_item')]";
const premiereVideo = "//button[@data-media-tooltip='live']";
const premiumContent = "(//h3[@class='PremiumHeaderUI_premiumTitle__xyEEk'])[1]";
const listNotiButton = (NotiButton) => {
  return `//button[@title='${NotiButton}']`;
};
const menuShareOption = (option) => {
  return `//button[@aria-label="${option}"]`;
};
const listPlayListButton = (playlistItem) => {
  return `//div[contains(@class, 'Playlist')]//div[contains(@data-testid, 'playlist-${playlistItem}')] | //div[contains(@class, 'Playlist')]//button[contains(@data-testid, 'playlist-${playlistItem}')] `;
};
const menuThreeDot = (option) => {
  return `//div[contains(@class, 'menuContent')]//span[@data-testid='menu-${option}']`;
};
export class VideoDetailPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly videoThumbnail: Locator;
  readonly followBtn: Locator;
  readonly reportBtn: Locator;
  readonly saveBtn: Locator;
  readonly closeBtn: Locator;
  readonly logoImg: Locator;
  readonly signInForm: Locator;
  readonly closeSignInFormBtn: Locator;
  readonly shareBtn: Locator;
  readonly shareDialog: Locator;
  readonly shareFBbtn: Locator;
  readonly shareTwitterBtn: Locator;
  readonly shareLineBtn: Locator;
  readonly shareEmailBtn: Locator;
  readonly ModerateNotificationIcon: Locator;
  readonly popupNotification: Locator;
  readonly textFollowBtn: Locator;
  readonly channelName: Locator;
  readonly unFollow: Locator;
  readonly videoButtonsMenu: Locator;
  readonly notiButtonModerate: Locator;
  readonly buttonBuyOrRent: Locator;
  readonly buttonRent: Locator;
  readonly titleMovieDetail: Locator;
  readonly RentDialog: Locator;
  readonly titleDiaLogRent: Locator;
  readonly priceRent: Locator;
  readonly priceDialog: Locator;
  readonly buttonSubscribe: Locator;
  readonly payNowBtn: Locator;
  readonly dialogSubscribeChannel: Locator;
  readonly titleDialogSubscribe: Locator;
  readonly dialogShare: Locator;
  readonly copyLinkBtn: Locator;
  readonly buttonShareX: Locator;
  readonly linkShare: Locator;
  readonly buttonCopied: Locator;
  readonly sortPlayList: Locator;
  readonly playlistRoot: Locator;
  readonly playListItem: Locator;
  readonly sharePlayList: Locator;
  readonly playVideoBtn: Locator;
  readonly likeBtn: Locator;
  readonly numberLike: Locator;
  readonly profileMenu: Locator;
  readonly nameProfile: Locator;
  readonly editMenuThreeDot: Locator;
  readonly menuEdit: Locator;
  readonly editComment: Locator;
  readonly saveComment: Locator;
  readonly deleteComment: Locator;
  readonly titleComment: Locator;
  readonly replyComment: Locator;
  readonly textareReplyComment: Locator;
  readonly replyBtn: Locator;
  readonly pinComment: Locator;
  readonly pinnedComment: Locator;
  readonly cancelBtnDialog: Locator;
  readonly likeComment: Locator;
  readonly unPinComment: Locator;
  readonly hideComment: Locator;
  readonly dialogSaveInput: Locator;
  readonly dialogReport: Locator;
  readonly cancelBtn: Locator;
  readonly videoGjwplus: Locator;
  readonly clickXHiddenUser: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.videoThumbnail = page.locator(`div#vidThumbPreview`);
    this.deleteComment = page.locator(
      `//span[@data-testid="menu-delete"] | //button[@title="Delete"]`,
    );
    this.followBtn = page.locator(`button[data-testid="channel-follow-btn"]`);
    this.ModerateNotificationIcon = page.locator(
      `//button[contains(@data-testid, "channel-follow")]//span[contains(@class, "startIcon ")]`,
    );
    this.hideComment = page.locator(
      `//div[contains(@class,'comment')]//span[@data-testid="menu-hide-user-from-channel"]`,
    );
    this.replyBtn = page.locator(
      `//div[contains(@class, "comment")]//button[@title="Reply" and contains(@class, "comment_comment_button")]`,
    );
    this.nameProfile = page.locator(
      `//div[contains(@class, 'dropdownMenu')]//span[contains(@class, 'break-words') and not(@data-testid)]`,
    );
    this.payNowBtn = page.locator(`//button[@title='Pay Now']`);
    this.textFollowBtn = page.locator(
      `//button[contains(@data-testid, "channel-follow")]//span[contains(@class, "text")]`,
    );
    this.popupNotification = page.locator(`//div[contains(@class, 'toastNotification')]//p`);
    this.channelName = page.locator(
      `//div[contains(@class, 'videoDetail')]//h2[contains(@class, 'videoDetail')]`,
    );
    this.unFollow = page.locator(`//button[contains(@title, 'Unfollow')]`);
    this.videoButtonsMenu = page.locator(`//div[contains(@class, 'VideoButtonsMenu_notiButtons')]`);
    this.notiButtonModerate = page.locator(
      `//div[contains(@class, 'VideoButtonsMenu_notiButtons')]//button[@title='Moderate']`,
    );
    this.buttonBuyOrRent = page.locator(
      `//div[contains(@class,'swiper-slide-active')]//a[contains(@class,'MovieButton_movieButton')]`,
    );
    this.playlistRoot = page.locator(
      `//div[contains(@data-testid, "playlist-root")]//div[contains(@class, 'PlaylistWidget_content')]`,
    );
    this.buttonRent = page.locator(`//div[contains(@class, 'MovieDetailPage_buyOrRent')]`);
    this.reportBtn = page.locator(`button#reportBtn`);
    this.closeBtn = page.locator(
      `(//div[@id='signin-wrapper']/div/span)[1] | //div[contains(@class, 'ShareLink') and contains(@class, 'closeMe')] | //div[starts-with(@id, 'dialog_')]//div[starts-with(@class, 'SaveToPopup_header')]//button`,
    );
    this.saveBtn = page.locator(`button#saveBtn`);
    this.saveComment = page.locator(`//div[contains(@class,'comment')]//button[@title="Save"]`);
    (this.titleComment = page.locator(
      `//div[contains(@class, "comment_cmtBody")]//div[contains(@class, "comment_cmtTxt")]`,
    )),
      (this.cancelBtn = page.locator(`//button[contains(@title, 'CANCEL')]`));
    this.textareReplyComment = page.locator(
      `//div[contains(@class, "comment")]//textarea[@placeholder="Add a reply…"]`,
    );
    this.logoImg = page.locator(
      `//div[@id='signin-wrapper']//img[contains(@data-testid, 'home-logo')]`,
    );
    this.titleMovieDetail = page.locator(
      `//div[contains(@class,'MovieDetailPage_movieInfo')]//h1[contains(@class, 'MovieDetailPage_mainTitle')]`,
    );
    this.titleDiaLogRent = page.locator(
      `//div[contains(@class,'buyOrRentDialog_contentTitle')]//div[contains(@class,'buyOrRentDialog_title')]`,
    );
    this.priceRent = page.locator(
      `//button[contains(., 'Rent')]//span[contains(@class, 'MovieButton_desc')]`,
    );
    this.priceDialog = page.locator(
      `//div[contains(@class, 'buyOrRentDialog_pricingAmount')] | //span[contains(@class,'SubscribeChannelDialog_planPrice')]`,
    );

    this.menuEdit = page.locator(`//span[@data-testid="menu-edit"]`);
    this.linkShare = page.locator(
      `//div[contains(@class, 'ShareLink')]//input[contains(@class, 'ShareLink')][@readonly]`,
    );
    this.buttonShareX = page.locator(
      `//div[contains(@id, 'socialShare')]//div[contains(@class, 'cursor-pointer')]`,
    );
    this.editMenuThreeDot = page.locator(`//div[contains(@class, "comment_cmtMenu")]//button`);
    this.RentDialog = page.locator(`//div[contains(@class,'buyOrRentDialog_dialog')]`);
    this.signInForm = page.locator(`form.newSignInForm`);
    this.closeSignInFormBtn = page.locator(`//span[@class='inline-block']`);
    this.shareBtn = page.locator(`button#shareBtn`);
    this.shareDialog = page.locator(`//h3[contains(@class, 'shareDialog_title')]`);
    this.shareFBbtn = page.locator(`//button[@aria-label='facebook']`);
    this.shareTwitterBtn = page.locator(`//div[@class='cursor-pointer']//*[name()='svg']`);
    this.shareLineBtn = page.locator(`//button[@aria-label='line']//*[name()='svg']`);
    this.shareEmailBtn = page.locator(`//button[@aria-label='email']//*[name()='svg']`);
    this.buttonSubscribe = page.locator(`(//button[@id='subscribe_btn'])[2]`);
    this.dialogSubscribeChannel = page.locator(
      `//div[contains(@class,'SubscribeChannelDialog_dialog')]`,
    );
    this.titleDialogSubscribe = page.locator(
      `//div[contains(@class,'SubscribeChannelDialog_title')]`,
    );
    this.dialogShare = page.locator(
      `//div[contains(@id, 'shareDialog')]//div[@class='dialog_paper']//div[contains(@class, 'shareDialog')]`,
    );
    this.copyLinkBtn = page.locator(
      `//div[contains(@class, 'copyLinkWrap')]//button[contains(@title,"Copy link")]`,
    );
    this.profileMenu = page.locator(`div.userInfo div[data-testid="profile-avatar"]`);

    this.buttonCopied = page.locator(
      `//div[contains(@class, 'ShareLink')]//button[contains(@title, 'COPIED')][@disabled]`,
    );
    this.sortPlayList = page.locator(
      `//div[contains(@class, 'PlaylistWidget_configBtns')]//div[contains(@class, 'PlaylistWidget_btn')][3]`,
    );
    this.playListItem = page.locator(
      `//div[contains(@id, 'PlayListItem')]//div[contains(@class, 'videoName')]`,
    );
    this.sharePlayList = page.locator(`//button[contains(@class, 'SharePlaylistBtn_shareBtn')]`);
    this.playVideoBtn = page.locator(`//button[@data-testid="player-play"]`);
    this.likeBtn = page.locator(`button#likeBtn`);
    this.editMenuThreeDot = page.locator(`//div[contains(@class, "comment_cmtMenu")]//button`);
    this.deleteComment = page.locator(
      `//span[@data-testid="menu-delete"] | //button[@title="Delete"]`,
    );
    this.hideComment = page.locator(
      `//div[contains(@class,'comment')]//span[@data-testid="menu-hide-user-from-channel"]`,
    );
    this.replyBtn = page.locator(
      `//div[contains(@class, "comment")]//button[@title="Reply" and contains(@class, "comment_comment_button")]`,
    );
    this.nameProfile = page.locator(
      `//div[contains(@class, 'dropdownMenu')]//span[contains(@class, 'break-words') and not(@data-testid)]`,
    );
    this.numberLike = page.locator(`button#likeBtn span.btnTxt`);
    this.saveComment = page.locator(`//div[contains(@class,'comment')]//button[@title="Save"]`);
    this.titleComment = page.locator(
      `//div[contains(@class, "comment_cmtBody")]//div[contains(@class, "comment_cmtTxt")]`,
    );
    this.textareReplyComment = page.locator(
      `//div[contains(@class, "comment")]//textarea[@placeholder="Add a reply…"]`,
    );
    this.editComment = page.locator(
      `//textarea[contains(@class, "comment_editor_input__") and not(@placeholder="Add a comment…")]`,
    );
    this.menuEdit = page.locator(`//span[@data-testid="menu-edit"]`);
    this.profileMenu = page.locator(`div.userInfo div[data-testid="profile-avatar"]`);
    this.replyComment = page.locator(
      `//div[contains(@class, "comment_cmtBody")]//button[contains(@title, "Reply")]`,
    );
    this.pinComment = page.locator(
      `//div[contains(@class,'comment')]//span[@data-testid="menu-pin"] | //button[contains(@title,'Pin')]`,
    );
    this.unPinComment = page.locator(
      `//div[contains(@class,'comment')]//span[@data-testid="menu-unpin"]`,
    );
    this.pinnedComment = page.locator(
      `//div[contains(@class,'comment_cmtBody')]//span[contains(@class,'font-medium')]`,
    );
    this.cancelBtnDialog = page.locator(
      "//div[contains(@class,'dialog_footer')]//button[@title='Cancel']",
    );
    this.likeComment = page.locator(
      `//div[contains(@class, "text-content")]/following-sibling::div//button[contains(@class, "btn-icon") and @title]//span`,
    );
    this.dialogSaveInput = page.locator(
      `(//div[starts-with(@id, 'dialog_')]//div[starts-with(@class, 'dialog_saveto_popup')]//input)[1]`,
    );
    this.dialogReport = page.locator(`//div[contains(@class, 'report_dialog')]`);
    this.videoGjwplus = page.locator(
      `//section[contains(@class, 'movieZone')]//div[starts-with(@id, 'slider') and contains(@class, 'swiperHome_swiperHome')]//div[@data-vid]`,
    );
    this.clickXHiddenUser = page.locator(
      `(//*[name()='svg'][contains(@class,'MuiSvgIcon-root MuiSvgIcon-fontSize')])[1]`,
    );
  }

  async navigateToVideoPage(): Promise<void> {
    await this.openRandomContent({contentPath: undefined, elementSe: this.videoThumbnail});
  }

  async clickOnFollowBtn(): Promise<void> {
    await this.followBtn.click();
  }

  async clickOnReportBtn(): Promise<void> {
    await this.reportBtn.click();
  }

  async clickOnCloseBtn(): Promise<void> {
    await this.closeBtn.click();
  }
  async clickOnSaveBtn(): Promise<void> {
    await this.saveBtn.click();
  }

  async verifyShowSignInPopup(): Promise<void> {
    await this.clickOnFollowBtn();
    await this.verifySigninPopupDisplay();
    await this.clickOnReportBtn();
    await this.verifySigninPopupDisplay();
    await this.clickOnSaveBtn();
    await this.verifySigninPopupDisplay();
  }

  async verifySigninPopupDisplay(): Promise<void> {
    await expect(this.signInForm.first()).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
    await this.closeSignInFormBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickOnShareBtn({share}): Promise<void> {
    await expect(share).toBeVisible();
    await share.scrollIntoViewIfNeeded();
    await share.click();
    await expect(this.dialogShare).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }

  async goToLinkVideo({url}): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForTimeout(Timer.SM);
  }

  async verifyShareScreen(): Promise<void> {
    await expect(this.shareFBbtn).toBeVisible();
    await expect(this.shareTwitterBtn).toBeVisible();
    await expect(this.shareLineBtn).toBeVisible();
    await expect(this.shareEmailBtn).toBeVisible();
  }

  async verifyVideoTitle(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.Video);
    await expect(page.locator(videoTitle)).toHaveText(title);
  }
  async verifyPremieresTitle(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.LiveContent);
    await expect(page.locator(videoTitle)).toHaveText(title);
  }
  async verifyPlayList(title: string, page: Page, videoCount: number): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.PlayList);
    await expect(page.locator(playListTitle)).toHaveText(title);
    await expect(page.locator(videoItem)).toHaveCount(videoCount);
  }

  async verifyShortTitle(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.Short);
    await expect(page.locator(shortTitle)).toHaveText(title);
  }
  async verifyArticleTitle(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.Article);
    await this.page.waitForTimeout(Timer.SS);
    await expect(page.locator(articleTitle)).toHaveText(title);
  }
  async addComment(comment: string, page?: Page): Promise<void> {
    const currentPage = page || this.page;
    const commentBox = currentPage.locator(addComment);
    await commentBox.click();
    await commentBox.fill(comment);
    const commentButton = currentPage.locator(buttonComment);
    await this.waitForApiResponse(url.addComment, commentButton, currentPage);
  }
  async addCommentShort(comment: string, page: Page): Promise<void> {
    const commentBox = page.locator(addComment);
    const commentButton = page.locator(buttonComment);
    await commentButton.click();
    await commentBox.click();
    await commentBox.fill(comment);
    await this.waitForApiResponse(url.addComment, commentButton.nth(1), page);
  }
  async allVideoPlayList(page: Page, videoCount: number): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.Video);
    // const fromChannelBtn = page.locator(fromChannel);
    // await fromChannelBtn.click();
    await expect(page.locator(videoPlayList)).toHaveCount(videoCount);
  }
  async verifyOnGoingVideo(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.LiveContent);
    await expect(page.locator(premiereVideo)).toHaveText(title);
  }
  async verifyContentPremium(title: string, page: Page): Promise<void> {
    await expect(page).toHaveURL(urlNewPage.contentPremium);
    await expect(page.locator(premiumContent)).toHaveText(title);
  }
  async loginAccount({loginPage}, accountData) {
    const {email, password} = accountData;
    await loginPage.login({
      username: email,
      password: password,
    });
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyNotificationWhenFollowing(title: string): Promise<void> {
    const titles = await this.followBtn.textContent();
    if (titles === "Following") {
      await this.page.locator(addComment).scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(Timer.SM);
      await this.followBtn.click();
      await this.unFollow.click();
      await this.unFollow.click();
      await this.popupNotification.waitFor({state: "detached"});
      await this.page.waitForTimeout(Timer.SM);
    }
    await this.page.locator(addComment).scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(Timer.SM);
    await this.clickOnFollowBtn();
    await this.popupNotification.isEnabled();
    await expect(this.popupNotification).toBeVisible();
    await expect(this.popupNotification).toHaveText(title);
    await this.page.waitForTimeout(Timer.SM);
    await this.popupNotification.waitFor({state: "detached"});
  }
  async handleNotificationButton({notiButton, notification, title}) {
    await this.clickOnFollowBtn();
    await expect(this.videoButtonsMenu).toBeVisible();
    await expect(this.page.locator(listNotiButton(notiButton))).toBeVisible();
    await this.page.locator(listNotiButton(notiButton)).click();
    if (notiButton === "Unfollow") {
      await this.unFollow.click();
    }
    await expect(this.popupNotification).toBeVisible();
    await expect(this.popupNotification).toHaveText(notification);
    await expect(this.followBtn).toHaveText(title);
    await this.popupNotification.waitFor({state: "detached"});
  }
  async clickOnRentBtn(): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.buttonBuyOrRent.click({force: true});
  }
  async clickOnSubscribeBtn(): Promise<void> {
    await expect(this.buttonSubscribe).toBeVisible();
    await this.buttonSubscribe.click();
  }

  async verifyButtonRen() {
    await this.titleMovieDetail.waitFor({state: "detached"});
    await this.clickOnRentBtn();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.buttonRent).toBeVisible();
  }
  async verifyDialogRent({title, price}) {
    await this.buttonRent.click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.RentDialog).toBeVisible();
    await expect(this.titleDiaLogRent).toBeVisible();
    await expect(this.titleDiaLogRent).toHaveText(title);

    await expect(this.priceDialog).toBeVisible();
    await expect(this.priceDialog).toContainText(price);
    await this.payNowBtn.click();
  }
  async verifySubscribeVisibility({title, price}) {
    await this.page.locator(addComment).scrollIntoViewIfNeeded();
    await this.clickOnSubscribeBtn();
    await expect(this.dialogSubscribeChannel).toBeVisible();
    await expect(this.titleDialogSubscribe).toBeVisible();
    await expect(this.titleDialogSubscribe).toHaveText(title);
    await expect(this.priceDialog).toBeVisible();
    await expect(this.priceDialog).toContainText(price);
  }
  async copyVideo() {
    await expect(this.copyLinkBtn).toBeVisible();
    await expect(this.linkShare).toBeVisible();
    await this.copyLinkBtn.click();
    await expect(this.buttonCopied).toBeVisible();
  }
  async verifyShareItem({shareBtn}) {
    const shareButton = this.page.locator(menuShareOption(shareBtn));
    if (shareBtn === "twitter") {
      const newPage = await this.handleMultipleWindows(this.buttonShareX);
      await this.page.waitForLoadState("networkidle");
      await this.page.waitForTimeout(Timer.XS);
      let expectedTitle = "X";
      let actualTitle = (await newPage.title()).toLowerCase();
      expect(actualTitle).toContain(expectedTitle.toLowerCase());
      await newPage.close();
    } else {
      const newPage = await this.handleMultipleWindows(shareButton);
      let expectedTitle = shareBtn;
      await this.page.waitForLoadState("networkidle");
      await this.page.waitForTimeout(Timer.XS);
      let actualTitle = (await newPage.title()).toLowerCase();
      expect(actualTitle).toContain(expectedTitle.toLowerCase());
      await newPage.close();
    }
  }
  async playVideoPlaylist() {
    await this.playVideoBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async verifyPlaylistLoop({playlistItem}) {
    await expect(this.playlistRoot).toBeVisible();
    await expect(this.page.locator(listPlayListButton(playlistItem))).toBeVisible();
    await this.page.locator(listPlayListButton(playlistItem)).click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.page.locator(listPlayListButton(playlistItem))).toHaveClass(/active/);
  }
  async verifyShufflePlayList({playlistItem}) {
    await expect(this.playlistRoot).toBeVisible();
    await expect(this.page.locator(listPlayListButton(playlistItem))).toBeVisible();
    const originalTitleVideo = await this.playListItem.allTextContents();
    await this.page.locator(listPlayListButton(playlistItem)).click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.page.locator(listPlayListButton(playlistItem))).toHaveClass(/active/);
    await this.page.waitForTimeout(Timer.SS);
    const shuffledTitleVideo = await this.playListItem.allTextContents();
    expect(shuffledTitleVideo).not.toEqual(originalTitleVideo);
    await this.page.locator(listPlayListButton(playlistItem)).click();
    await this.page.waitForTimeout(Timer.SS);
    const TitleVideo = await this.playListItem.allTextContents();
    expect(TitleVideo).toEqual(originalTitleVideo);
  }
  async verifySortPlayList() {
    await expect(this.playlistRoot).toBeVisible();
    const getTestId = () => this.sortPlayList.getAttribute("data-testid");
    expect(await getTestId()).toContain("asc");
    await expect(this.sortPlayList).toBeVisible();
    await this.sortPlayList.click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.sortPlayList).toBeVisible();
    expect(await getTestId()).toContain("desc");
  }
  async verifyPlaylistToggle({playlistItem}) {
    await expect(this.page.locator(listPlayListButton(playlistItem))).toBeVisible();
    await this.page.locator(listPlayListButton(playlistItem)).click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.playlistRoot).toHaveCSS("display", "none", {timeout: Timer.SM});
    await this.page.locator(listPlayListButton(playlistItem)).click();
    await expect(this.playlistRoot).toHaveCSS("display", "flex", {timeout: Timer.SM});
  }
  async likeVideo() {
    await expect(this.likeBtn).toBeVisible();
    await this.likeBtn.scrollIntoViewIfNeeded();
    const initialNumberLike = Number(await this.numberLike.textContent());
    const classList = await this.likeBtn.getAttribute("class");
    if (classList && classList.includes("liked")) {
      await this.likeBtn.click();
      const finalNumberLike = Number(await this.numberLike.textContent());
      expect(finalNumberLike).toBe(initialNumberLike);
    }
    await this.likeBtn.click();
    await this.page.waitForTimeout(Timer.SM);
    await expect(this.likeBtn).toHaveClass(/liked/);
    const newNumberLike = Number(await this.numberLike.textContent());
    expect(newNumberLike).toBe(initialNumberLike + 1);
  }
  async clickOptionThreeDot({option}) {
    const profile = await this.channelName.textContent();
    const commenter = this.page.locator(
      `(//div[contains(@class, "comment_cmtBody")]//h4[contains(text(), "${profile}")])[1]`,
    );
    await commenter.hover();
    await this.page.waitForTimeout(Timer.SS);
    await this.editMenuThreeDot.first().click();
    await this.page.locator(menuThreeDot(option)).click();
  }

  async editCommentVideo({comment, optionEdit}) {
    await this.clickOptionThreeDot({option: optionEdit});
    await this.editComment.click();
    await this.editComment.fill(comment);
    await this.saveComment.click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.titleComment.first()).toBeVisible();
    await expect(this.titleComment.first()).toHaveText(comment);
  }
  async removeCommentVideo({comment, deleteOption}) {
    await this.clickOptionThreeDot({option: deleteOption});
    await this.deleteComment.click();
    await this.page.waitForTimeout(Timer.SS);
    const commentCount = await this.titleComment.filter({hasText: comment}).count();
    expect(commentCount).toBe(0);
  }
  async likeCommentVideo() {
    const count = await this.likeComment.count();
    const randomIndex = Math.floor(Math.random() * count);
    await this.likeComment.nth(randomIndex).click();
  }

  async pinCommentVideo({comment, pinOption, unpinOption}) {
    const profile = await this.channelName.textContent();
    if (await this.pinnedComment.isVisible()) {
      await this.clickOptionThreeDot({option: unpinOption});
    }
    await this.clickOptionThreeDot({option: pinOption});
    await expect(this.cancelBtnDialog).toBeVisible();
    await this.pinComment.click();
    await expect(this.pinnedComment).toBeVisible();
    await expect(this.pinnedComment).toHaveText("Pinned by " + profile);
    await expect(this.pinnedComment).toHaveClass(/text-\[#DE7726\]/);
    await expect(this.titleComment.first()).toBeVisible();
    await expect(this.titleComment.first()).toHaveText(comment);
  }

  async hideCommentVideo({notification}) {
    const profile = await this.channelName.textContent();
    const MenuThreeDot = this.page.locator(
      `(//div[contains(@class, "comment_cmtBody")]//div[not(contains(normalize-space(.), '${profile}'))])[1]`,
    );
    await MenuThreeDot.scrollIntoViewIfNeeded();
    await MenuThreeDot.hover();
    await this.editMenuThreeDot.first().click();
    await expect(this.hideComment).toBeVisible();
    await this.hideComment.click();
    await expect(this.popupNotification).toBeVisible();
    await expect(this.popupNotification).toHaveText(notification);
  }

  async saveVideo({notification}) {
    await this.saveBtn.waitFor({state: "visible"});
    const classString = await this.saveBtn.getAttribute("class");
    if (classString?.includes("saved")) {
      await this.clickOnSaveBtn();
      await expect(this.dialogSaveInput).toBeVisible();
      await this.dialogSaveInput.click();
      await this.popupNotification.waitFor({state: "detached"});
      await this.clickOnCloseBtn();
    }
    await this.clickOnSaveBtn();
    await expect(this.dialogSaveInput).toBeVisible();
    await this.dialogSaveInput.click();
    await expect(this.popupNotification).toBeVisible();
    await expect(this.popupNotification).toHaveText(notification);
    await this.popupNotification.waitFor({state: "detached"});
    await this.clickOnCloseBtn();
    await expect(this.saveBtn).toHaveClass(/saved/);
  }
  async unSaveVideo({notification}) {
    await this.clickOnSaveBtn();
    await expect(this.dialogSaveInput).toBeVisible();
    await this.dialogSaveInput.click();
    await expect(this.popupNotification).toHaveText(notification);
    await this.popupNotification.waitFor({state: "detached"});
    await this.clickOnCloseBtn();
  }
  async reportVideo() {
    await this.reportBtn.click();
    await expect(this.dialogReport).toBeVisible();
    await this.cancelBtn.click();
  }
  async verifyUrlFormat() {
    const count = await this.videoGjwplus.count();
    const randomIndex = Math.floor(Math.random() * count);
    const randomVideoGjwplus = this.videoGjwplus.nth(randomIndex);
    const videoId = await randomVideoGjwplus.getAttribute("data-vid");
    await randomVideoGjwplus.click({force: true});
    const slug = await this.titleMovieDetail.textContent();
    const expectedSlugPart = slug
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(" ")[0];

    const currentUrl = this.page.url();
    await expect(currentUrl).toMatch(
      new RegExp(`/gjwplus/detail/.*${expectedSlugPart}.*?/${videoId}$`),
    );
  }
}
