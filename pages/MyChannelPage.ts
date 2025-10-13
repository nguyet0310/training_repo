import {Page, BrowserContext, Locator, expect} from "@playwright/test";
import {WebActions} from "@lib/WebActions";
import {testConfig} from "../testConfig";
import {BasePage} from "./BasePage";
import {Timer, ContentPost, ButtonContentPost, contentWithInput} from "@lib/HelperAction";
import {channelTabs, InviteMenu, AvatarMenu, Collection} from "../data/channel";
import {messages, groupTabs, buttons} from "../data/group";
const selection = (text) => `//span[normalize-space()='${text}']`;

let webActions: WebActions;

const VIDEO_UPLOAD_INPUT_SELECTOR = `div[role='presentation'] input[type='file']`;
const THUMB_UPLOAD_INPUT_SELECTOR = `div#post-editor input[type='file']`;
const avatarGroupInput = `(//input[@type='file'])[2]`;

const CONTENT_SELECTION = (contentType) => {
  return `//button[@data-testid='${contentType}']`;
};
const selectOptionMenu = (option) => {
  return `//button[@title='${option}'] | //span[not(//button[@title='${option}'])][normalize-space(text())="${option}"]`;
};
const labelText = (title) => {
  return `//div[contains(text(),'${title}')]`;
};
const menuOption = (title) => {
  return `//li[normalize-space()='${title}']`;
};
const menuText = (title) => {
  return `//div[contains(@class,'slbMenuWrap')]//span[.='${title}']`;
};
const buttonHeader = (option) => {
  return `//button[@title='${option}']`;
};
const optionMenuGroupDetail = (option) => {
  return `//button[@id='${option}']`;
};
const optionPhotoGroup = (index) => {
  return `(//div[contains(@class, 'react-photo-album')]//img)[${index}]`;
};
const menuShareOption = (option) => {
  return `//button[@aria-label="${option}"]`;
};
const postGroupOption = (option) => {
  return `(//div[contains(@class,'postBlock_group_name')][normalize-space(.)='${option}'])[1]`;
};
const contentText = (title: string) => {
  return `//p[contains(normalize-space(), "${title}")]`;
};
const pageOption = (option) => {
  return `//a[normalize-space()='${option}']`;
};
const titleOption = (title) => {
  return `//h3[contains(text(),'${title}')]`;
};
const optionTab = (title) => {
  return `//span[contains(text(),'${title}')]`;
};
const channelName = (title) => {
  return `//h4[normalize-space()='${title}']`;
};
const messageText = (title) => {
  return `//div[text()="${title}"]`;
};

