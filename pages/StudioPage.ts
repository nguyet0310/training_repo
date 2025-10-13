import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {testConfig} from "../testConfig";
import {BasePage} from "./BasePage";
import {VideoDetailPage} from "./VideoDetailPage";
import {url} from "../data/url";
import {pageTitle, messages, urlNewPage, labelMessages} from "../data/Studio";
import {
  ContentType,
  Timer,
  ContentTitle,
  ContentDetails,
  Button,
  LeftMenu,
} from "@lib/HelperAction";
import {joinFile} from "../utils/functional/utils";
import * as path from "path";
const {faker} = require("@faker-js/faker");
let webActions: WebActions;
const CONTENT_SELECTION = (content) => {
  return `//ul[contains(@class, 'MuiMenu-list')]//li[.='${content}']`;
};
const VIDEO_UPLOAD_INPUT_SELECTOR = `input[type='file']`;
const THUMB_UPLOAD_INPUT_SELECTOR = `label.items-center input[type='file']`;
const TITLE_VIDEO_PLAYLIST = ".playlist_video_title";
const TITLE_VIDEO = "div.playlist_video_title";
const THUMBNAIL_UPDATE =
  "//div[contains(@class, 'upload-thumbnail-dropzone')]//input[@type='file']";
const selectionList = (category) => {
  return `//label[text()='${category}']/following-sibling::div`;
};
const menuSelectionOption = (option) => {
  return `//li[.='${option}']`;
};
const leftMenuContent = (menu) => {
  return `//div[contains(text(),'${menu}')]`;
};

const menuShareOption = (option) => {
  return `//button[@aria-label="Share to${option}"]`;
};
const sidebarOption = (option) => {
  return `#menu_item_${option}`;
};
const detailOption = (option) => {
  return `//label[.='${option}']`;
};
const buttonHeader = (option) => {
  return `//button[normalize-space()='${option}']`;
};
const menuItemOption = (option) => {
  return `//input[@value='${option}']`;
};
const menuVisibilityOption = (option) => {
  return `//span[.='${option}']`;
};
const selectSchedule = (option) => {
  return `//button[@aria-label[contains(., '${option}')]]`;
};
const menuOptionContent = (option) => {
  return `//button[.='${option}']`;
};
const menuOptionTabShort = (menu) => {
  return `//th[normalize-space()='${menu}']`;
};
const menuOptionChange = (menu) => {
  return `//li[normalize-space()='${menu}']`;
};
const languageSelection = (title) => {
  return `//h1[contains(text(),'${title}')]`;
};
const menuLabelVideo = (menu) => {
  return `//span[text()='${menu}']`;
};
const optionMenu = (title) => {
  return `//input[@name='${title}']`;
};
const settingMenuTab = (titleTab) => {
  return `//button[contains(text(),'${titleTab}')]`;
};
const inputLiveChat = `//textarea[@placeholder='Say something...']`;
const sendMessagesBtn = `//button[@class='send_btn']`;

