import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
const {faker} = require("@faker-js/faker");
import {ContentPost} from "@lib/HelperAction";
import {labelMessages} from "../../data/Studio";
import {messages} from "../../data/group";
import {channelTabs, AvatarMenu} from "../../data/channel";
import {leftSidebarGroup, buttons, visibilityGroup, groupTabs} from "../../data/group";

const apiWaitUrl = "**/channel/**";

test.describe("web FE: My Channel", {tag: ["@prod", "@alpha", "@e2e"]}, () => {
  test(`Verify Login Users Can Edit A Collection`, async ({
    loginPage,
    myChannelPage,
    collectionPage,
  }) => {
    // await test.step(`Navigate to Application`, async () => {
    //   await loginPage.navigateToURL();
    // });

    await loginPage.login({
      username: loginData.userTw1.email,
      password: loginData.userTw1.password,
    });

    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.clickOnATab({tabName: channelTabs.collections});
    await myChannelPage.openCollectionPage({urlPart: "channel"});
    await collectionPage.editACollection({collectionDescription: faker.lorem.sentence()});
  });

  test(`GFE-T2764, GFE-T2766, GFE-T2816, GFE-T2819, GFE-T2820, GFE-T2822 - Verify auto-generated post that was created when the group was created`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.enNormalUser1);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    const groupName = faker.lorem.sentence(4);
    const description = faker.lorem.sentence(12);
    await myChannelPage.fillGroupDetail({
      name: groupName,
      description: description,
    });
    await myChannelPage.verifyInfoCreateGroup({
      name: groupName,
      description: description,
      message: messages.privacyGroup,
      privacy: "Private",
      visibility: [visibilityGroup.visible, visibilityGroup.hidden],
      button: [buttons.cancel, buttons.create],
    });
    await myChannelPage.clickCreateBtn();
    const ownerName = await myChannelPage.getActualUser();
    await myChannelPage.verifyUserCreateGroup({
      title: `${ownerName} created the group ${groupName}`,
    });
    await myChannelPage.verifyLabelOwner({
      title: "Owner",
    });
  });

  test(`GFE-T2762, GFE-T2815, GFE-T2816, GFE-T2818, GFE-T2819, GFE-T2820, GFE-T2821, GFE-T2822 - Verify can create group on Group tab`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createGroup();
    const lengthName = 102;
    const lengthDes = 502;
    const groupName = faker.string.alpha({length: lengthName});
    const descriptionGroup = faker.string.alpha({length: lengthDes});
    const expectGroupName = groupName.slice(0, 100);
    const expectDescription = descriptionGroup.slice(0, 500);
    await myChannelPage.verifyFillInfo({
      lengthName,
      lengthDes,
      name: groupName,
      description: descriptionGroup,
    });
    await myChannelPage.uploadPhotoGroup();
    await myChannelPage.clickSaveAvatarGroupBtn();
    await myChannelPage.verifyInfoCreateGroup({
      name: expectGroupName,
      description: expectDescription,
      message: messages.privacyGroup,
      privacy: "Private",
      visibility: [visibilityGroup.visible, visibilityGroup.hidden],
      button: [buttons.cancel, buttons.create],
    });
    await myChannelPage.clickCreateBtn();
    await myChannelPage.createBtn.waitFor({state: "detached"});
    await myChannelPage.verifyText({
      locator: myChannelPage.notificationCollection,
      title: messages.createSuccessful,
    });
  });

  test(`GFE-T2824, GFE-T2825 - Verify group information cancel edit on the Group popup`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.editGroupBtn.click();
    await myChannelPage.closeEditBtn.click();
    await myChannelPage.editGroupBtn.click();
    const groupName = faker.lorem.sentence(4);
    await myChannelPage.fillGroupDetail({
      name: groupName,
      description: faker.lorem.sentence(12),
    });
    await myChannelPage.cancelBtn.click();
    await myChannelPage.verifyLeaveEditGroup({
      locator: myChannelPage.leaveEdit,
      title: messages.messageCancelCreate,
      button: [buttons.cancel, buttons.leave],
    });
    await myChannelPage.leaveBtn.click();
  });

  test(`GFE-T2817 - Verify group information can be edited on the Group popup`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.editGroupBtn.click();
    const groupName = faker.lorem.sentence(4);
    await myChannelPage.fillGroupDetail({
      name: groupName,
      description: faker.lorem.sentence(12),
    });
    await myChannelPage.uploadPhotoGroup();
    await myChannelPage.clickSaveAvatarGroupBtn();
    await myChannelPage.saveBtn.click();
    await myChannelPage.saveBtn.waitFor({state: "detached"});
  });

  test(`GFE-T2823 - Verify can 'Cancel' create group on Group tab`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNomalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createGroup();
    const lengthName = 1;
    const groupName = faker.string.alpha({length: lengthName});
    await myChannelPage.verifyFillInfo({
      lengthName,
      name: groupName,
      description: faker.lorem.sentence(12),
      locator: myChannelPage.errorCharacter,
      title: labelMessages.errorMessage,
    });
    await myChannelPage.clickCancelBtn();
    await myChannelPage.verifyText({
      locator: myChannelPage.cancelGroup,
      title: messages.messageCancelCreate,
    });
    await myChannelPage.cancelConfirmBtn.click();
    await myChannelPage.clickCancelBtn();
    await myChannelPage.leaveBtn.click();
  });

  test(`GFE-T2848, GFE-T2768 - Verify Login Users can add a new post, edit this post -> delete this post`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.normalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: faker.lorem.sentence(10),
    });
    await myChannelPage.editAndVerifyPost({
      verifiedInput: faker.lorem.sentence(12),
    });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2763, GFE-T2765, GFE-T2766, GFE-T2767 - Display interactive elements in every post as below`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.normalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: faker.lorem.sentence(10),
    });
    await myChannelPage.watchAndInteractPost({
      comment: faker.lorem.sentence(10),
    });
    const viewCount = await myChannelPage.getViewCount();
    await myChannelPage.verifyInteractPost({view: `${viewCount}`});
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add a new video post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postVideo",
      verifiedInput: faker.lorem.sentence(10),
      contentType: ContentPost.video,
    });
    await myChannelPage.waitContentPost();
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add a new short post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser3);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postShort",
      verifiedInput: faker.lorem.sentence(10),
      contentType: ContentPost.short,
    });
    await myChannelPage.waitContentPost();
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add a new photo post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postPhoto",
      verifiedInput: faker.lorem.sentence(10),
      contentType: ContentPost.photo,
    });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add multiple new photos post`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postMultiplePhoto",
      verifiedInput: faker.lorem.sentence(10),
      contentType: ContentPost.photo,
    });
    await myChannelPage.waitContentPost();
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add a new sticker post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      postContent: "postStick",
      verifiedInput: faker.lorem.sentence(10),
      stickLabel: "Free",
    });
    await myChannelPage.deleteAndVerifyPost();
  });

  // need to change account (already have group) because poll post limit is 5/month
  test(`GFE-T2768 - Verify can add a new poll post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    const rawQuestion = faker.lorem.sentence(10);
    const question = rawQuestion.endsWith(".") ? rawQuestion.slice(0, -1) : rawQuestion;
    const generateOptions = (count: number) =>
      Array.from({length: count}, () => faker.lorem.sentence(4));
    await myChannelPage.createPost({
      postContent: "postPoll",
      question: `${question}?`,
      options: generateOptions(3),
      contentType: ContentPost.photo,
    });
    await myChannelPage.waitContentPost();
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2768 - Verify can add a new Wallpaper post`, async ({loginPage, myChannelPage}) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.createPost({
      verifiedInput: faker.lorem.sentence(10),
      postContent: "postWallpaper",
    });
    await myChannelPage.deleteAndVerifyPost();
  });

  //Don't change the accounts in this case and don't use these accounts to create new groups.
  test.skip(`Verify both owner and member can add a new post`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playTestGJW);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.viewGroup();
    const postOwner = faker.lorem.sentence(10);
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: postOwner,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postOwner,
    });
    await myChannelPage.verifyLabelOwner({
      title: "Owner",
    });
    await myChannelPage.avatarLeft();
    await myChannelPage.verifyPost({
      verifiedInput: postOwner,
    });
    await myChannelPage.deleteAndVerifyPost();
    await myChannelPage.verifyAvatarOptions({
      option: AvatarMenu.signOut,
    });
    await myChannelPage.loginMyChannel({loginPage}, loginData.playTestGJW2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.viewGroupJoin();
    const postMember = faker.lorem.sentence(10);
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: postMember,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postMember,
    });
    await myChannelPage.avatarLeft();
    await myChannelPage.verifyPost({
      verifiedInput: postMember,
    });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2914, GFE-T2916 - Verify 'Leave group' dropdown option`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.viewGroupJoin();
    await myChannelPage.openSideBarMenu({option: groupTabs.member});
    await myChannelPage.verifyLeaveGroup({
      option: "Leave group",
      locator: myChannelPage.leaveText,
      title: labelMessages.LeaveGroupMessage,
    });
    await myChannelPage.clickCancelBtn();
  });

  test(`1569, 1573, 1585: Verify some buttons in playlist, user can expand playlist`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.mediumUser);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiWaitUrl,
    });
    await myChannelPage.clickMoreMenu();
    await myChannelPage.openMenu({option: channelTabs.playlists});
    await myChannelPage.openPlaylistFE();
    await myChannelPage.verifySomeButtonInPlaylist();
    await myChannelPage.expandPlaylist();
  });
});