export class MyChannelPage extends BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly PROFILE_BUTTON: Locator;
  readonly MYCHANNEL_MENU: Locator;
  readonly COLLECTION_THREEDOT: Locator;
  readonly COLLECTION_THREE_DOT_MENU: Locator;
  readonly COLLECTION_HEADER: Locator;
  readonly titleCollection: Locator;
  readonly viewGroupBtn: Locator;
  readonly editInputBtn: Locator;
  readonly inputPost: Locator;
  readonly savePostBtn: Locator;
  readonly avtPost: Locator;
  readonly titlePost: Locator;
  readonly postBody: Locator;
  readonly postMenuBtn: Locator;
  readonly editPostBtn: Locator;
  readonly deletePostBtn: Locator;
  readonly deletePostBtnConfirm: Locator;
  readonly createAGroup: Locator;
  readonly inputGroupName: Locator;
  readonly descriptionInput: Locator;
  readonly createBtn: Locator;
  readonly channelName: Locator;
  readonly groupTitle: Locator;
  readonly titleCreatePost: Locator;
  readonly likePost: Locator;
  readonly commentPost: Locator;
  readonly sendBtn: Locator;
  readonly likeCount: Locator;
  readonly commentCount: Locator;
  readonly viewPost: Locator;
  readonly stickPost: Locator;
  readonly selectionStick: Locator;
  readonly selectionStickLabel: Locator;
  readonly questionPost: Locator;
  readonly addQuestion: Locator;
  readonly optionAnswer: Locator;
  readonly clickAllow: Locator;
  readonly allowManyAnswer: Locator;
  readonly submitPoll: Locator;
  readonly clickSelectWallpaper: Locator;
  readonly selectionWallpaper: Locator;
  readonly imgGroup: Locator;
  readonly changeImgGroup: Locator;
  readonly privacyGroup: Locator;
  readonly clickVisibility: Locator;
  readonly errorCharacter: Locator;
  readonly cancelBtn: Locator;
  readonly viewGroupJoinBtn: Locator;
  readonly labelOwner: Locator;
  readonly myAvatarOption: Locator;
  readonly avatarLeftBar: Locator;
  readonly leaveText: Locator;
  readonly clickSpaceLeave: Locator;
  readonly playlistBtn: Locator;
  readonly playlistName: Locator;
  readonly loopBtn: Locator;
  readonly playAllBtn: Locator;
  readonly shuffleBtn: Locator;
  readonly closePlaylistBtn: Locator;
  readonly playlistTop: Locator;
  readonly groupNavBarAvatar: Locator;
  readonly navGroup: Locator;
  readonly collapseBtn: Locator;
  readonly nameChannel: Locator;
  readonly listGroupsManage: Locator;
  readonly ShowMoreGroupManageBtn: Locator;
  readonly ShowMoreGroupJoinedBtn: Locator;
  readonly signInForm: Locator;
  readonly closeSignInFormBtn: Locator;
  currentPostInput: string = "";
  readonly moreButton: Locator;
  readonly viewFullPlaylist: Locator;
  readonly postLatestActivityTitle: Locator;
  readonly hidePost: Locator;
  readonly shareBtn: Locator;
  readonly titleManagedGroup: Locator;
  readonly inviteBtn: Locator;
  readonly inviteDropdownList: Locator;
  readonly shareDialog: Locator;
  readonly dialogShare: Locator;
  readonly closeBtn: Locator;
  readonly nameGroup: Locator;
  readonly joinedBtn: Locator;
  readonly avatarGroup: Locator;
  readonly groupCollections: Locator;
  readonly nameGroupCollections: Locator;
  readonly nameCollection: Locator;
  readonly titlePlayList: Locator;
  readonly nextCollections: Locator;
  readonly notificationCollection: Locator;
  readonly namePlayList: Locator;
  readonly copyLink: Locator;
  readonly buttonCopied: Locator;
  readonly titleCollectionOption: Locator;
  readonly visibilityPost: Locator;
  readonly visibilityPostGroup: Locator;
  readonly selectionGroups: Locator;
  readonly clickGroup: Locator;
  readonly groupNameLocator: Locator;
  readonly timePostContent: Locator;
  readonly altPostBody: Locator;
  readonly groupName: Locator;
  readonly leaveBtn: Locator;
  readonly joinGroupBtn: Locator;
  readonly pendingBtn: Locator;
  readonly approveBtn: Locator;
  readonly memberRequestTitle: Locator;
  readonly clickMemberRequest: Locator;
  readonly groupNameOnTopBar: Locator;
  readonly clickChooseGroup: Locator;
  readonly inviteButton: Locator;
  readonly inputChannelName: Locator;
  readonly clickInvite: Locator;
  readonly InviteCard: Locator;
  readonly clickDeclineConfirm: Locator;
  readonly inviteWithLink: Locator;
  readonly clickSavePhoto: Locator;
  readonly editGroupBtn: Locator;
  readonly saveBtn: Locator;
  readonly cancelGroup: Locator;
  readonly cancelConfirmBtn: Locator;
  readonly leaveGroupBtn: Locator;
  readonly acceptBtn: Locator;
  readonly privacyValue: Locator;
  readonly channelInvited: Locator;
  readonly pendingInvite: Locator;
  readonly leaveEdit: Locator;
  readonly closeEditBtn: Locator;

  // menu options for single article
  private threeDotArticleBtn: Locator;
  private menuShare: Locator;
  private menuSetCollectionThumbnail: Locator;
  private menuSaveToOtherCollection: Locator;
  private menuRemoveFromCollection: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.page = page;
    this.context = context;
    this.PROFILE_BUTTON = page.getByTestId(`profile-avatar`);
    this.MYCHANNEL_MENU = page.getByRole("link").filter({hasText: "My Channel"});
    this.COLLECTION_THREEDOT = page.locator(".playlist_block_container div.pm-menuWrapper");
    this.COLLECTION_THREE_DOT_MENU = page.getByTestId("menu-edit");
    this.COLLECTION_HEADER = page.getByRole("heading");
    this.titleCollection = page.locator("div.contentBlock:nth-child(1) h2");
    this.viewGroupBtn = page.locator("(//button[@title='View Group'])");
    this.editInputBtn = page.locator("//div[contains(@class,'DesktopEditor_edtInput')]");
    this.inputPost = page.locator("//div[contains(@class,'ql-editor')]");
    this.savePostBtn = page.locator("//button[contains(@class,'btn-basic btn-contained')]");
    this.avtPost = page.locator("//div[@class='post-author-info']");
    this.titlePost = page.locator("//div[@class='post-title']");
    this.postBody = page.locator("div.absolute:nth-child(1) div.post-body");
    this.postMenuBtn = page.locator("(//button[contains(@class,'postMenuBtn')])[1]");
    this.editPostBtn = page.locator(selection("Edit Post"));
    this.deletePostBtn = page.locator(selection("Delete post"));
    this.deletePostBtnConfirm = page.locator("//button[@title='Delete']");
    this.createAGroup = page.locator("//span[normalize-space()='Create a group']");
    this.inputGroupName = page.locator("//input[@name='group_name']");
    this.descriptionInput = page.locator("div.createGroupDesc textarea");
    this.createBtn = page.locator("//span[normalize-space()='Create']");
    this.channelName = page.locator("//span[@class='channel-name']");
    this.groupTitle = page.locator("//span[@class='group-name']");
    this.titleCreatePost = page.locator("//div[@class='create-group-desc']");
    this.likePost = page.locator("div.post-action-button div.relative");
    this.commentPost = page.locator("textarea#cmtTxtInput");
    this.sendBtn = page.locator("//button[@title='Send']");
    this.likeCount = page.locator(".post-action-button:nth-child(1) span");
    this.commentCount = page.locator(".post-action-button:nth-child(2) span");
    this.viewPost = page.locator("div.items-center div.font-medium");
    this.stickPost = page.locator("//div[@class='tpe-buttons']");
    this.selectionStick = page.locator("//div[contains(@class,'PostStickerPanel')]//img");
    this.selectionStickLabel = page.locator("//li[contains(@class,'stickerItem')]");
    this.questionPost = page.locator("div.title textarea");
    this.addQuestion = page.locator("//button[normalize-space()='Add option']");
    this.optionAnswer = page.locator("//input[@type='text']");
    this.clickAllow = page.locator("//div[@id='join-now-button']");
    this.allowManyAnswer = page.locator("//input[@role='none']");
    this.submitPoll = page.locator("//input[@value='true']");
    this.clickSelectWallpaper = page.locator(
      "//div[contains(@class,'tooltip_h_right')]//button[contains(@class,'btn-icon')]",
    );
    this.nextCollections = page.locator(
      `//div[contains(@class, 'GroupCollectionSlider')]//*[name()="svg" and contains(@class, 'GroupCollectionSlider_rightArrow')]`,
    );
    this.shareDialog = page.locator(`//div[contains(@class, 'shareDialog')]`);
    this.closeBtn = page.locator(
      `(//div[@id='signin-wrapper']/div/span)[1] | //div[contains(@class, 'ShareLink') and contains(@class, 'closeMe')] | //div[starts-with(@id, 'dialog_')]//div[starts-with(@class, 'SaveToPopup_header')]//button`,
    );
    this.inviteBtn = page.locator(
      `(//li[contains(@class, 'actionButton')]//button//span[text()='Invite'])[1] |//button[@title='Invite']`,
    );
    this.nameCollection = page.locator(
      `//div[contains(@class, 'collectionPage')]//h2[@data-testid='collection-title']`,
    );
    this.groupCollections = page.locator(
      `//div[contains(@class, 'GroupCollectionSlider')]//div[contains(@class, 'ShareCollectionPreview_shared_collection')]//a`,
    );
    this.buttonCopied = page.locator(
      `//div[contains(@class, 'ShareLink')]//button[contains(@title, 'COPIED')][@disabled]`,
    );
    this.selectionWallpaper = page.locator("//div[@data-html2canvas-ignore='true']");
    this.imgGroup = page.locator("div.dialog_paper div.relative img");
    this.changeImgGroup = page.locator("div.avatarUploader div.uploadBtn");
    this.privacyGroup = page.locator("div.slbDisabled div.slbItem");
    this.clickVisibility = page.locator("(//div[contains(@class,'SelectBox_itemWrap')])[2]");
    this.errorCharacter = page.locator("//small[contains(@class,'CreateGroupPopup')]");
    this.cancelBtn = page.locator("(//span[normalize-space()='Cancel'])[1]");
    this.viewGroupJoinBtn = page.locator("div.my_group div.contentBlock:nth-child(1) button");
    this.labelOwner = page.locator(
      "(//div[contains(@class,'post-header')]//div[contains(@class,'GroupOwner')])[1]",
    );
    this.nameGroupCollections = page.locator(
      `//div[contains(@class, 'GroupCollectionSlider')]//div[contains(@class, 'ShareCollectionPreview_playlist_name')]`,
    );
    this.joinedBtn = page.locator(`//button[@id='joined'] |
  //button[contains(@title, 'Joined')]`);
    this.nameGroup = page.locator(`//div[contains(@class, 'GroupTopBar_gName')]//div[@title]`);
    this.navGroup = page.locator(`//nav[contains(@class, 'groupNavBar')]`);
    this.myAvatarOption = page.locator("div.navIcon");
    this.avatarLeftBar = page.locator("//a[contains(@class,'GroupNavBar_userInfo')]");
    this.leaveText = page.locator("div#headlessui-portal-root p");
    this.clickSpaceLeave = page.locator("(//div[contains(@class,'groupMembers_rightCol')])[2]");
    this.playlistBtn = page.locator("//span[contains(text(),'Playlists')]");
    this.playlistName = page.locator("//h2[contains(text(),'Tit Mít')]");
    this.loopBtn = page.locator("//div[@data-testid='playlist-loop']");
    this.playAllBtn = page.locator("//span[contains(text(),'Play All')]");
    this.shuffleBtn = page.locator("//div[@data-testid='playlist-shuffle']");
    this.closePlaylistBtn = page.locator(
      "//div[contains(@class,'PlaylistWidget_controlBtns')]//span",
    );
    this.playlistTop = page.locator("//*[contains(@class,'PlaylistWidget_top')]");
    this.groupNavBarAvatar = page.locator(
      "//div[starts-with(@class, 'GroupNavBar_avatar')]/following-sibling::span",
    );
    this.ShowMoreGroupJoinedBtn = page.locator(
      `//div[contains(text(), "Groups you've joined")]/following::button[.//text()[contains(., "Show more")]]`,
    );
    this.inviteDropdownList = page.locator(
      `//div[contains(@class, 'dropdown_dropdownListContainer')] | (//div[contains(@id, 'headlessui-portal-root')]//div[contains(@class, 'InviteDropdownMenu')])[1]`,
    );
    (this.notificationCollection = page.locator(
      `(//div[contains(@class, 'toastNotification')] | //div[contains(@class,'PostEditor_content')])[1]`,
    )),
      (this.collapseBtn = page.locator("//button[contains(@class, 'collapseHandle')]"));
    this.nameChannel = page.locator(`//span[@data-testid="profile-email"]/preceding-sibling::span`);
    this.listGroupsManage = page.locator(
      `//div[contains(text(), 'Groups you manage')]/following-sibling::ul[contains(@class, 'GroupList_groupList')]//li[not(contains(@class, 'GroupList_showMore'))]`,
    );
    this.ShowMoreGroupManageBtn = page.locator(
      `(//div[contains(text(), "Groups you manage")]/following::div[contains(., "Show more")])[1]`,
    );
    this.titlePlayList = page.locator(`//div[contains(@class, 'playlist_infos')]//h1`);
    this.namePlayList = page.locator(`//div[contains(@class, 'playlist_infos')]//h2`);
    this.signInForm = page.locator(`form.newSignInForm div.signin-start`);
    this.closeSignInFormBtn = page.locator(`//span[@class='inline-block']`);
    this.moreButton = page.locator("//button[@title='More']");
    this.viewFullPlaylist = page.locator(
      "//h2[contains(text(),'Tit Mít')]/ancestor::div[contains(@class, 'playlist_playlist_container')]//span[contains(text(),'View Full Playlist')]",
    );
    this.postLatestActivityTitle = page.locator(
      `(//div[@class='post-author-info']//div[contains(@class, 'post-latest-activity-title')])[1]`,
    );
    this.hidePost = page.locator(`//span[@data-testid='menu-hide-post']`);
    this.shareBtn = page.locator(
      `//button[@title='Share'] | (//li[contains(@class, 'actionButton')]//button//span[text()='Share'])[1]`,
    );
    this.titlePost = page.locator(
      "(//div[@class='post-title'] | //div[@class='post-latest-activity-title'])[1]",
    );
    this.dialogShare = page.locator(
      `//div[contains(@id, 'shareDialog')]//div[@class='dialog_paper']//div[contains(@class, 'shareDialog')]`,
    );
    this.titleManagedGroup = page.locator(
      `//li[contains(@class, 'MyGroups_groupListItem')]//h3[contains(@class, 'GroupListItemContent')]`,
    );
    this.avatarGroup = page.locator(`//div[contains(@class, 'AvatarUploader')]`);
    this.titleCollectionOption = page.locator(
      `//div[contains(@class, 'GroupCollectionSlider')]//div[contains(@class, 'ShareCollectionPreview_shared_collection')]//p`,
    );
    this.copyLink = page.locator(`//button[@title="Copy link"]`);
    this.visibilityPost = page.locator(`//button[contains(@class,'post_dropdownTrigger')]`);
    this.visibilityPostGroup = page.locator(`//button[contains(@class,'dropdown_hasSubs')]`);
    this.selectionGroups = page.locator(
      `(//ul[@class='dropdown-list'])[2]//li[@class='dropdown-list-item']//button`,
    );
    this.clickGroup = page.locator(`//a[contains(@class,'postBlock_hasGroupName')]`);
    this.timePostContent = page.locator(`(//div[contains(@class,'postBlock_group_time')])[1]`);
    this.groupNameLocator = page.locator(`(//div[contains(@class,'postBlock_group_name')])[1]`);
    this.altPostBody = page.locator(".create-group-desc");
    this.groupName = page.locator("(//div[contains(@class,'postBlock_group_name')])[1]");
    this.leaveBtn = page.locator("(//button[@title='Leave'])[1]");
    this.joinGroupBtn = page.locator(`(//button[@title='Join Group'])[1]`);
    this.pendingBtn = page.locator(`(//button[@title='Pending'])[1]`);
    this.approveBtn = page.locator(`(//button[@title='Approve'])[1]`);
    this.memberRequestTitle = page.locator(`(//h3[contains(@class,'groupMembers_secTitle')])[1]`);
    this.clickMemberRequest = page.locator(`(//div[contains(@class,'groupMembers_memInfos')])[1]`);
    this.groupNameOnTopBar = page.locator(`(//div[contains(@class,'GroupTopBar_gName')])[2]`);
    this.clickChooseGroup = page.locator(`(//a[contains(@class,'GroupItem_groupItem')])[1]`);
    this.inviteButton = page.locator(`//button[@title='Invite']`);
    this.inputChannelName = page.locator(`//input[@name='channelName']`);
    this.clickInvite = page.locator(
      `//button[contains(@class,'CreateGroupInvite_inviteUserToGroupBtn')]`,
    );
    this.InviteCard = page.locator(
      `(//div[contains(@class,'GroupInvitationCard_invitationItem')])[1]`,
    );
    this.clickDeclineConfirm = page.locator(
      `//button[contains(@class,'DeclineInviteEmail_leaveBtn')]`,
    );
    this.inviteWithLink = page.locator(
      "//span[normalize-space()='Invite with link'] | (//div[contains(@class,'InviteDropdownMenu_subtitleWrapClass')])[1]",
    );
    this.clickSavePhoto = page.locator(`//span[normalize-space()='SAVE']`);
    this.editGroupBtn = page.locator(`//button[contains(@class,'GroupHomeContent_edit')]`);
    this.saveBtn = page.locator(`//span[normalize-space()='Save']`);
    this.cancelGroup = page.locator(`(//div[@aria-label='alert content'])[1]`);
    this.cancelConfirmBtn = page.locator(
      `//button[contains(@class,'btn-text ConfirmDiscard_cancelBtn')]`,
    );
    this.leaveGroupBtn = page.locator(
      `//div[@class='dialog_content']//span[normalize-space()='Leave group']`,
    );
    this.acceptBtn = page.locator(`Accept All`);
    this.privacyValue = page.locator(`We value your privacy`);
    this.channelInvited = page.locator(`(//a[contains(@class,'groupMembers_memName')])[1]`);
    this.pendingInvite = page.locator(`(//h3[contains(@class,'groupMembers_secTitle')])[1]`);
    this.leaveEdit = page.locator(`//div[@aria-label='alert content']`);
    this.closeEditBtn = page.locator(`(//button[contains(@class,'CreateGroupPopup_closeBtn')])[1]`);

    // menu options for single article
    this.threeDotArticleBtn = page.locator("(//div[@class='pm-menuWrapper'])[1]//button");
    this.menuShare = page.getByTestId("menu-share");
    this.menuSetCollectionThumbnail = page.getByTestId("menu-set-as-collection-thumbnail");
    this.menuSaveToOtherCollection = page.getByTestId("menu-save-to-another-collection");
    this.menuRemoveFromCollection = page.locator(`//span[normalize-space()='Leave group']`);
  }

  listGroups(option: string) {
    return this.page.locator(
      `//div[contains(text(), '${option}')]/following-sibling::ul[contains(@class, 'GroupList_groupList')]//li[not(contains(@class, 'GroupList_showMore'))]//div[contains(@class, 'groupName')]`,
    );
  }
  async expandMeMenu({menu, url}: {menu?: string; url?: string}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.PROFILE_BUTTON.click();
    if (menu) {
      this.MYCHANNEL_MENU.click();
    }
    if (url) {
      await this.page.waitForURL(url);
    }
  }

  async navigateToMyChannelPage(): Promise<void> {
    await this.page.goto("/");
  }

  async clickOnATab({tabName}): Promise<void> {
    await this.page
      .getByRole("listitem")
      .filter({has: this.page.getByRole("button", {name: tabName})})
      .click();
  }

  async openCollectionMenu({menu}): Promise<void> {
    await this.COLLECTION_THREEDOT.click();
    if (menu) {
      await this.COLLECTION_THREE_DOT_MENU.click();
    }
  }

  async editCollection({collectionName}): Promise<void> {
    await this.page
      .getByRole("listitem")
      .filter({has: this.page.getByRole("button", {name: collectionName})})
      .click();
  }

  async openCollectionPage({urlPart}): Promise<void> {
    await this.page.waitForTimeout(Timer.SM);
    await this.titleCollection.click();
    if (urlPart) {
      await expect(this.page).toHaveURL(new RegExp(urlPart));
    }
  }

  async clickButtonCopy(): Promise<void> {
    await this.copyLink.click();
    await expect(this.buttonCopied).toBeVisible();
  }
  async verifyNewCollectionIsAddAtCollectionsTab(collectionName: string): Promise<boolean> {
    await this.page.waitForTimeout(Timer.S);
    return await this.page.getByTitle(collectionName).first().isVisible();
  }

  async loginMyChannel({loginPage}, accountData) {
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

  async verifyAvatarOptions({option}) {
    await this.myAvatarOption.click();
    await this.page.locator(menuOption(option)).click();
  }
  async openSideBarMenu({option}) {
    await this.page.locator(menuOption(option)).click();
  }
  async verifyText({locator, title}) {
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(title);
  }

  async clickMoreMenu() {
    await this.moreButton.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async openMenu({option}) {
    await this.page.locator(selectOptionMenu(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyLeaveGroup({option, locator, title}) {
    await this.clickSpaceLeave.click();
    await this.page.locator(menuOption(option)).click();
    await this.verifyText({locator, title});
  }

  async selectContent(contentType: ContentPost): Promise<void> {
    if (contentType === ContentPost.video || contentType === ContentPost.short) {
      await this.page.locator(CONTENT_SELECTION(ButtonContentPost.video)).click();
      const contentPath =
        contentType === ContentPost.video ? testConfig.videoPath : testConfig.shortPath;

      await this.uploadContent(VIDEO_UPLOAD_INPUT_SELECTOR, contentPath);
    } else if (contentType === ContentPost.photo) {
      await this.uploadContent(THUMB_UPLOAD_INPUT_SELECTOR, testConfig.thumbnailPath[0]);
    }
  }

  async uploadMorePhoto(): Promise<void> {
    await this.uploadContent(THUMB_UPLOAD_INPUT_SELECTOR, testConfig.thumbnailPath[1]);
  }

  async viewGroup(): Promise<void> {
    await this.clickOnATab({tabName: "Groups (Beta)"});
    await this.viewGroupBtn.first().click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async viewGroupJoin(): Promise<void> {
    await this.viewGroupJoinBtn.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(Timer.SS);
    await this.viewGroupJoinBtn.first().click();
  }

  async fillInputPost({verifiedInput}): Promise<void> {
    await this.inputPost.fill(verifiedInput);
  }
  async clickSaveBtn(): Promise<void> {
    await this.savePostBtn.click();
    await this.page.waitForTimeout(Timer.SM);
  }
  async clickSaveAvatarGroupBtn(): Promise<void> {
    await this.clickSavePhoto.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async waitContentPost(): Promise<void> {
    await this.page.waitForTimeout(Timer.M);
    await expect(this.avtPost.first()).toBeVisible();
    await expect(this.postBody.first()).toBeVisible();
  }
  async verifyPost({verifiedInput}): Promise<void> {
    await expect(this.avtPost.first()).toBeVisible();
    await expect(this.titlePost.first()).toBeVisible();
    await expect(this.postBody.first()).toBeVisible();
    await expect(this.postBody.first()).toContainText(verifiedInput);
    await this.page.waitForTimeout(Timer.SS);
  }

  async selectPostOption({
    verifiedInput,
    postContent,
    contentType,
    stickLabel,
    question,
    options,
  }: {
    verifiedInput?: string;
    postContent;
    contentType?: ContentPost;
    stickLabel?: string;
    question?: string;
    options?: string[];
  }): Promise<void> {
    const postHandlers: Record<string, () => Promise<void>> = {
      postWallpaper: () => this.changeWallpaper(),
      postVideo: () => this.selectContent(contentType),
      postShort: () => this.selectContent(contentType),
      postPhoto: () => this.selectContent(contentType),
      postStick: () => this.uploadStick(stickLabel),
      postMultiplePhoto: async () => {
        await this.selectContent(contentType);
        await this.uploadMorePhoto();
      },
      postPoll: async () => {
        await this.uploadPollPost({question, options});
        await this.selectContent(contentType);
      },
    };
    if (contentWithInput.includes(postContent!)) {
      await this.fillInputPost({verifiedInput});
    }
    if (postHandlers[postContent!]) {
      await postHandlers[postContent!]();
    }
  }

  async createPost({
    verifiedInput,
    postContent,
    contentType,
    stickLabel,
    question,
    options,
  }: {
    verifiedInput?: string;
    postContent;
    contentType?: ContentPost;
    stickLabel?: string;
    question?: string;
    options?: string[];
  }): Promise<void> {
    await this.editInputBtn.click();
    await this.selectPostOption({
      verifiedInput,
      postContent,
      contentType,
      stickLabel,
      question,
      options,
    });

    await this.clickSaveBtn();
    await this.notificationCollection.waitFor({state: "detached"});
    const titlePost = await this.postBody.allTextContents();
    if (!titlePost.includes(verifiedInput)) {
      await this.page.reload();
    }
  }

  async editAndVerifyPost({verifiedInput}): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.postMenuBtn.click();
    await expect(this.hidePost).toBeVisible();
    await this.editPostBtn.click();
    await this.fillInputPost({verifiedInput});
    await this.clickSaveBtn();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyPost({verifiedInput});
    this.currentPostInput = verifiedInput;
  }

  async deleteAndVerifyPost(): Promise<void> {
    await this.deletePost();
    const count = await this.postBody.count();
    if (count === 0) {
      await expect(this.titlePost).not.toBeVisible();
      await expect(this.postBody).not.toBeVisible();
    } else {
      const allPosts = await this.postBody.all();
      for (const post of allPosts) {
        const textContent = (await post.textContent())?.trim();
        const hasImage = await post.locator("img").count();
        const hasVideo = await post.locator("video").count();
        const hasContent = !!textContent || hasImage > 0 || hasVideo > 0;
        expect(hasContent).toBe(true);
      }
    }
  }

  async deletePost(): Promise<void> {
    await this.page.waitForTimeout(Timer.SS);
    await this.postMenuBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.deletePostBtn.click();
    await this.deletePostBtnConfirm.click();
    await this.page.waitForTimeout(Timer.SM);
  }

  async createGroup(): Promise<void> {
    await expect(this.createAGroup).toBeVisible();
    await this.createAGroup.click();
  }
  async fillGroupDetail({name, description}): Promise<void> {
    await this.inputGroupName.fill(name);
    await this.descriptionInput.fill(description);
    await this.page.waitForTimeout(Timer.SS);
  }
  async clickCreateBtn(): Promise<void> {
    await this.createBtn.click();
  }
  async clickCancelBtn(): Promise<void> {
    await this.cancelBtn.click();
  }

  async avatarLeft(): Promise<void> {
    await this.avatarLeftBar.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async getActualUser(): Promise<string> {
    await expect(this.channelName).toBeVisible();
    const actualUser = (await this.channelName.textContent())?.trim();
    expect(actualUser).toBeTruthy();
    return actualUser!;
  }

  async verifyUserCreateGroup({title}: {title: string}): Promise<void> {
    await expect(this.titleCreatePost).toBeVisible({timeout: Timer.SM});
    await expect(this.titleCreatePost).toHaveText(title);
    await expect(this.groupTitle).toBeVisible();
  }

  async watchAndInteractPost({comment}): Promise<void> {
    await this.postBody.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.likePost.click();
    await this.commentPost.click();
    await this.commentPost.fill(comment);
    await this.sendBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.reload();
  }

  async getViewCount(): Promise<string> {
    await expect(this.viewPost).toBeVisible();
    const viewPostCount = (await this.viewPost.textContent())?.trim();
    expect(viewPostCount).toBeTruthy();
    return viewPostCount!;
  }

  async verifyInteractPost({view}: {view: string}): Promise<void> {
    const likeCountLocator = this.likeCount;
    await expect(likeCountLocator).toBeVisible();
    const likeText = await likeCountLocator.textContent();
    const likeCountN = parseInt(likeText?.trim() || "0");
    console.log(`Like count: ${likeCountN}`);

    const CommentCountLocator = this.commentCount;
    await expect(CommentCountLocator).toBeVisible();
    const CommentText = await CommentCountLocator.textContent();
    const CommentCountN = parseInt(likeText?.trim() || "0");
    console.log(`Comment count: ${CommentCountN}`);

    await expect(this.viewPost).toBeVisible();
    await expect(this.viewPost).toHaveText(view);
  }

  async verifyLabelOwner({title}): Promise<void> {
    await expect(this.avtPost.first()).toBeVisible();
    await expect(this.labelOwner).toBeVisible();
    await expect(this.labelOwner).toHaveText(title);
  }
  async verifySigninPopupDisplay(): Promise<void> {
    await expect(this.signInForm).toBeVisible();
    await expect(this.closeSignInFormBtn).toBeVisible();
    await this.closeSignInFormBtn.click();
    await this.page.waitForTimeout(Timer.SS);
  }
  async verifyLeftMenuGroups({option, isLogIn}: {isLogIn?: boolean; option: string}) {
    if (isLogIn) {
      await this.PROFILE_BUTTON.click();
      const name = await this.nameChannel.allTextContents();
      await expect(this.groupNavBarAvatar).toBeVisible();
      await expect(this.groupNavBarAvatar).toHaveText(name);
    } else {
      await expect(this.createAGroup).toBeVisible();
      await this.createAGroup.click();
      await this.verifySigninPopupDisplay();
    }
    await expect(this.createAGroup).toBeVisible();
    await expect(this.page.locator(selectOptionMenu(option))).toBeVisible();
    await this.collapseBtn.click();
    await expect(this.navGroup).toHaveClass(/collapsed/);
    await this.collapseBtn.click();
  }
  async verifyGroupsYouMenu({groupsYou, moreBtn}) {
    await expect(this.groupNavBarAvatar).toBeVisible();
    const listItems = await groupsYou.count();
    if (listItems < 3) {
      await expect(moreBtn).not.toBeVisible();
    } else {
      await expect(groupsYou).toHaveCount(3);
      await expect(moreBtn).toBeVisible();
      await moreBtn.click();
      await this.page.waitForTimeout(Timer.SS);
      expect(await groupsYou.count()).toBeGreaterThan(3);
    }
    const randomIndex = Math.floor(Math.random() * listItems);
    const randomItem = groupsYou.nth(randomIndex);
    const title = await randomItem.innerText();
    await randomItem.click();
    await this.page.waitForTimeout(Timer.SS);
    return title;
  }

  async uploadStick(stickLabel): Promise<void> {
    await this.stickPost.click();
    await this.page.locator(menuOption(stickLabel)).click();
    await this.page.waitForTimeout(Timer.SS);

    const allSticks = await this.selectionStick.all();
    const filtered = [];
    for (const stick of allSticks) {
      const label = (await stick.getAttribute("alt")).trim();
      if (label.length > 5) {
        filtered.push(stick);
      }
    }
    const randomElement = Math.floor(Math.random() * filtered.length);
    await filtered[randomElement].click();
    await this.page.waitForTimeout(Timer.SS);

    const validStickLabel = await this.selectionStickLabel.all();
    const randomStickLabel = Math.floor(Math.random() * validStickLabel.length);
    const randomLabel = validStickLabel[randomStickLabel];
    await randomLabel.click();
  }

  async uploadPollPost({question, options}: {question: string; options: string[]}): Promise<void> {
    await this.page.locator(CONTENT_SELECTION(ButtonContentPost.poll)).click();
    await this.questionPost.fill(question);
    await this.addQuestion.click();

    const inputs = await this.optionAnswer.all();
    if (inputs.length !== options.length) {
      throw new Error(`Expected ${options.length}, found ${inputs.length}`);
    }
    for (let i = 0; i < inputs.length; i++) {
      await inputs[i].fill(options[i]);
    }

    await this.clickAllow.click();
    await this.allowManyAnswer.check();
    await this.submitPoll.check();
  }

  async changeWallpaper(): Promise<void> {
    await this.clickSelectWallpaper.click();
    await this.page.waitForTimeout(Timer.SM);
    const validWallpaper = await this.selectionWallpaper.all();
    const randomWallpaper = Math.floor(Math.random() * validWallpaper.length);
    const randomOptionWallpaper = validWallpaper[randomWallpaper];
    await randomOptionWallpaper.click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyFillInfo({
    lengthName,
    lengthDes,
    locator,
    title,
    name,
    description,
  }: {
    lengthName?: number;
    lengthDes?: number;
    locator?: Locator;
    title?: string;
    name?: string;
    description?: string;
  }): Promise<void> {
    if (lengthName === 1) {
      await this.fillGroupDetail({name, description});
      await this.verifyText({locator, title});
    } else {
      const trimmedName = name.length > 100 ? name.slice(0, 100) : name;
      const trimmedDes = description.length > 500 ? description.slice(0, 500) : description;
      await this.fillGroupDetail({
        name: trimmedName,
        description: trimmedDes,
      });
    }
  }

  async verifyInfoCreateGroup({
    name,
    description,
    message,
    privacy,
    visibility,
    button,
  }): Promise<void> {
    await expect(this.imgGroup).toBeVisible();
    await expect(this.changeImgGroup).toBeVisible();
    await expect(this.inputGroupName).toBeVisible();
    await expect(this.inputGroupName).toHaveValue(name);
    await expect(this.descriptionInput).toBeVisible();
    await expect(this.descriptionInput).toContainText(description);
    await expect(this.page.locator(messageText(message))).toBeVisible();
    await expect(this.privacyGroup).toHaveAttribute("aria-disabled", "false");
    await expect(this.privacyGroup).toContainText(privacy);
    await this.clickVisibility.click();
    const detailsToCheck = [
      ...visibility.map((option) => ({locator: menuText(option), text: option})),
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

  async verifyLeaveEditGroup({locator, title, button}): Promise<void> {
    await this.verifyText({locator, title});
    const detailsToCheck = [
      ...button.map((option) => ({locator: buttonHeader(option), text: option})),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator).first();

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
  }

  async clickShareIcon({items}: {items: string[]}) {
    for (const item of items) {
      const shareButtonLocator = this.page.locator(menuShareOption(item));
      const newPage = await this.handleMultipleWindows(shareButtonLocator);
      let expectedTitle = item;
      await this.page.waitForLoadState("networkidle");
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
  async openPlaylistFE() {
    await this.viewFullPlaylist.click();
    await this.playAllBtn.click();
  }
  async verifySomeButtonInPlaylist() {
    await expect(this.loopBtn).toBeVisible();
    await expect(this.shuffleBtn).toBeVisible();
  }
  async expandPlaylist() {
    await this.closePlaylistBtn.click();
    await expect(this.playlistTop).toBeVisible();
    await this.closePlaylistBtn.click();
    await expect(this.playlistTop).toBeHidden();
  }
  async verifyPostLatestActivities({groupPost, inputPost}) {
    await this.page.waitForTimeout(Timer.SS);
    const titlePost = await this.postBody.allTextContents();
    if (!titlePost.includes(inputPost)) {
      await this.page.reload();
    }
    await this.PROFILE_BUTTON.click();
    await this.page.waitForTimeout(Timer.SM);
    const names = await this.nameChannel.allTextContents();
    await this.page.waitForTimeout(Timer.SM);
    const actualText = await this.postLatestActivityTitle.first().innerText();
    expect(actualText).toContain(`${names[0]} posted in ${groupPost}`);
    await this.PROFILE_BUTTON.click();
  }
  async clickOnShareBtn({share}): Promise<void> {
    await expect(share).toBeVisible();
    await share.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(Timer.SS);
    await share.click();
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.dialogShare).toBeVisible();
  }
  async clickCloseIcon(): Promise<void> {
    await expect(this.closeBtn).toBeVisible();
    await this.closeBtn.click();
  }
  async clickOnJoinedBtn() {
    await expect(this.joinedBtn).toBeVisible();
    await this.joinedBtn.click();
  }
  async clickOnInviteBtn() {
    await this.page.waitForTimeout(Timer.SS);
    await expect(this.inviteBtn).toBeVisible();
    await this.inviteBtn.click();
    await expect(this.inviteDropdownList).toBeVisible();
    await this.inviteWithLink.click();
    await expect(this.shareBtn).toBeVisible();
  }
  async verifyGroupPageNavigation() {
    const ItemsManagedGroup = await this.titleManagedGroup.count();
    const randomIndex = Math.floor(Math.random() * ItemsManagedGroup);
    const randomItemManagedGroup = this.titleManagedGroup.nth(randomIndex);
    const title = await randomItemManagedGroup.innerText();
    await randomItemManagedGroup.click();
    await expect(this.nameGroup).toContainText(title);
    await this.page.waitForTimeout(Timer.SM);
    console.log;
    await expect(this.avatarGroup).toBeVisible();
  }

  async verifyGroupDetailCollection() {
    const nameGroup = await this.groupNavBarAvatar.innerText();
    await expect(this.groupCollections.first()).toBeVisible();

    await expect(this.nameGroupCollections.first()).toBeVisible();
    const test = await this.titleCollectionOption.first().textContent();
    if (test !== "Shared a Playlist") {
      await this.nextCollections.click();
    }
    const nameCollection = await this.nameGroupCollections.first().innerText();
    await this.nameGroupCollections.first().click();
    await expect(this.titlePlayList).toContainText(nameCollection);
    await expect(this.namePlayList).toContainText(nameGroup);
  }

  async verifyGroupDetailPhoto({option, index}) {
    await expect(this.page.locator(optionMenuGroupDetail(option))).toBeVisible();
    await this.page.locator(optionMenuGroupDetail(option)).click();
    await expect(this.page.locator(optionPhotoGroup(index))).toBeVisible();
  }

  async createPostAndEditVisibility({verifiedInput, postContent}): Promise<void> {
    await this.editInputBtn.click();
    await this.selectPostOption({
      verifiedInput,
      postContent,
    });
    await expect(this.visibilityPost).toBeVisible();
    await this.visibilityPost.click();
    await this.visibilityPostGroup.click();
    await this.page.waitForTimeout(Timer.SS);
    const validGroup = await this.selectionGroups.all();
    const randomGroupIndex = Math.floor(Math.random() * validGroup.length);
    const randomGroup = validGroup[randomGroupIndex];

    await this.page.waitForTimeout(Timer.SS);
    await randomGroup.click();
    await this.clickSaveBtn();
    await this.notificationCollection.waitFor({state: "detached"});
    const titlePost = await this.postBody.allTextContents();
    if (!titlePost.includes(verifiedInput)) {
      await this.page.reload();
    }
  }

  async verifyPostOnGroup({verifiedInput}): Promise<void> {
    await this.postBody.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.clickGroup.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.verifyPost({verifiedInput});
  }

  async verifyInforPost({option, button}): Promise<void> {
    await expect(this.page.locator(postGroupOption(option).trim())).toBeVisible();
    await expect(this.timePostContent).toBeVisible();
    await this.verifyPostMenu({button});
  }

  async verifyPostMenu({button}): Promise<void> {
    await this.postMenuBtn.click();
    const detailsToCheck = [
      ...button.map((option) => ({locator: selection(option), text: option})),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
  }

  async verifyEditContentNotVisibility({verifiedInput, title}): Promise<void> {
    await this.editPostBtn.click();
    await expect(this.page.locator(selection(title))).toBeVisible();
    await expect(this.visibilityPost).toHaveClass(/disabled/);
    await this.fillInputPost({verifiedInput});
    await this.clickSaveBtn();
  }

  async selectPage({title}): Promise<void> {
    await this.page.locator(selection(title)).first().click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyNoPost({verifiedInput}): Promise<void> {
    const postCount = await this.postBody.count();
    if (postCount > 0) {
      await expect(this.postBody.first()).not.toContainText(verifiedInput);
    } else {
      await expect(this.altPostBody.first()).not.toContainText(verifiedInput);
    }
  }

  async createPostAndCannotEditVisibility({verifiedInput, postContent}): Promise<void> {
    await this.editInputBtn.click();
    await this.selectPostOption({
      verifiedInput,
      postContent,
    });
    await expect(this.visibilityPost).toHaveClass(/disabled/);
    await this.clickSaveBtn();
    await this.notificationCollection.waitFor({state: "detached"});
    const titlePost = await this.postBody.allTextContents();
    if (!titlePost.includes(verifiedInput)) {
      await this.page.reload();
    }
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyNoPostOnGroup({
    verifiedInput,
    moreBtn,
    title,
  }: {
    verifiedInput: string;
    moreBtn;
    title;
  }): Promise<void> {
    const groupNameOtp = await this.groupName.textContent();
    await this.deleteAndVerifyPost();
    await this.verifyNoPost({verifiedInput});
    await this.PROFILE_BUTTON.click();
    await this.selectPage({title});
    await moreBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    const groupName = this.page.locator(labelText(groupNameOtp));
    if (!(await groupName.isVisible())) {
      await moreBtn.click();
    }
    await this.page.locator(labelText(groupNameOtp)).click();
    await this.verifyNoPost({verifiedInput});
  }

  async verifyPostOnGroupJoined({verifiedInput, moreBtn, loginPage}, accountData): Promise<void> {
    const groupNameOtp = await this.groupName.textContent();
    await this.deleteAndVerifyPost();
    await this.verifyNoPost({verifiedInput});
    await this.PROFILE_BUTTON.click();
    await this.selectPage({title: AvatarMenu.signOut});
    await this.loginMyChannel({loginPage}, accountData);
    await this.PROFILE_BUTTON.click();
    await this.selectPage({title: channelTabs.group});
    await moreBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.locator(labelText(groupNameOtp)).click();
    await this.verifyPost({verifiedInput});
  }

  async verifyPendingButton(): Promise<void> {
    await expect(this.pendingBtn).toBeVisible();
    await expect(this.pendingBtn).toHaveClass(/disabled/);
  }

  async verifyMembersRequests({locator, title}): Promise<void> {
    await this.verifyText({locator, title});
    await this.clickMemberRequest.click();
    await this.approveBtn.click();
  }

  async verifyLeaveGroupOnJoined({option}): Promise<void> {
    await this.joinedBtn.click();
    await this.page.locator(selection(option)).click();
    const leaveMessage = await this.leaveText.textContent();
    await expect(this.page.locator(contentText(leaveMessage))).toBeVisible();
  }

  async clickPageOption({option}): Promise<void> {
    await this.page.locator(pageOption(option)).click();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyInfoAfterLeaveGroup({title, locator, messageLeave, option}): Promise<void> {
    const groupNameOtp = await this.groupNameOnTopBar.textContent();
    await this.verifyLeaveGroupOnJoined({option});
    await this.leaveGroupBtn.click();
    const titlePage = await this.page.title();
    expect(titlePage).toContain(title);
    const fullMessage = `${messageLeave} ${groupNameOtp}`;
    await this.verifyText({locator, title: fullMessage});
    await this.page.waitForTimeout(Timer.SS);
    await this.PROFILE_BUTTON.click();
    await this.page.locator(pageOption(AvatarMenu.myChannel)).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.selectPage({title: channelTabs.group});
    await this.page.reload();
    await expect(this.page.locator(selection(groupNameOtp))).not.toBeVisible();
  }

  async clickDecline({option}): Promise<void> {
    await this.page.locator(buttonHeader(option)).click();
  }

  async verifyAcceptInvite({
    locator,
    title,
    button,
    option,
    titleGroupOtp,
    memberName,
  }): Promise<void> {
    await this.verifyText({locator, title});
    const detailsToCheck = [
      ...button.map((option) => ({locator: selection(option), text: option})),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element.first()).toBeVisible();
        await expect(element.first()).toContainText(text);
      }
    }
    await this.page.locator(buttonHeader(option)).first().click();
    await this.page.locator(optionTab(groupTabs.member)).click();
    await expect(this.page.locator(titleOption(titleGroupOtp))).toBeVisible();
    await expect(this.page.locator(channelName(memberName))).toBeVisible();
  }

  async uploadPhotoGroup(): Promise<void> {
    await this.uploadContent(avatarGroupInput, testConfig.thumbnailPath[0]);
  }

  async inviteMemberToGroup({option, title, locator, message}): Promise<void> {
    await this.PROFILE_BUTTON.click();
    await this.selectPage({title: channelTabs.group});
    await this.clickChooseGroup.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.inviteButton.click();
    await this.page.locator(labelText(option)).click();
    await this.inputChannelName.fill(title);
    await this.page.locator(titleOption(title)).click();
    await this.clickInvite.click();
    await this.openSideBarMenu({option: groupTabs.member});
    await this.verifyText({locator, title: message});
    await expect(this.channelInvited).toContainText(title);
  }

  async verifyInviteCard({locator, title, button}): Promise<void> {
    await this.verifyText({locator, title});
    const detailsToCheck = [
      ...button.map((option) => ({locator: selection(option), text: option})),
    ];
    for (const {locator, text, count = 1} of detailsToCheck) {
      const element = this.page.locator(locator);

      for (let i = 0; i < count; i++) {
        await expect(element).toBeVisible();
        await expect(element).toContainText(text);
      }
    }
    await this.page.waitForTimeout(Timer.SS);
  }

  async clickdDecline({option}): Promise<void> {
    await this.page.locator(buttonHeader(option)).click();
    await this.page.waitForTimeout(Timer.SS);
    await this.clickDeclineConfirm.click();
  }

  async clickOnACollection(collectionName: string): Promise<void> {
    await this.page.getByTitle(collectionName).first().click();
    await this.page.waitForTimeout(Timer.XS);
  }

  async verifyArticleBlock(articleUrl: string): Promise<void> {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify thumbnail link
    const articleLink = firstArticleBlock
      .locator(`//a[@href='${articleUrl}' and @class='thumbLink']`)
      .first();
    await expect(articleLink).toBeVisible();
    // Verify thumbnail image
    const thumbnail = articleLink.locator(`//img`).first();
    await expect(thumbnail).toBeVisible();

    // Verify content info
    const contentInfo = firstArticleBlock
      .locator(`//div[@class='contentBlockInfo contentInfo']`)
      .first();

    // Verify channel Avatar
    const channelAvatar = contentInfo
      .getByTestId("cblock-channel-avatar")
      .getByTestId("cblock-channel-avatar-img")
      .first();
    await expect(channelAvatar).toBeVisible();

    // Verify article title
    const articleTitle = contentInfo.getByTestId("cblock-title").first();
    await expect(articleTitle).toBeVisible();

    // Verify channel name
    const channelName = contentInfo.getByTestId("cblock-channel").first();
    await expect(channelName).toBeVisible();

    // Verify published time
    const publishedTime = contentInfo
      .locator(`//div[@class='text']//div[@class='metaBlock']//span[@class='time']`)
      .first();
    await expect(publishedTime).toBeVisible();
    // Verify 3 dots menu
    const threeDotMenu = contentInfo.locator(`//div[@class='pm-menuWrapper']`).first();
    await expect(threeDotMenu).toBeVisible();
    await this.page.waitForTimeout(Timer.SS);
  }

  async verifyArticleTabIsVisible() {
    const articleTab = this.page
      .locator(`//div[@class='cursor-pointer']//button[@title='Articles']`)
      .first();
    await expect(articleTab).toBeVisible();
  }

  async verifyPlayAllButtonIsNotVisible() {
    await expect(this.playAllBtn).not.toBeVisible();
  }

  async verifyMenuActionOfArticle(): Promise<void> {
    await this.scrollIntoView(this.threeDotArticleBtn);
    await this.threeDotArticleBtn.click();
    await this.menuShare.isVisible();
    await this.menuSetCollectionThumbnail.isVisible();
    await this.menuSaveToOtherCollection.isVisible();
    await this.menuRemoveFromCollection.isVisible();
  }

  async verifyWhenClickArticleThumbnail() {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify thumbnail link
    const articleLink = firstArticleBlock.locator(`//a[@class='thumbLink']`).first();
    await expect(articleLink).toBeVisible();
    // Verify thumbnail image
    const thumbnail = articleLink.locator(`//img`).first();
    await expect(thumbnail).toBeVisible();
    // Click on article link and verify url
    const targetUrl = await articleLink.getAttribute("href");
    await articleLink.click();
    await expect(this.page).toHaveURL(new RegExp(targetUrl || ""));
    await this.page.waitForTimeout(Timer.XS);
    await this.page.goBack();
  }

  async verifyWhenClickArticleTitle() {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify content info
    const contentInfo = firstArticleBlock
      .locator(`//div[@class='contentBlockInfo contentInfo']`)
      .first();

    // Verify article title
    const articleTitle = contentInfo.getByTestId("cblock-title").first();
    await expect(articleTitle).toBeVisible();
    // Click on article link and verify url
    const targetUrl = await articleTitle.getAttribute("href");
    await articleTitle.click();
    await this.page.waitForURL(targetUrl);
    await expect(this.page).toHaveURL(new RegExp(targetUrl || ""));
    await this.page.waitForTimeout(Timer.XS);
    await this.page.goBack();
  }

  async verifyWhenClickChannelAvatar() {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify content info
    const contentInfo = firstArticleBlock
      .locator(`//div[@class='contentBlockInfo contentInfo']`)
      .first();

    // Verify channel Avatar
    const channelAvatarLink = contentInfo.getByTestId("cblock-channel-avatar").first();
    const channelAvatar = channelAvatarLink.getByTestId("cblock-channel-avatar-img").first();
    await expect(channelAvatar).toBeVisible();

    // Click on Chanel link and verify url
    const targetUrl = await channelAvatarLink.getAttribute("href");
    await channelAvatarLink.click();
    await this.page.waitForURL(targetUrl);
    await expect(this.page).toHaveURL(new RegExp(targetUrl || ""));
    await this.page.waitForTimeout(Timer.SM);
    await this.page.goBack();
  }

  async verifyWhenClickChannelName() {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify content info
    const contentInfo = firstArticleBlock
      .locator(`//div[@class='contentBlockInfo contentInfo']`)
      .first();
    // Verify channel name
    const channelName = contentInfo.getByTestId("cblock-channel").first();
    await expect(channelName).toBeVisible();

    // Click on Chanel link and verify url
    const targetUrl = await channelName.getAttribute("href");
    await channelName.click();
    await this.page.waitForURL(targetUrl);
    await expect(this.page).toHaveURL(new RegExp(targetUrl || ""));
    await this.page.waitForTimeout(Timer.SM);
    await this.page.goBack();
  }

  async verifySetAsCollectionThumbnailFunction() {
    // Click on published time link and verify url
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();
    // Verify thumbnail link
    const articleLink = firstArticleBlock.locator(`//a[@class='thumbLink']`).first();
    await expect(articleLink).toBeVisible();
    // Verify thumbnail image
    const thumbnail = articleLink.locator(`//img`).first();
    const imgSrc = (await thumbnail.getAttribute("src"))?.trim();
    await articleLink.hover();
    const threeDots = firstArticleBlock.locator(`//div[@class='pm-menuWrapper']//button`).first();
    await expect(threeDots).toBeVisible();
    await threeDots.click();
    await this.menuSetCollectionThumbnail.click();

    await this.page.waitForTimeout(Timer.SM);
    await this.page.goBack();

    const collectionThumbnail = this.page
      .locator(`//div[@class='contentBlock'][1]//img[@alt='promotional banner']`)
      .first();
    const collectionImgSrc = (await collectionThumbnail.getAttribute("src"))?.trim();
    expect(imgSrc).toBe(collectionImgSrc);
  }

  async verifySaveArticleToForLaterCollection(): Promise<void> {
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();

    //get article link
    const contentInfo = firstArticleBlock
      .locator(`//div[contains(@class,'contentBlockInfo contentInfo')]`)
      .first();

    // Verify article title
    const articleTitle = contentInfo.getByTestId("cblock-title").first();
    // Click on article link and verify url
    const articleUrl = await articleTitle.getAttribute("href");

    console.log("articleUrl:", articleUrl);
    await firstArticleBlock.hover();
    const threeDots = firstArticleBlock.locator(`//div[@class='pm-menuWrapper']//button`).first();
    await expect(threeDots).toBeVisible();
    await threeDots.click();

    await this.menuSaveToOtherCollection.click();

    const forLaterCheckbox = this.page
      .getByTitle(Collection.forLater)
      .locator(`../preceding-sibling::div[1]/input`)
      .first();
    await expect(forLaterCheckbox).toBeVisible();
    await forLaterCheckbox.check();

    await this.page.waitForTimeout(Timer.SS);
    // go back
    await this.page.goBack();
    await this.page.waitForTimeout(Timer.S);

    // Click on For later collection
    const forLaterLink = this.page.locator(`//a[contains(@title,'For later')]`).first();
    await expect(forLaterLink).toBeVisible();
    await forLaterLink.click();
    await this.page.waitForTimeout(Timer.SS);
    // Click on Articles tab
    await this.page.getByTitle(channelTabs.articles).click();
    await this.page.waitForTimeout(Timer.XS);
    // Verify article is saved to For later collection
    const firstArticleBlock_v2 = this.page.locator(`//div[@class='contentBlock']`).first();
    await expect(firstArticleBlock_v2).toBeVisible();

    //get article link
    const contentInfo_v2 = firstArticleBlock_v2
      .locator(`//div[contains(@class,'contentBlockInfo contentInfo')]`)
      .first();

    // Verify article title
    const articleTitle_v2 = contentInfo_v2.getByTestId("cblock-title").first();
    // Click on article link and verify url
    const articleUrl_v2 = await articleTitle_v2.getAttribute("href");
    console.log("articleUrl_v2:", articleUrl_v2);

    // verify img src
    expect(articleUrl_v2).toBe(articleUrl);

    //remove article from For later collection
    await firstArticleBlock_v2.hover();
    await firstArticleBlock_v2.locator(`//div[@class='pm-menuWrapper']//button`).first().click();
    await this.menuRemoveFromCollection.click();
    await this.page.waitForTimeout(Timer.XS);

    // get confirm button and click
    const confirmBtn = this.page
      .locator(`//div[contains(@class, 'confirmDialog')]`)
      .getByTitle("Remove")
      .first();
    await expect(confirmBtn).toBeVisible();
    await confirmBtn.click();
    await this.page.waitForTimeout(Timer.SS);
    await this.page.goBack();
    await this.page.goBack();
  }

  async verifyRemoveArticleFromCollection(): Promise<void> {
    // Click on published time link and verify url
    const firstArticleBlock = this.page.locator(`//div[@class='vt-item contentBlock']`).first();
    await expect(firstArticleBlock).toBeVisible();

    await firstArticleBlock.hover();
    const threeDots = firstArticleBlock.locator(`//div[@class='pm-menuWrapper']//button`).first();
    await expect(threeDots).toBeVisible();
    await threeDots.click();
    await this.menuRemoveFromCollection.click();
    // get confirm button and click
    const confirmBtn = this.page
      .locator(`//div[contains(@class, 'confirmDialog')]`)
      .getByTitle("Remove")
      .first();
    await expect(confirmBtn).toBeVisible();
    await confirmBtn.click();
    await this.page.waitForTimeout(Timer.XS);
    // Verify article block is removed
    await expect(firstArticleBlock).not.toBeVisible();
    // Verify article tab is not visible
    const articleTab = this.page
      .locator(`//div[@class='cursor-pointer']//button[@title='${channelTabs.articles}']`)
      .first();
    await expect(articleTab).not.toBeVisible();
    await this.page.goBack();
  }

  async verifyAcceptPrivacy() {
    if (this.privacyValue) {
      await expect(this.privacyValue).toBeVisible();
      await this.acceptBtn.click();
    } else {
      await expect(this.privacyValue).not.toBeVisible();
    }
  }
}