export class StudioPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly CREATE_BUTTON: Locator;
  readonly SELECT_FILE_BUTTON: Locator;
  readonly TITLE_INPUT: Locator;
  readonly CONTENT_TYPE_SELECT: Locator;
  readonly VIDEO_UPLOAD_BTN: Locator;
  readonly descriptionInpput: Locator;
  readonly nextButton: Locator;
  readonly doneButton: Locator;
  readonly shortUploadBtn: Locator;
  readonly streamUploadBtn: Locator;
  readonly publishBtn: Locator;
  readonly articleEditor: Locator;
  readonly articlePublishBtn: Locator;
  readonly articleTitle: Locator;
  readonly articleDescription: Locator;
  readonly draftArticleBtn: Locator;
  readonly langSelection: Locator;
  readonly selectAllOption: Locator;
  readonly deleteBtn: Locator;
  readonly deleteConfirmCheckbox: Locator;
  readonly deleteConfirmBtn: Locator;
  readonly noVideoLabel: Locator;
  readonly editBtn: Locator;
  readonly saveBtn: Locator;
  readonly backBtn: Locator;
  readonly notification: Locator;
  readonly backBtnHeader: Locator;
  readonly moreOptions: Locator;
  readonly titleDialog: Locator;
  readonly copyLink: Locator;
  readonly closeBtn: Locator;
  readonly watchLocator: Locator;
  readonly previewLocator: Locator;
  readonly publishArticleBtn: Locator;
  readonly nextPage: Locator;
  readonly itemPage: Locator;
  readonly updateArticleBtn: Locator;
  readonly titleComment: Locator;
  readonly moreOptionsComment: Locator;
  readonly deleteComent: Locator;
  readonly addNewBtn: Locator;
  readonly titleInputPlayList: Locator;
  readonly descriptionInpputPlayList: Locator;
  readonly addVideoBtn: Locator;
  readonly selectAllVideoOption: Locator;
  readonly allListVideoBtn: Locator;
  readonly creatListVideoBtn: Locator;
  readonly moreVisibilityBTN: Locator;
  readonly myAvatarOption: Locator;
  readonly playListTitle: Locator;
  readonly playAllBtn: Locator;
  readonly deletePlayListBtn: Locator;
  readonly titlePlayList: Locator;
  readonly categoryInput: Locator;
  readonly thumbnailInput: Locator;
  readonly visibilityInput: Locator;
  readonly uploadContentInput: Locator;
  readonly uploadPremiereInput: Locator;
  readonly kidOption: Locator;
  readonly videoTableRows: Locator;
  readonly contentTableRows: Locator;
  readonly videoTab: Locator;
  readonly shortTab: Locator;
  readonly articleTab: Locator;
  readonly btnSelectVisibility: Locator;
  readonly premiereUploadBtn: Locator;
  readonly selectionDate: Locator;
  readonly saveChangeBtn: Locator;
  readonly selectionBtn: Locator;
  readonly selectionMonth: Locator;
  readonly cancelButton: Locator;
  readonly editOption: Locator;
  readonly selectionEdit: Locator;
  readonly playOnVideo: Locator;
  readonly optionCancelUpload: Locator;
  readonly changeLiveChat: Locator;
  readonly changeBtnLiveChat: Locator;
  readonly settingButton: Locator;
  readonly noticeUpload: Locator;
  readonly clickChangeLanguage: Locator;
  readonly selectDeleteOption: Locator;
  readonly captionBtn: Locator;
  readonly noComment: Locator;
  readonly watchLivestreamLocator: Locator;
  readonly clickUnSchedule: Locator;
  readonly premiereVideo: Locator;
  readonly clickPlayVideo: Locator;
  readonly selectionMinutes: Locator;
  readonly tileVideo: Locator;
  readonly moreBtnDisplay: Locator;
  readonly tableContent: Locator;
  readonly clickOptionButton: Locator;
  readonly cancelSelection: Locator;
  readonly titleSub: Locator;
  readonly descriptionSub: Locator;
  readonly languageSub: Locator;
  readonly publishButton: Locator;
  readonly noticeText: Locator;
  readonly contentPremium: Locator;
  readonly subtitleBtn: Locator;
  readonly appliedLangBtn: Locator;
  readonly addNewSubBtn: Locator;
  readonly langTypeList: Locator;
  readonly cancelBtn: Locator;
  readonly downloadButton: Locator;
  readonly deleteButtonOption: Locator;
  readonly permanentDeleteCheckbox: Locator;
  readonly ClosePlaylist: Locator;
  readonly leavePageBtn: Locator;
  readonly dialogMessages: Locator;
  readonly uploadShortsPopupTitle: Locator;
  readonly selectShortBtn: Locator;
  readonly closeShortsPopupIcon: Locator;
  readonly termOfYou: Locator;
  readonly communityGuides: Locator;
  readonly shortThumb: Locator;
  readonly shortDescription: Locator;
  readonly shortVisibility: Locator;
  readonly commentAndScheduleStatus: Locator;
  readonly shortCategory: Locator;
  readonly saveDraftBtn: Locator;
  readonly audienceOption: Locator;
  readonly draftShort: Locator;
  readonly uploadVideoPopupTitle: Locator;
  readonly hamburgerMenuIcon: Locator;
  readonly leftMenuContent: Locator;
  readonly myChannelAvatar: Locator;
  readonly signoutBtn: Locator;
  readonly gjwLogo: Locator;
  readonly switchAccount: Locator;
  readonly crownIcon: Locator;
  readonly thumbnailHead: Locator;
  readonly languageContent: Locator;
  readonly selectionHours: Locator;
  readonly editMenuThreeDot: Locator;
  readonly videoPreview: Locator;
  readonly captureBtn: Locator;
  readonly playListBtn: Locator;
  readonly tagBtn: Locator;
  readonly disableCommentBtn: Locator;
  readonly holdCommentBtn: Locator;
  readonly previousBtn: Locator;
  readonly uploadSubButton: Locator;
  readonly editShortTitle: Locator;
  readonly checkboxBtn: Locator;
  readonly visibilityBtn: Locator;
  readonly setPremieresBtn: Locator;
  readonly scheduleBtn: Locator;
  readonly addLangBtn: Locator;
  readonly addSectionsBtn: Locator;
  readonly channelSettingBtn: Locator;
  readonly shortThreeDotIcon: Locator;
  readonly removeSectionBtn: Locator;
  readonly shortSectionTxt: Locator;
  readonly singlePlaylistBtn: Locator;
  readonly kidPlaylistName: Locator;
  readonly threeDotKidSection: Locator;
  readonly saveFeatureSectionBtn: Locator;
  readonly shortSectionTitle: Locator;
  readonly kidSectionTitle: Locator;
  readonly multiplePlaylistBtn: Locator;
  readonly multiplePlaylistName: Locator;
  readonly selectAllBtn: Locator;
  readonly threeDotMultiplePlaylist: Locator;
  readonly multiplePlaylistTxt: Locator;
  readonly addMultiplePlaylistBtn: Locator;
  readonly gotItBtn: Locator;
  readonly searchTxt: Locator;
  readonly closeAddPlaylistSectionBtn: Locator;
  readonly gotItHandle: Locator;
  readonly newHandles: Locator;
  readonly addNewLang: Locator;
  readonly chooseLang: Locator;
  readonly addMessagesBtn: Locator;
  readonly liveStreamsTitle: Locator;
  readonly enableLiveChat: Locator;
  readonly threeDotPlaylist: Locator;
  readonly contentListHorizontalMenu: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.CREATE_BUTTON = page.locator(`button[title="Create Content"]`);
    this.SELECT_FILE_BUTTON = page.locator(`//button[.='Select File']`);
    this.TITLE_INPUT = page.locator(`textarea#title`);
    this.titleInputPlayList = page.locator(`//textarea[@placeholder='Add a descriptive title']`);
    this.descriptionInpputPlayList = page.locator(
      `//textarea[@placeholder='Tell viewers more about your playlist']`,
    );
    this.VIDEO_UPLOAD_BTN = page.locator(CONTENT_SELECTION(ContentType.video));
    this.descriptionInpput = page.locator(`textarea#description`);
    this.nextButton = page.locator(`//button[.='Next']`);
    this.doneButton = page.locator(
      "div.upload-steps div.MuiDialogActions-root button.MuiButton-containedPrimary",
    );
    this.shortUploadBtn = page.locator(CONTENT_SELECTION(ContentType.short));
    this.premiereUploadBtn = page.locator(CONTENT_SELECTION(ContentType.premiere));
    this.publishBtn = page.locator(
      "div.MuiDialogActions-spacing button[aria-label='Loading button']",
    );
    this.articleEditor = page.locator(`div.rich-text-editor div.ck-editor__main p`);
    this.articlePublishBtn = page.locator(`div.MuiStack-root button.MuiButton-containedSizeMedium`);
    this.articleTitle = page.locator(`textarea[name='title']`);
    this.articleDescription = page.locator(`textarea[name='description']`);
    this.langSelection = page.locator(`div#lang`);
    this.selectAllOption = page.locator(`th input.PrivateSwitchBase-input`);
    this.deleteBtn = page.locator(`button.MuiButton-colorError`);
    this.deleteConfirmCheckbox = page.locator(`label.MuiFormControlLabel-root input`);
    this.deleteConfirmBtn = page.locator(`.MuiDialogActions-root button.MuiButton-colorError`);
    this.noVideoLabel = page.locator(`.absolute-center span`);
    this.editBtn = page.locator(
      `(//ul[contains(@class,'MuiList-padding')]//button[@type= 'button'])[1]`,
    );
    this.contentListHorizontalMenu = page.locator(`ul.MuiList-padding.horizontal_menu`);
    this.saveBtn = page.locator(`//button[normalize-space()='Save']`);
    this.backBtn = page.locator(`//li[1]/button`);
    this.notification = page.locator(`#notistack-snackbar`);
    this.backBtnHeader = page.locator(`h2>button`);
    this.moreOptions = page.locator(`.video_menu_btn`);
    this.titleDialog = page.locator(`.share_dialog>h3`);
    this.copyLink = page.locator(`//button[text()="Copy Link"]`);
    this.closeBtn = page.locator(
      `//div[contains(@class, 'MuiDialogTitle-root dialogHeader')] | //div[contains(@class, 'close_btn')] | //button[@aria-label='close button']`,
    );
    this.watchLocator = page.locator(`ul div.menuItemIcon:nth-child(2)`);
    this.previewLocator = page.locator(`(//button[@aria-label='Preview'])[1]`);
    this.updateArticleBtn = page.locator("//button[.='Update']");
    this.draftArticleBtn = page.locator("//button[.='Save Draft']");
    this.publishArticleBtn = page.locator("//button[.='Publish Now']");
    this.nextPage = page.locator("//button[@title='Go to next page']");
    this.itemPage = page.locator(".css-fwgudj");
    this.titleComment = page.locator(".max-lines");
    this.deleteComent = page.locator("//button[contains(text(), 'delete')] ");
    this.addNewBtn = page.locator("td>div>button");
    this.addVideoBtn = page.locator("//button[normalize-space()='Add Videos']");
    this.selectAllVideoOption = page.locator("div > label > span > input[type='checkbox']");
    this.allListVideoBtn = page.locator(
      "//button[contains(@aria-label, 'Loading button') and contains(text(), 'Add')]",
    );
    this.creatListVideoBtn = page.locator(
      "//button[contains(@aria-label, 'Loading button') and contains(text(), 'Create Playlist')]",
    );
    this.moreVisibilityBTN = page.locator("//tr//td[3]");
    this.myAvatarOption = page.locator("button.MuiButtonBase-root div.avatar_wrap");
    this.playListTitle = page.locator("main#main div.vt-item ");
    this.playAllBtn = page.locator("//button[normalize-space()='Play All']");
    this.deletePlayListBtn = page.locator("//button[normalize-space()='Delete Playlist']");
    this.titlePlayList = page.locator("//main[@id='main']//h1");
    this.categoryInput = page.locator("#category_id");
    this.thumbnailInput = page.locator(
      "//div[text()[normalize-space()='Thumbnail']] | //span[contains(text(),'Thumbnail')]",
    );
    this.uploadContentInput = page.locator("div.MuiFormControl-root div.big");
    this.uploadPremiereInput = page.locator("//div[text()='Upload Premiere']");
    this.kidOption = page.locator("input.PrivateSwitchBase-input[value='no']");
    this.videoTableRows = page.locator(
      "div#table-videos tr.table_row, div#table-premiere tr.table_row",
    );
    this.videoTab = page.locator("//button[text()='Videos']");
    this.shortTab = page.locator("//button[text()='Shorts']");
    this.articleTab = page.locator("//button[text()='Articles']");
    this.btnSelectVisibility = page.locator(
      "(//div[contains(@class, 'locale_icon_triangle_wrapper')])[2]",
    );
    this.selectionDate = page.locator(
      "//button[contains(@class, 'MuiPickersDay-root') and not(@disabled)]",
    );
    this.saveChangeBtn = page.locator("//button[normalize-space()='Save Changes']");
    this.selectionBtn = page.locator("//button[normalize-space()='Got it']");
    this.selectionMonth = page.locator("//button[@title='Next month']//*[name()='svg']");
    this.optionCancelUpload = page.locator("//button[normalize-space()='Cancel Upload']");
    this.cancelButton = page.locator("div.MuiDialogActions-root button.MuiButtonBase-root");
    this.editOption = page.locator("//p[contains(text(), 'Edit')]");
    this.selectionEdit = page.locator(
      "(//div[contains(@class, 'MuiFormControl-root')]//input | //div[contains(@class, 'MuiFormControl-root')]//div[@role='combobox'])[3]",
    );
    this.playOnVideo = page.locator("div.thumbnail_wrapper");
    this.changeLiveChat = page.locator("//h4[normalize-space()='Live Chat']");
    this.changeBtnLiveChat = page.locator("//input[@name='enableLiveChat']");
    this.settingButton = page.locator("(//button[@aria-label='Stream Settings'])[1]");
    this.noticeUpload = page.locator("//div[@aria-label='confirm content']");
    this.clickChangeLanguage = page.locator("div.locale_icon_triangle_wrapper svg.icon");
    this.selectDeleteOption = page.locator("tr td.MuiTableCell-select");
    this.captionBtn = page.locator("div.MuiStack-root button.MuiButton-containedSecondary");
    this.noComment = page.locator("//div[@class='error-page col items-center']");
    this.watchLivestreamLocator = page.locator("//button[@aria-label='Watch']//*[name()='svg']");
    this.clickUnSchedule = page.locator(
      "(//div[contains(@class, 'MuiStack-root')]//span[contains(@class, 'MuiSwitch-root')]//span[contains(@class, 'Mui-checked')])[2]",
    );
    this.clickPlayVideo = page.locator("//button[@data-testid='player-play']//*[name()='svg']");
    this.selectionMinutes = page.locator("//ul[@aria-label='Select minutes']//li");
    this.tileVideo = page.locator(
      "(//h4[contains(@class, 'MuiTypography-h4')]//span[contains(@class,'max-line')])[1]",
    );
    this.moreBtnDisplay = page.locator(
      "(//div[contains(@class, 'flex')]//button[contains(@class, 'video_menu_btn')])[1]",
    );
    this.tableContent = page.locator("table.gjw_table tbody:nth-of-type(2)");
    this.clickOptionButton = page.locator(
      "//button[@aria-label='confirm ok button'] | //div[@class='empty']//a",
    );
    this.cancelSelection = page.locator("//button[@aria-label='confirm cancel button']");
    this.titleSub = page.locator("//textarea[@name='curTitle']");
    this.descriptionSub = page.locator("//textarea[@name='curDesc']");
    this.languageSub = page.locator("//div[@ aria-labelledby='lang']");
    this.publishButton = page.locator("(//button[normalize-space()='Publish'])[1]");
    this.noticeText = page.locator("//div[@class='empty']");
    this.contentPremium = page.locator("//div[@class='empty']//a");
    this.subtitleBtn = page.locator("(//ul[contains(@class,'horizontal_menu')]//div)[3]//button");
    this.appliedLangBtn = page.locator("//span[contains(text(),'English')]");
    this.addNewSubBtn = page.locator("//button[.='Add New']");
    this.langTypeList = page.locator("//li[contains(@class,'MuiMenuItem-gutters')]");
    this.cancelBtn = page.locator("(//div[contains(@class,'dialogActions')]//button)[1]");
    this.downloadButton = page.locator("//button[@name='download2']");
    this.deleteButtonOption = page.locator("//button[@name='delete2']");
    this.permanentDeleteCheckbox = page.locator(
      "//label[.//span[contains(text(), 'deleted')]]//input",
    );
    this.ClosePlaylist = page.locator("h2.add-video-to-playlist button");
    this.leavePageBtn = page.locator("//button[.='Leave page']");
    this.dialogMessages = page.locator("//div[contains(@class,'dialogContent')]//div");
    this.uploadShortsPopupTitle = page.locator("//span[text()='Upload Shorts']");
    this.uploadVideoPopupTitle = page.locator("//span[text()='Upload Video']");
    this.closeShortsPopupIcon = page.locator(
      "(//span[contains(text(),'Upload Shorts')])//parent::div//following-sibling::div//button",
    );
    this.selectShortBtn = page.locator("//button[contains(text(),'Select Short')]");
    this.termOfYou = page.locator("//a[contains(text(),'Terms of Use')]");
    this.communityGuides = page.locator("//a[contains(text(),'Community Guidelines')]");
    this.shortThumb = page.locator("//*[contains(@class,'upload_wrapper')]");
    this.shortDescription = page.locator("//textarea[@id='description']");
    this.shortVisibility = page.locator("//label[contains(text(),'Visibility')]");
    this.commentAndScheduleStatus = page.locator(
      "//*[contains(@class,'MuiButtonBase-root MuiSwitch-switchBase') and not (contains(@class,'Mui-checked'))]",
    );
    this.shortCategory = page.locator("//label[contains(text(),'Category')]");
    this.saveDraftBtn = page.locator("//button[contains(text(),'Save Draft')]");
    this.audienceOption = page.locator("//input[@name='made_for_kids']");
    this.draftShort = page.locator("//span[contains(text(),'Draft')]");
    this.hamburgerMenuIcon = page.locator("//header[@id='header']//button");
    this.leftMenuContent = page.locator("//div[contains(text(),'Content')]");
    this.myChannelAvatar = page.locator("//*[contains(@class,'avatar_menu relative')]//button");
    this.signoutBtn = page.locator("//li[contains(text(),'Sign out')]");
    this.gjwLogo = page.locator("//a[contains(text(),'Gan Jing World')]");
    this.switchAccount = page.locator("//span[contains(text(),'Switch account')]");
    this.crownIcon = page.locator("//div[contains(@class,'avatar_wrap')]//svg");
    this.thumbnailHead = page.locator(
      "table.gjw_table tr:nth-child(1) div.observed_info_container img",
    );
    this.languageContent = page.locator("table.gjw_table tr:nth-child(1) div.col-language");
    this.selectionHours = page.locator("//ul[@aria-label='Select hours']//li");
    this.editMenuThreeDot = page.locator("div.MuiPaper-elevation li:nth-child(1)");
    this.videoPreview = page.locator("//div[@class='video_player']");
    this.captureBtn = page.locator("//button[contains(text(),'Capture')]");
    this.playListBtn = page.locator("//label[contains(text(),'Playlist')]");
    this.tagBtn = page.locator("//input[@id='keywords']");
    this.disableCommentBtn = page.locator("//label[contains(text(),'Disable comments')]");
    this.holdCommentBtn = page.locator("//label[contains(text(),'Hold all comments')]");
    this.previousBtn = page.locator("//button[contains(text(),'Previous')]");
    this.uploadSubButton = page.locator("//button[contains(text(),'Upload File')]");
    this.editShortTitle = page.locator("//textarea[@id='title']");
    this.checkboxBtn = page.locator("//*[contains(@class,'PrivateSwitchBase-input')]");
    this.visibilityBtn = page.locator("//label[contains(text(),'Visibility')]");
    this.setPremieresBtn = page.locator("//*[contains(@class,'PrivateSwitchBase-input')]");
    this.scheduleBtn = page.locator("//label[contains(text(),'Schedule')]");
    this.addLangBtn = page.locator("//button[contains(text(),'Add language')]");
    this.addSectionsBtn = page.locator("//button[contains(text(),'Add Sections')]");
    this.channelSettingBtn = page.locator("//div[contains(text(),'Channel Settings')]");
    this.shortThreeDotIcon = page.locator(
      "//h3[contains(text(),'Shorts')]/following-sibling::button",
    );
    this.removeSectionBtn = page.locator("//li[contains(text(),'Remove Section')]");
    this.shortSectionTxt = page.locator("//li[contains(text(),'Shorts')]");
    this.singlePlaylistBtn = page.locator("//li[contains(text(),'Single Playlist')]");
    this.kidPlaylistName = page.locator("//img[@alt='Kids']");
    this.threeDotKidSection = page.locator(
      "//h3[contains(text(),'Single Playlist')]/following-sibling::button",
    );
    this.saveFeatureSectionBtn = page.locator("//button[contains(text(),'Save')]");
    this.shortSectionTitle = page.locator("//h3[contains(text(),'Shorts')]");
    this.kidSectionTitle = page.locator("//h3[contains(text(),'Kids')]");
    this.multiplePlaylistBtn = page.locator("//li[contains(text(),'Multiple Playlists')]");
    this.multiplePlaylistName = page.locator("//input[@name='title']");
    this.selectAllBtn = page.locator("//span[contains(text(),'Select all')]");
    this.threeDotMultiplePlaylist = page.locator(
      "//h3[contains(text(),'Nice playlist')]/following-sibling::button",
    );
    this.multiplePlaylistTxt = page.locator("//h3[contains(text(),'Nice playlist')]");
    this.addMultiplePlaylistBtn = page.locator("//button[@aria-label='submit button']");
    this.gotItBtn = page.locator("//button[contains(text(),'Got it')]");
    this.searchTxt = page.locator("//input[@id='filled-search']");
    this.closeAddPlaylistSectionBtn = page.locator("//button[@aria-label='close']");
    this.gotItHandle = page.locator("//button[normalize-space()='Got it']");
    this.newHandles = page.locator("//div[@role ='tooltip']");
    this.addNewLang = page.locator("//button[@id='add-lang-button']");
    this.chooseLang = page.locator("//div[contains(@class,'MuiInputBase-formControl rounded')]");
    this.addMessagesBtn = page.locator("(//div[@class='sectionContent']//div//button)[1]");
    this.liveStreamsTitle = page.locator("//span[contains(text(),'data test - dont delete')]");
    this.enableLiveChat = page.locator("//input[@name='enableLiveChat']");
    this.threeDotPlaylist = page.locator(`ul div.menuItemIcon:nth-child(3)`);
    this.contentTableRows = page.locator(`tr.table_row`);
  }

  async navigateToStudio(): Promise<void> {
    await this.page.goto(testConfig.studioUrl[process.env.npm_config_ENV]);
    await this.page.reload();
    await this.page.waitForTimeout(Timer.SM);
  }

  async checkNewHandles(): Promise<void> {
    const newHandles = await this.newHandles.isVisible().catch(() => false);

    if (newHandles) {
      await expect(this.newHandles).toBeVisible();
      await this.gotItHandle.click();
    } else {
      await expect(this.newHandles).not.toBeVisible();
    }
  }

  async loginAndNavigate({loginPage}, accountData) {
    const {email, password} = accountData;
    await loginPage.login({
      username: email,
      password: password,
    });
    await this.page.waitForTimeout(Timer.SS);
    await this.navigateToStudio();
    await this.checkNewHandles();
    await this.checkNewHandles();
  }

  async verifyAvatarOptions({option, title}) {
    await this.myAvatarOption.click();
    await this.page.locator(menuSelectionOption(option)).click();
    const titlePage = await this.page.title();
    expect(titlePage).toContain(title);
  }

  async selectUploadContent(contentType: ContentType): Promise<void> {
    await this.CREATE_BUTTON.click();
    await this.page.locator(CONTENT_SELECTION(contentType)).click();
    if (contentType === ContentType.premiere || contentType === ContentType.video) {
      await this.selectLang(ContentDetails.contentLang);
    }
    if (contentType !== ContentType.article && contentType !== ContentType.livestream) {
      let contentPath: string =
        contentType === ContentType.premiere || contentType === ContentType.video
          ? testConfig.videoPath
          : testConfig.shortPath;
      await this.uploadContent(VIDEO_UPLOAD_INPUT_SELECTOR, contentPath);
    }
  }

  async selectUploadPremiere(contentType: ContentType): Promise<void> {
    await this.CREATE_BUTTON.click();
    await this.page.locator(CONTENT_SELECTION(contentType)).click();
    if (contentType === ContentType.premiere) {
      await this.selectLang(ContentDetails.contentLang);
    }
    if (contentType == ContentType.premiere) {
      let contentPath: string = testConfig.premiereVideoPath;
      await this.uploadContent(VIDEO_UPLOAD_INPUT_SELECTOR, contentPath);
    }
  }

  async uploadThumbnail(): Promise<void> {
    await this.uploadContent(THUMB_UPLOAD_INPUT_SELECTOR, testConfig.thumbnailPath[0]);
  }
  async changeThumbnail(): Promise<void> {
    await this.uploadContent(THUMBNAIL_UPDATE, testConfig.thumbnailPath[1]);
    await this.page.waitForTimeout(Timer.SM);
  }

  async fillContentDetail({title, description, category = "", contentLang = "", audience = ""}) {
    await this.TITLE_INPUT.fill(title);
    await this.descriptionInpput.fill(description);
    await this.kidOption.click();
    if (audience) {
      await this.page.locator(menuItemOption(audience)).click();
    }

    if (category) {
      await this.page.locator(selectionList(ContentTitle.category)).first().click();
      await this.page.locator(menuSelectionOption(category)).click();
    }
    if (contentLang) {
      await this.page.locator(selectionList(ContentTitle.languageTitle)).first().click();
      await this.page.locator(menuSelectionOption(contentLang)).click();
    }
    await this.page.waitForTimeout(Timer.SM);
  }
  async verifyUploadContentPopup({shorts = "", video = ""}) {
    await this.CREATE_BUTTON.click();
    if (shorts) {
      await this.page.locator(CONTENT_SELECTION(shorts)).click();
      await this.verifyShortsPopupFirstStep();
      await this.selectUploadContent(ContentType.short);
      await this.page.waitForTimeout(Timer.S);
      await this.verifyShortPopupSecondStep({
        category: ContentDetails.category,
      });
    }

    if (video) {
      await this.CREATE_BUTTON.click();
      await this.page.locator(CONTENT_SELECTION(video)).click();
      await this.verifyUploadVideoPopupFirstStep();
      await this.selectUploadContent(ContentType.video);
      await this.verifyUploadVideoPopupSecondStep();
      await this.page.waitForTimeout(Timer.SS);
      await this.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await this.page.waitForTimeout(Timer.SS);
      await this.nextButton.click();
      await expect(this.previousBtn).toBeVisible();
      await this.nextButton.click();
      await this.page.waitForTimeout(Timer.SM);
      await expect(this.visibilityBtn).toBeVisible();
      await expect(this.setPremieresBtn.first()).toBeVisible();
      await expect(this.scheduleBtn).toBeVisible();
      await expect(this.saveDraftBtn).toBeVisible();
      await this.previousBtn.click();
      await expect(this.addLangBtn).toBeVisible();
      await this.nextButton.click();
      await this.saveDraftBtn.click();
      await this.page.waitForTimeout(Timer.SS);
      await this.clickOnOptionBtn({option: "Videos"});
      await expect(this.page.getByText("Draft").first()).toBeVisible();
    }
    //await this.page.waitForTimeout(Timer.SM);
  }

  async handleContentButton({contentType}: {contentType: ContentType}) {
    switch (contentType) {
      case ContentType.video:
        await this.uploadThumbnail();
        await this.nextButton.click();
        await this.page.waitForTimeout(Timer.SS);
        await this.nextButton.click();
        await this.page.waitForTimeout(Timer.SS);
        await this.waitForApiResponse(url.updateContent, this.doneButton);
        await this.page.waitForTimeout(Timer.SM);
        break;

      case ContentType.short:
        await this.waitForApiResponse(url.updateContent, this.publishBtn);
        await this.page.waitForTimeout(20000);
        break;

      case ContentType.article:
        await this.waitForApiResponse(url.updateContent, this.publishArticleBtn);
        await this.page.waitForTimeout(Timer.SS);
        break;

      case ContentType.premiere:
        await this.uploadThumbnail();
        await this.nextButton.click();
        await this.page.waitForTimeout(Timer.XS);
        await this.nextButton.click();
        await this.page.waitForTimeout(Timer.SS);
        await this.changeSchedule();
        await this.waitForApiResponse(url.updateContent, this.doneButton);
        await this.page.waitForTimeout(Timer.SM);
        break;

      case ContentType.livestream:
        await this.uploadThumbnail();
        await this.changeSchedule();
        await this.waitForApiResponse(url.addContent, this.saveChangeBtn);
        await this.page.waitForTimeout(Timer.SM);
        break;

      default:
        await this.saveBtn.click();
        await this.page.waitForTimeout(Timer.SS);
        break;
    }
  }
  //premiere without schedule
  async handlePremiereButton({contentType}: {contentType: ContentType}) {
    if (contentType === ContentType.premiere) {
      await this.uploadThumbnail();
      await this.nextButton.click();
      await this.page.waitForTimeout(Timer.SS);
      await this.nextButton.click();
      await this.clickUnSchedule.click();
      await this.waitForApiResponse(url.updateContent, this.doneButton);
      await this.page.waitForTimeout(Timer.S);
    } else {
      await this.saveChangeBtn.click();
    }
  }
  async lSoptionButton() {
    await this.selectionBtn.click();
  }

  async changeSchedule() {
    await this.page.locator(selectSchedule("date")).click();
    await this.page.waitForTimeout(Timer.SS);

    const today = new Date().getDate();
    if (today > 1) {
      await this.selectionMonth.click({force: true});
      await this.page.waitForTimeout(Timer.SS);
    }
    const allDates = await this.selectionDate.all();
    const filteredDates = [];
    for (const day of allDates) {
      const text = await day.innerText();
      const dayNumber = parseInt(text.trim(), 10);
      if (!isNaN(dayNumber) && dayNumber !== today) {
        filteredDates.push(day);
      }
    }
    if (filteredDates.length === 0) {
      throw new Error("There are no valid dates in next month.");
    }
    const randomIndex = Math.floor(Math.random() * filteredDates.length);
    const randomDay = filteredDates[randomIndex];
    await randomDay.click({force: true});

    await this.page.locator(selectSchedule("time")).click();
    const validHour = await this.selectionHours.all();
    const randomTimeIndex = Math.floor(Math.random() * validHour.length);
    const randomHour = validHour[randomTimeIndex];
    await randomHour.waitFor({state: "visible", timeout: Timer.SS});
    await randomHour.click({force: true});

    const validMinute = await this.selectionMinutes.all();
    const randomMinute = validMinute[randomTimeIndex];
    await randomMinute.waitFor({state: "visible", timeout: Timer.SS});
    await randomMinute.click({force: true});
    await this.page.waitForTimeout(Timer.SS);
  }

  async fillArticleContent({
    title,
    description,
    articleContent,
    category,
    contentLang,
    uploadThumbnail = false,
  }) {
    await this.articleEditor.fill(articleContent);
    await this.articleTitle.fill(title);
    await this.articleDescription.fill(description);
    await this.kidOption.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.articleEditor.fill(articleContent);
    await this.page.locator(selectionList(ContentTitle.category)).click();
    await this.page.locator(menuSelectionOption(category)).click();
    await this.page.locator(selectionList(ContentTitle.languageTitle)).click();
    await this.page.locator(menuSelectionOption(contentLang)).click();
    if (uploadThumbnail) {
      await this.uploadThumbnail();
      await this.waitForApiResponse(url.addContent, this.publishArticleBtn);
      await this.page.waitForTimeout(Timer.SM);
    }
  }

  async selectLang(lang: string): Promise<void> {
    await this.langSelection.click();
    await this.page.locator(menuSelectionOption(lang)).click();
  }

  async findTitleIndex(title: string): Promise<number> {
    const titles = this.contentTableRows;
    console.log(titles);
    return titles.evaluateAll((nodes, searchText) => {
      return nodes.findIndex((node) => node.textContent?.includes(searchText));
    }, title);
  }

  async selectCommentDetail({menu}) {
    await this.page.locator(leftMenuContent(menu)).click();
    await this.page.reload();
  }
  async selectSubtitleDetail({menu}) {
    await this.page.locator(leftMenuContent(menu)).click();
    await this.page.waitForTimeout(Timer.SM);
  }

  async deleteAllContent(): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.selectAllOption.click();
    await this.deleteBtn.click();
    await this.deleteConfirmCheckbox.check();
    await this.deleteConfirmBtn.click();
  }

  async deleteOneContent(): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.selectDeleteOption.first().click();
    await this.deleteBtn.click();
    await this.deleteConfirmCheckbox.check();
    await this.deleteConfirmBtn.click();
  }
  async deleteContentByIndex(index: number): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.selectDeleteOption.nth(index).click();
    await this.deleteBtn.click();
    await this.deleteConfirmCheckbox.check();
    await this.deleteConfirmBtn.click();
  }
  // TODO: apply common code to verify all text element
  async verifyContentEmpty(): Promise<void> {
    await expect(this.noVideoLabel).toBeVisible();
    await expect(this.noVideoLabel).toContainText("have no");
  }
  async clickOnEditBtn(): Promise<void> {
    await this.editBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickOnEditBtnByIndex(index: number): Promise<void> {
    await this.contentListHorizontalMenu.nth(index).locator("button").first().click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickOnSettingBtn(): Promise<void> {
    await this.settingButton.click();
  }
  async clickOnOptionBtn({option}) {
    await this.page.locator(menuOptionContent(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickOnUpdateBtn(): Promise<void> {
    await this.updateArticleBtn.click();
  }

  async cancelContent(): Promise<void> {
    await this.cancelButton.click();
  }
  async clickAddContent({option}) {
    await this.addVideoBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(menuOptionContent(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickCancelBtn(): Promise<void> {
    await this.page.locator(buttonHeader(Button.cancel)).click();
  }
  async clickClosePlaylist() {
    await this.ClosePlaylist.click();
    await this.page.waitForTimeout(Timer.XS);
  }
  async clickOnBackChannel(): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.backBtn.click();
  }
  async clickButtonCopy(): Promise<void> {
    await this.copyLink.click();
  }
  async clickOnback(): Promise<void> {
    await this.backBtnHeader.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickCaptionButton() {
    await this.captionBtn.scrollIntoViewIfNeeded();
    await this.captionBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.captionBtn.click();
  }
  async clickOnMoreOptions({index}: {index: number}) {
    await this.page.waitForTimeout(Timer.SS);
    const option = this.moreOptions.nth(index);
    await option.click();
  }
  async handleThreeDotMenu({option}) {
    await this.page.waitForTimeout(Timer.SM);
    await this.page.locator(menuSelectionOption(option)).click({force: true});
  }
  async clickdownloadBtn(): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.downloadButton.click();
  }
  async clickDeleteBtn(): Promise<void> {
    await this.deleteButtonOption.click();
    await this.permanentDeleteCheckbox.check();
    await this.deleteConfirmBtn.click();
  }
  async verifyShare({locator, title}) {
    const shareOptions = ["Facebook", "X", "Telegram", "Line", "Reddit"];

    await this.verifyText({locator, title});
    for (const option of shareOptions) {
      const button = this.page.locator(menuShareOption(option));
      await expect(button).toBeVisible();
    }
  }

  async clickShareIcon({items}: {items: string[]}) {
    for (const item of items) {
      const shareButtonLocator = this.page.locator(menuShareOption(item));
      const newPage = await this.handleMultipleWindows(shareButtonLocator);
      let expectedTitle = item;
      if (item === "Weibo") {
        expectedTitle = pageTitle.Weibo;
      }

      await this.page.waitForLoadState("domcontentloaded");
      await this.page.waitForTimeout(Timer.SM);

      let actualTitle = (await newPage.title()).toLowerCase();
      if (
        !actualTitle ||
        actualTitle.trim().length === 0 ||
        actualTitle.includes("just a moment")
      ) {
        await newPage.waitForTimeout(Timer.S);
        actualTitle = (await newPage.title()).toLowerCase();
      }

      expect(actualTitle).toContain(expectedTitle.toLowerCase());
      await newPage.close();
    }
  }

  async verifyItemPage() {
    await this.selectAllOption.click();
  }

  async verifyComment({title}) {
    await this.page.reload();
    await expect(this.titleComment.first()).toBeVisible();
    await expect(this.titleComment.first()).toHaveText(title);
  }
  async clickDeleteContent({option}) {
    await this.page.locator(menuSelectionOption(option)).click();
    await this.deleteBtn.click();
  }
  async changeVisibility({order, option}: {order: number; option: string}) {
    await this.moreVisibilityBTN.nth(order).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.btnSelectVisibility.click({force: true});
    await this.page.locator(menuSelectionOption(option)).click({force: true});
  }
  async clickAddNew() {
    await this.addNewBtn.click();
  }
  async openSideBarMenu({menu}) {
    await this.page.locator(sidebarOption(menu)).click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async fillContentPlayList({title, description}) {
    await this.titleInputPlayList.fill(title);
    await this.descriptionInpputPlayList.fill(description);
  }
  async clickOnAddContent({createButton = false, option}) {
    await this.addVideoBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(menuOptionContent(option)).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.selectAllVideoOption.click();
    await this.page.waitForTimeout(Timer.SM);
    await this.allListVideoBtn.click();
    if (createButton) {
      await this.creatListVideoBtn.click();
      await this.page.waitForTimeout(Timer.SM);
    }
  }
  async clickAddMultipleContent({createButton = false, option}) {
    await this.addVideoBtn.click();
    await this.selectAllVideoOption.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(menuOptionContent(option)).click();
    await this.selectAllVideoOption.click();
    await this.allListVideoBtn.click();
    if (createButton) {
      await this.creatListVideoBtn.click();
      await this.page.waitForTimeout(Timer.S);
    }
  }
  async clickShareButton({option}) {
    await this.threeDotPlaylist.first().click();
    await this.page.locator(menuSelectionOption(option)).click({force: true});
  }

  async clickOnNextPage() {
    await this.nextPage.click();
  }
  async clickDeletePlayList() {
    await this.deletePlayListBtn.click();
    await this.deleteConfirmCheckbox.check();
    await this.deleteConfirmBtn.click();
  }
  async clickSaveBtn(): Promise<void> {
    await this.saveBtn.click();
    await this.page.waitForTimeout(Timer.SM);
  }
  async clickCloseIcon(): Promise<void> {
    await expect(this.closeBtn).toBeVisible();
    await this.closeBtn.click();
  }

  async clickGJWPremium(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.clickOptionButton);
    return newPage;
  }
  async clickOnWatch(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.watchLocator.first());
    return newPage;
  }
  async clickOnWatchByIndex(index: number): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.watchLocator.nth(index));
    return newPage;
  }
  async clickOnWatchLivestream(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.watchLivestreamLocator.first());
    return newPage;
  }

  async clickOnWatchLivestreamByIndex(index: number): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.watchLivestreamLocator.nth(index));
    return newPage;
  }

  async clickButtonPlayAll(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.playAllBtn);
    return newPage;
  }
  async clickOnPreview(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.previewLocator);
    return newPage;
  }
  async playVideo(): Promise<Page> {
    const newPage = await this.handleMultipleWindows(this.playOnVideo.first());
    return newPage;
  }
  async downloadContent(): Promise<void> {
    const downloadPath = path.join(__dirname, testConfig.downloadFile);
    const waitForDownloadEvent = this.page.waitForEvent("download");
    const download = await waitForDownloadEvent;
    const fileName = download.suggestedFilename();
    await download.saveAs(path.join(downloadPath, fileName));
    joinFile(downloadPath, fileName);
  }

  async getVideoTitles(page: any, selector: string): Promise<string[]> {
    return await page.$$eval(selector, (elements) =>
      elements.map((el) => el.textContent?.trim() || ""),
    );
  }

  async getVideoTitlesFromList({direction, option}) {
    const titlesBeforeChange = await this.getVideoTitles(this.page, TITLE_VIDEO_PLAYLIST);
    console.log("Before change:", titlesBeforeChange);

    const directions = this.page.locator(menuSelectionOption(direction));
    await this.page.waitForTimeout(Timer.SM);
    await this.waitForApiResponse(url.updatePlayList, directions);

    const titlesAfterChange = await this.getVideoTitles(this.page, TITLE_VIDEO_PLAYLIST);
    console.log("After change:", titlesAfterChange);

    if (direction === "Move to bottom") {
      expect(titlesBeforeChange[option]).toBe(titlesAfterChange[titlesAfterChange.length - 1]);
      await this.page.waitForTimeout(Timer.SM);
    } else if (direction === "Move to top") {
      expect(titlesBeforeChange[option]).toBe(titlesAfterChange[0]);
    } else {
      expect(titlesBeforeChange[0]).toBe(titlesAfterChange[0]);
    }
  }

  async navigateToUrlClipboard() {
    await this.page.context().grantPermissions(["clipboard-read", "clipboard-write"], {
      origin: this.page.url(),
    });

    const clipboardContent = await this.page.evaluate(() => navigator.clipboard.readText());

    await this.page.goto(clipboardContent);
    await this.page.waitForTimeout(500);
  }

  async verifyTitleVideoPlayList({
    titleVideoPrivate,
    titleVideoPublic,
  }: {
    titleVideoPrivate?: string;
    titleVideoPublic?: string;
  }): Promise<void> {
    const titles = await this.getVideoTitles(this.page, TITLE_VIDEO);
    console.log("Current playlist titles:", titles);

    if (!titles.includes(titleVideoPrivate)) {
      this.playListTitle.locator(`text=${titleVideoPrivate}`);
    }
    console.log("titleVideoPublic:", titleVideoPublic);
    if (titles.includes(titleVideoPublic)) {
      const matchingElement = this.playListTitle.locator(`text=${titleVideoPublic}`);
      await expect(matchingElement).toBeVisible();
      await expect(matchingElement).toHaveText(titleVideoPublic);
    }
  }

  async verifyTitle({title}) {
    await expect(this.titlePlayList).toBeVisible();
    await expect(this.titlePlayList).toHaveText(title);
  }

  async verifyContentDetail({
    title,
    description,
    options,
    category,
    contentLang,
    Visibility,
    button,
    thumbnail,
    uploadContent,
  }) {
    await expect(this.TITLE_INPUT).toBeVisible();
    await expect(this.TITLE_INPUT).toContainText(title);
    await this.TITLE_INPUT.hover();

    await expect(this.descriptionInpput).toBeVisible();
    await expect(this.descriptionInpput).toContainText(description);

    await expect(this.page.locator(selectionList(ContentTitle.category))).toBeVisible();
    await expect(this.categoryInput).toHaveValue(category);

    await expect(this.thumbnailInput).toBeVisible();
    await expect(this.thumbnailInput).toContainText(thumbnail);

    await expect(this.uploadContentInput.first()).toBeVisible();
    await expect(this.uploadContentInput.first()).toContainText(uploadContent);

    const detailsToCheck = [
      // (Disable comments, Hold all comments, Schedule)
      ...options.map((option) => ({locator: detailOption(option), text: option})),
      {locator: selectionList(ContentTitle.languageTitle), text: contentLang},
      {locator: selectionList(ContentTitle.visibility), text: Visibility},
      // Các nút (Cancel, Save, Delete, Download)
      ...button.map((option) => ({locator: buttonHeader(option), text: option})),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
  }

  async verifyArticleDetail({title, description, articleContent, category, contentLang, button}) {
    await expect(this.articleTitle).toBeVisible();
    await expect(this.articleTitle).toContainText(title);
    await this.articleTitle.hover();

    await expect(this.articleDescription).toBeVisible();
    await expect(this.articleDescription).toContainText(description);

    await expect(this.articleEditor).toBeVisible();
    await expect(this.articleEditor).toContainText(articleContent);

    await expect(this.page.locator(selectionList(ContentTitle.category))).toBeVisible();
    await expect(this.categoryInput).toHaveValue(category);

    const detailsToCheck = [
      {locator: selectionList(ContentTitle.languageTitle), text: contentLang},
      ...(button ? button.map((option) => ({locator: buttonHeader(option), text: option})) : []),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
  }

  async cleanUpData() {
    // Get the count of videos and remove
    await this.videoTab.click();
    await this.removeContent();
    await this.shortTab.click();
    await this.removeContent();
    await this.articleTab.click();
    await this.removeContent();
  }
  async removeContent() {
    const countContentItems = await this.videoTableRows.count();
    if (countContentItems > 0) {
      await this.deleteAllContent();
      await this.verifyContentEmpty();
    }
  }
  async deleteContent() {
    await this.page.waitForTimeout(Timer.SS);
    const countContentItems = await this.videoTableRows.count();

    if (countContentItems > 0) {
      await this.selectAllOption.click();
      await this.page.waitForTimeout(Timer.SS);
      await this.deleteBtn.click();

      await this.deleteConfirmCheckbox.check();
      await this.deleteConfirmBtn.click();
    }
  }

  async optionCancel(): Promise<void> {
    await this.optionCancelUpload.click();
  }
  async menuEditMultiple({option, menu}): Promise<void> {
    await this.selectAllOption.click();
    await this.editOption.click();

    await this.page.locator(menuOptionChange(menu)).click();
    await this.selectionEdit.click();
    await this.page.locator(menuSelectionOption(option)).click();
    await this.saveBtn.click();
  }
  async verifyLabelOnVideo({option}) {
    await this.page.waitForTimeout(Timer.SM);
    await this.page.reload();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.waitForSelector(menuLabelVideo(option), {state: "visible", timeout: Timer.SS});
    await expect(this.page.locator(menuLabelVideo(option)).first()).toBeVisible();
    await expect(this.page.locator(menuLabelVideo(option)).first()).toContainText(option);
  }

  async verifyShortsPage({menu}) {
    for (let i = 0; i < menu.length; i++) {
      const columShort = this.page.locator(menuOptionTabShort(menu[i]));
      await expect(columShort).toBeVisible();
      await expect(columShort).toHaveText(new RegExp(menu[i]));
    }
  }

  async verifyLanguageMenu({menu}) {
    await this.clickChangeLanguage.click();
    for (let i = 0; i < menu.length; i++) {
      const languageMenu = this.page.locator(menuOptionChange(menu[i]));
      await expect(languageMenu).toBeVisible();
      await expect(languageMenu).toHaveText(new RegExp(menu[i]));
    }
  }
  async clickOptionLanguage({menu}) {
    await this.page.locator(menuOptionChange(menu)).click();
  }
  async verifyLanguageFont({title}) {
    await expect(this.page.locator(languageSelection(title))).toBeVisible();
    await expect(this.page.locator(languageSelection(title))).toContainText(title);
  }

  async clickChangeComments({option, title}) {
    await expect(this.page.locator(detailOption(option))).toBeVisible();
    await expect(this.page.locator(detailOption(option))).toContainText(option);
    await this.page.locator(optionMenu(title)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickChangeLiveChat() {
    await this.changeBtnLiveChat.click();
    await this.page.waitForTimeout(Timer.XS);
  }

  async editContent({title, description}) {
    await this.editMenuThreeDot.click();
    await this.TITLE_INPUT.fill(title);
    await this.descriptionInpput.fill(description);
    await this.saveChangeBtn.click();
  }

  async verifyDisabled({title}) {
    await expect(this.page.locator(optionMenu(title))).toBeDisabled();
  }
  async verifyEnabled({title}) {
    await expect(this.page.locator(optionMenu(title))).toBeEnabled();
  }

  async verifyCleanedText({locator, title}) {
    const rawText = await locator.innerText();
    const cleanedText = rawText.replace(/(Premiered|Upcoming)/, "").trim();
    expect(cleanedText).toBe(title);
  }

  async verifyInfoContent({title, labelContent, locator, language, visibility}) {
    await this.page.waitForTimeout(Timer.SS);
    await this.page.reload();
    await this.verifyCleanedText({locator, title});

    await expect(this.thumbnailHead).toBeVisible();
    await expect(this.page.locator(menuLabelVideo(labelContent)).first()).toBeVisible();

    await expect(this.moreBtnDisplay).toBeVisible();

    await expect(this.editBtn).toBeVisible();
    await expect(this.languageContent).toHaveText(language);

    await expect(this.page.locator(menuVisibilityOption(visibility)).first()).toBeVisible();

    const rowDate = 1;
    const columnDate = 5;
    const dateDisplay = await this.handleTableElement(this.tableContent, rowDate, columnDate);
    await expect(dateDisplay).toBeVisible();
    const rowIndex = 1;
    const columnIndex = 6;
    const videoViews = await this.handleTableElement(this.tableContent, rowIndex, columnIndex);
    await expect(videoViews).toBeVisible();

    const rowCommentIndex = 1;
    const columnCommentIndex = 7;
    const videoComment = await this.handleTableElement(
      this.tableContent,
      rowCommentIndex,
      columnCommentIndex,
    );
    await expect(videoComment).toBeVisible();
  }

  async backToContent({leave, cancel}) {
    await expect(this.clickOptionButton).toBeVisible();
    await expect(this.clickOptionButton).toContainText(leave);
    await expect(this.cancelSelection).toBeVisible();
    await expect(this.cancelSelection).toContainText(cancel);
    await this.page.waitForTimeout(Timer.XS);
    await this.clickOptionButton.click();
  }

  async fillSubtitleDetail({title, description, uploadThumbnail = false}) {
    await this.titleSub.fill(title);
    await this.descriptionSub.fill(description);
    if (uploadThumbnail) {
      await this.uploadThumbnail();
      await this.waitForApiResponse(url.addContent, this.publishArticleBtn);
    }
  }

  async verifySubtitleDetail({title, description, contentLang}) {
    await expect(this.languageSub).toBeVisible();
    await expect(this.languageSub).toContainText(contentLang);

    await expect(this.titleSub).toBeVisible();
    await expect(this.titleSub).toContainText(title);

    await expect(this.descriptionSub).toBeVisible();
    await expect(this.descriptionSub).toContainText(description);
  }

  async verifySubtitlePublish({option, locator, title}) {
    await this.addNewLang.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.chooseLang.click({force: true});
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(menuSelectionOption(option)).click();
    await this.verifyText({locator, title});
    await this.publishButton.click();
  }

  async verifyText({locator, title}) {
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(title);
  }

  async VisibilityContentUpload({visibility}) {
    await this.page.locator(selectionList(ContentTitle.visibility)).first().click();
    await this.page.locator(menuSelectionOption(visibility)).click();
  }

  async displayNewPageContent({title}) {
    const newPage = await this.clickOnWatch();
    const newPageURL = newPage.url();
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());

    if (urlNewPage.Video.exec(newPageURL)) {
      await videoPageDetail.verifyVideoTitle(title, newPage);
    } else if (urlNewPage.Short.exec(newPageURL)) {
      await videoPageDetail.verifyShortTitle(title, newPage);
    } else if (urlNewPage.Article.exec(newPageURL)) {
      await videoPageDetail.verifyArticleTitle(title, newPage);
    }
    await this.page.waitForTimeout(Timer.SS);
    await newPage.close();
  }

  async displayNewPageComment({title, comment}) {
    const index = await this.findTitleIndex(title);
    const newPage = await this.clickOnWatchByIndex(index);
    const newPageURL = newPage.url();
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());

    if (urlNewPage.Video.exec(newPageURL)) {
      await videoPageDetail.verifyVideoTitle(title, newPage);
      await videoPageDetail.addComment(comment, newPage);
    } else if (urlNewPage.Short.exec(newPageURL)) {
      await videoPageDetail.verifyShortTitle(title, newPage);
      await videoPageDetail.addCommentShort(comment, newPage);
    } else if (urlNewPage.Article.exec(newPageURL)) {
      await videoPageDetail.verifyArticleTitle(title, newPage);
      await videoPageDetail.addComment(comment, newPage);
    } else if (urlNewPage.LiveContent.exec(newPageURL)) {
      await videoPageDetail.verifyPremieresTitle(title, newPage);
      await videoPageDetail.addComment(comment, newPage);
    }
    await this.page.waitForTimeout(Timer.SM);
    await newPage.close();
  }

  async displayNewPagePlaylist({title, videoCount}) {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickOnWatch();
    await videoPageDetail.verifyPlayList(title, newPage, videoCount);
    await this.page.waitForTimeout(Timer.XS);
    await newPage.close();
  }

  async displayNewPageAllPlaylist({videoCount}) {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickButtonPlayAll();
    await videoPageDetail.allVideoPlayList(newPage, videoCount);
    await this.page.waitForTimeout(Timer.SS);
    await newPage.close();
  }

  async premiereOnGoingNewPage({title}) {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickOnWatchByIndex(await this.findTitleIndex(title));
    await videoPageDetail.verifyPremieresTitle(title, newPage);
    const premieringTitle = labelMessages.PremieringVideo;
    await videoPageDetail.verifyOnGoingVideo(premieringTitle, newPage);
    await this.page.waitForTimeout(Timer.XS);
    await newPage.close();
  }

  async premiumNewPage() {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickGJWPremium();
    const premiumTitle = labelMessages.GJWPremium;
    await videoPageDetail.verifyContentPremium(premiumTitle, newPage);
    await this.page.waitForTimeout(Timer.XS);
    await newPage.close();
  }

  async livestreamNewPage({title}) {
    await this.page.waitForTimeout(Timer.SS);
    await this.page.reload();
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickOnWatchLivestreamByIndex(await this.findTitleIndex(title));
    await videoPageDetail.verifyPremieresTitle(title, newPage);
    await this.page.waitForTimeout(Timer.XS);
    await newPage.close();
  }

  async livestreamCreateChat({title, message}) {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.clickOnWatchLivestreamByIndex(await this.findTitleIndex(title));
    await videoPageDetail.verifyPremieresTitle(title, newPage);
    await this.page.waitForTimeout(Timer.SM);
    await this.sendMessagesToLiveChat({message, page: newPage});
    await newPage.close();
  }

  async playALlNewPage({title}) {
    const videoPageDetail = new VideoDetailPage(this.page, this.page.context());
    const newPage = await this.playVideo();

    await videoPageDetail.verifyVideoTitle(title, newPage);
    await this.page.waitForTimeout(Timer.XS);
    await newPage.close();
  }
  async verifyLangListNotContainAppliedLang(langType: string): Promise<void> {
    const count = await this.langTypeList.count();
    for (let i = 0; i < count; i++) {
      await expect(this.langTypeList.nth(i)).not.toHaveText(langType);
    }
  }
  async openSubtitlePage() {
    await this.subtitleBtn.click();
    await expect(this.uploadSubButton).toBeVisible();
    await expect(this.appliedLangBtn).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickOnAddNewLang() {
    await this.addNewSubBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async verifyShortsPopupFirstStep() {
    await expect(this.uploadShortsPopupTitle).toBeVisible();
    await expect(messages.Upload_Shorts_Popup).toBeTruthy();
    await expect(this.selectShortBtn).toBeVisible();
    await expect(this.closeShortsPopupIcon).toBeVisible();
    await expect(messages.By_Submitting_Messages).toBeTruthy();
    await this.clickCloseIcon();
  }
  async verifyShortPopupSecondStep({category}) {
    await expect(this.shortThumb).toBeVisible();
    await expect(this.TITLE_INPUT).toBeVisible();
    await expect(this.shortDescription).toBeVisible();
    await expect(this.shortVisibility).toBeVisible();
    await expect(this.langSelection).toBeVisible();
    await expect(this.shortCategory).toBeVisible();
    await expect(this.commentAndScheduleStatus).toHaveCount(3);
    await this.saveDraftBtn.click();
    await expect(messages.Audience_Message).toBeTruthy();
    await this.audienceOption.first().click();
    await this.page.locator(selectionList(ContentTitle.category)).first().click();
    await this.page.locator(menuSelectionOption(category)).click();
    await this.saveDraftBtn.click();
    await expect(this.draftShort.first()).toBeVisible();
  }
  async verifyUploadVideoPopupFirstStep() {
    await expect(this.uploadVideoPopupTitle).toBeVisible();
    await expect(messages.SupportFileMessages).toBeTruthy();
    await expect(messages.By_Submitting_Messages).toBeTruthy();
    await expect(this.closeBtn).toBeVisible();
    await this.clickCloseIcon();
  }
  async verifyUploadVideoPopupSecondStep() {
    //await expect(this.videoPreview).toBeVisible()
    await expect(this.captureBtn).toBeVisible();
    await expect(this.descriptionInpput).toBeVisible();
    await expect(this.shortCategory).toBeVisible();
    await expect(this.playListBtn).toBeVisible();
    await expect(this.tagBtn).toBeVisible();
    await expect(this.disableCommentBtn).toBeVisible();
    await expect(this.holdCommentBtn).toBeVisible();
  }
  async verifyUploadVideoPopupThirdStep() {
    await expect(this.visibilityInput).toBeVisible();
  }
  async verifyHamburgerMenu() {
    await expect(this.hamburgerMenuIcon).toBeDefined();
    await this.hamburgerMenuIcon.first().click();
    await expect(this.leftMenuContent).toBeHidden();
    await this.hamburgerMenuIcon.first().click();
    await this.myChannelAvatar.click();
    await expect(this.signoutBtn).toBeVisible();
    await expect(this.gjwLogo).toBeVisible();
    await expect(this.switchAccount).toBeVisible();
  }
  async fillInfo({selector, contentText}) {
    await selector.fill(contentText);
  }
  async verifyMessagesShowAfterFillInfo({messages}) {
    await expect(this.page.getByText(messages)).toBeVisible();
  }
  async verifySaveDraft() {
    await expect(this.checkboxBtn.first()).toBeVisible();
    await this.selectUploadContent(ContentType.video);
    await this.clickCloseIcon();
    await expect(this.page.getByText("Draft").first()).toBeVisible();
    await this.clickOnOptionBtn({option: "Shorts"});
    await expect(this.checkboxBtn.first()).toBeVisible();
    await this.selectUploadContent(ContentType.short);
    await this.clickCloseIcon();
    await expect(this.page.getByText("Draft").first()).toBeVisible();
  }
  async openChannelSettingsMenu({tab}) {
    await this.channelSettingBtn.click();
    await this.page.locator(settingMenuTab(tab)).click();
  }
  async addAndRemoveShortSectionFeature() {
    await this.addSectionsBtn.click();
    await this.shortSectionTxt.click();
    await this.shortThreeDotIcon.click();
    await this.removeSectionBtn.click();
    await expect(this.shortSectionTitle).toBeHidden();
  }
  async addAndRemovePlaylistSection() {
    await this.addSectionsBtn.click();
    await this.singlePlaylistBtn.click();
    await this.kidPlaylistName.click();
    await this.threeDotKidSection.click();
    await this.removeSectionBtn.click();
    await expect(this.kidSectionTitle).toBeHidden();
    await this.addSectionsBtn.click();
    await this.multiplePlaylistBtn.click();
    await this.page.waitForTimeout(Timer.SM);
    await this.fillInfo({
      selector: this.searchTxt,
      contentText: "dhsjhsj",
    });
    await expect(this.page.getByText("No search results")).toBeVisible();
    await this.closeAddPlaylistSectionBtn.click();
    await this.addSectionsBtn.click();
    await this.multiplePlaylistBtn.click();
    await this.fillInfo({
      selector: this.multiplePlaylistName,
      contentText: "Nice playlist",
    });
    // await this.gotItBtn.click();
    await this.selectAllBtn.click();
    await this.addMultiplePlaylistBtn.click();
    await this.threeDotMultiplePlaylist.click();
    await this.removeSectionBtn.click();
    await expect(this.multiplePlaylistTxt).toBeHidden();
  }
  async openChannelFePage() {
    await this.addMessagesBtn.click();
  }
  async sendMessagesToLiveChat({message, page}) {
    await page.locator(inputLiveChat).fill(message);
    // await page.inputLiveChat.fill(message);
    await page.waitForTimeout(Timer.SS);
    await page.locator(sendMessagesBtn).click();
    await page.waitForTimeout(Timer.SS);
    await expect(page.getByText(message)).toBeVisible();
  }
  async turnOnOffLiveChat() {
    await this.enableLiveChat.click();
    await expect(this.page.getByText(messages.MessagesOffLiveChat)).toBeVisible();
    await this.enableLiveChat.click();
    await expect(this.page.locator(inputLiveChat)).toBeVisible();
  }

  async verifyNoPermission({
    content,
    locator,
    title,
  }: {
    content: ContentType;
    locator;
    title: string;
  }) {
    await this.selectUploadContent(content);
    await this.page.waitForTimeout(Timer.SM);
    await this.verifyText({locator, title});
  }
}
