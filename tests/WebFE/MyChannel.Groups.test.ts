import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
const {faker} = require("@faker-js/faker");
import {urlVideo} from "../../data/video";
import {ContentPost} from "@lib/HelperAction";
import {labelMessages} from "../../data/Studio";
import {urlChannel, channelTabs, InviteMenu, AvatarMenu} from "../../data/channel";
import {messages, groupTabs, buttons, leftSidebarGroup} from "../../data/group";

const apiWaitUrl = "following";
const apiUrl = "**/channel/**";

test.describe("web FE", {tag: ["@prod", "@alpha", "@e2e"]}, () => {
  test(`GFE-T2723, GFE-T2724, GFE-T2725, GFE-T2726, GFE-T2727, GFE-T2728, GFE-T2729, GFE-T2786, GFE-T2814- Verify Left Sidebar Display and Behavior on Single Group Page`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser2);
    await myChannelPage.expandMeMenu({});
    const groupName = faker.lorem.sentence(4);
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.verifyLeftMenuGroups({
      option: leftSidebarGroup.myGroups,
      isLogIn: true,
    });
    await myChannelPage.verifyLeftMenuGroups({
      option: leftSidebarGroup.LatestActivities,
      isLogIn: true,
    });
    await myChannelPage.verifyGroupsYouMenu({
      groupsYou: myChannelPage.listGroups(leftSidebarGroup.groupsYouManage),
      moreBtn: myChannelPage.ShowMoreGroupManageBtn,
    });
    await myChannelPage.verifyGroupsYouMenu({
      groupsYou: myChannelPage.listGroups(leftSidebarGroup.groupJoined),
      moreBtn: myChannelPage.ShowMoreGroupJoinedBtn,
    });
    await myChannelPage.createGroup();
    await myChannelPage.fillGroupDetail({
      name: groupName,
      description: faker.lorem.sentence(12),
    });
    await myChannelPage.clickCreateBtn();
    await myChannelPage.verifyLabelOwner({
      title: "Owner",
    });
  });
  test(`GFE-T2731 - Guest Access: Verify Sidebar Options and Sign-in Prompt on Private Group Page`, async ({
    myChannelPage,
  }) => {
    await myChannelPage.goToLinkVideo({url: urlVideo.urlLinkGroupsBeta});
    await myChannelPage.verifyLeftMenuGroups({
      option: leftSidebarGroup.myGroups,
    });
    await myChannelPage.verifyLeftMenuGroups({
      option: leftSidebarGroup.LatestActivities,
    });
  });

  test(`GFE-T2732, GFE-T2733, GFE-T2735, GFE-T2736, GFE-T2737, GFE-T2739, GFE-T2740 - Verify the Latest Activity tab and its functionality`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser3);
    await myChannelPage.expandMeMenu({});
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    const inputPost = faker.lorem.sentence(10);
    const groupPost = await myChannelPage.verifyGroupsYouMenu({
      groupsYou: myChannelPage.listGroups(leftSidebarGroup.groupJoined),
      moreBtn: myChannelPage.ShowMoreGroupJoinedBtn,
    });
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: inputPost,
    });
    await myChannelPage.openMenu({option: leftSidebarGroup.LatestActivities});
    await myChannelPage.verifyPostLatestActivities({
      groupPost: groupPost,
      inputPost: inputPost,
    });
    await myChannelPage.editAndVerifyPost({
      verifiedInput: inputPost + faker.lorem.sentence(10),
    });
    await myChannelPage.deleteAndVerifyPost();

    const myGroupPost = await myChannelPage.verifyGroupsYouMenu({
      groupsYou: myChannelPage.listGroups(leftSidebarGroup.groupsYouManage),

      moreBtn: myChannelPage.ShowMoreGroupManageBtn,
    });
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: inputPost,
    });
    await myChannelPage.openMenu({option: leftSidebarGroup.LatestActivities});
    await myChannelPage.verifyPostLatestActivities({
      groupPost: myGroupPost,
      inputPost: inputPost,
    });
    await myChannelPage.editAndVerifyPost({
      verifiedInput: inputPost + faker.lorem.sentence(10),
    });
    await myChannelPage.deleteAndVerifyPost();
  });
  test(`GFE-T2742, GFE-T2743, GFE-T2744, GFE-T2745, GFE-T2746, GFE-T2747, GFE-T2748, GFE-T2749, GFE-T2753, GFE-T2754, GFE-T2755, GFE-T2756, GFE-T2757, GFE-T2758, GFE-T2803, GFE-T2804 - Verify the My Groups tab and its functionality`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser3);
    await myChannelPage.expandMeMenu({});
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.openMenu({option: leftSidebarGroup.myGroups});
    await myChannelPage.clickOnInviteBtn();
    await myChannelPage.clickOnShareBtn({
      share: myChannelPage.shareBtn,
    });
    await myChannelPage.clickCloseIcon();
    await myChannelPage.clickOnJoinedBtn();
    await myChannelPage.clickOnShareBtn({
      share: myChannelPage.shareBtn,
    });
    await myChannelPage.clickCloseIcon();
    await myChannelPage.verifyGroupPageNavigation();
    await myChannelPage.clickOnJoinedBtn();
    await myChannelPage.clickOnShareBtn({
      share: myChannelPage.shareBtn,
    });
    await myChannelPage.clickCloseIcon();
  });
  test(`GFE-T2763, GFE-T2765, GFE-T2766, GFE-T2767 - Verify the My Groups Detail tab `, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser3);
    await myChannelPage.expandMeMenu({});
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.openMenu({option: leftSidebarGroup.myGroups});
    await myChannelPage.verifyGroupPageNavigation();
    await myChannelPage.createPost({
      postContent: "postTitle",
      verifiedInput: faker.lorem.sentence(10),
    });
    await myChannelPage.watchAndInteractPost({
      comment: faker.lorem.sentence(8),
    });
    const viewCount = await myChannelPage.getViewCount();
    await myChannelPage.verifyInteractPost({view: `${viewCount}`});
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2769, GFE-T2770, GFE-T2772, GFE-T2774, GFE-T2775, GFE-T2776, GFE-T2777, GFE-T2780, GFE-T2781, GFE-T2803, GFE-T2804 - Verify correct content is displayed in Collections, Photos, and Members tabs of My Group detail page  `, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.wkNormalUser3);
    await myChannelPage.goToLinkVideo({
      url: urlVideo.urLinkGroupswkNormalUser3,
    });
    await myChannelPage.verifyGroupDetailCollection();
    await myChannelPage.goToLinkVideo({
      url: urlVideo.urLinkGroupswkNormalUser3,
    });
    await myChannelPage.createPost({
      postContent: "postPhoto",
      verifiedInput: faker.lorem.sentence(10),
      contentType: ContentPost.photo,
    });
    await myChannelPage.verifyGroupDetailPhoto({
      option: "photos",
      index: 1,
    });
    await myChannelPage.clickOnInviteBtn();
    await myChannelPage.clickOnShareBtn({
      share: myChannelPage.shareBtn,
    });
    await myChannelPage.clickButtonCopy();
    await myChannelPage.clickShareIcon({
      items: ["line", "facebook", "telegram"],
    });
    await myChannelPage.clickCloseIcon();
  });

  test(`GFE-T2826, GFE-T2827, GFE-T2828, GFE-T2829, GFE-T2830, GFE-T2831 - Group Owner: Verify that user can create a post on the Group Home page, the post visibility is fixed to 'Groups', and the post appears on both the Group and the owner's Following page.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.group});
    await myChannelPage.viewGroup();
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndCannotEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    // await myChannelPage.avatarLeft();
    // await myChannelPage.verifyPost({
    //   verifiedInput: postNew,
    // });
    // await myChannelPage.verifyPostMenu({
    //   button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    // });
    // await myChannelPage.verifyEditContentNotVisibility({
    //   verifiedInput: faker.lorem.sentence(8),
    //   title: buttons.group,
    // });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2832, GFE-T2833, GFE-T2834, GFE-T2835,GFE-T2836, GFE-T2850 - Group Owner: Verify that user has created any group, when user create post on the following, they can select a group as visibility, and the post appears on both the Following and the selected Group page.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPostOnGroup({
      verifiedInput: postNew,
    });
    await myChannelPage.editAndVerifyPost({
      verifiedInput: faker.lorem.sentence(12),
    });
    await myChannelPage.deleteAndVerifyPost();
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
  });

  test(`GFE-T2837, GFE-T2838, GFE-T2839, GFE-T2851 - Group Owner: Verify that a group post on the Following page displays group info, allows editing content but not edit group post's visibility. Shows options: Edit post, Hide post, Delete post.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    const groupName = await myChannelPage.groupNameLocator.textContent();
    await myChannelPage.verifyInforPost({
      option: groupName,
      button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    });
    await myChannelPage.verifyEditContentNotVisibility({
      verifiedInput: faker.lorem.sentence(8),
      title: buttons.group,
    });
    await myChannelPage.verifyNoPostOnGroup({
      title: channelTabs.group,
      verifiedInput: postNew,
      moreBtn: myChannelPage.ShowMoreGroupManageBtn,
    });
  });

  test(`GFE-T2840, GFE-T2841, GFE-T2842, GFE-T2843 - Group Owner: Verify that user has created any group, when user create post on channel > post, they can select a group as visibility, post not appears on channel > post but appears on selected Group page.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.post});
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    await myChannelPage.page.goBack();
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
  });

  test(`GFE-T2844, GFE-T2845, GFE-T2846, GFE-T2847, GFE-T2849 - Group Owner: Channel: Post Page: Verify that a group post on the Following page displays group info, allows editing content but not edit group post's visibility. Shows options: Edit post, Hide post, Delete post.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.post});
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    // await myChannelPage.avatarLeft();
    // const groupName = await myChannelPage.groupNameLocator.textContent();
    // await myChannelPage.verifyInforPost({
    //   option: groupName,
    //   button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    // });
    // await myChannelPage.verifyEditContentNotVisibility({
    //   verifiedInput: faker.lorem.sentence(8),
    //   title: buttons.group,
    // });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2887, GFE-T2888, GFE-T2889, GFE-T2890, GFE-T2891, GFE-T2892 - Group Member: Verify that a group member can create a post on the Group Home page, the post visibility is fixed to 'Groups', and the post appears on both the Group and the owner's Following page.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.group});
    await myChannelPage.viewGroupJoin();
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndCannotEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    // await myChannelPage.avatarLeft();
    // await myChannelPage.verifyPost({
    //   verifiedInput: postNew,
    // });
    // await myChannelPage.verifyPostMenu({
    //   button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    // });
    // await myChannelPage.verifyEditContentNotVisibility({
    //   verifiedInput: faker.lorem.sentence(8),
    //   title: buttons.group,
    // });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2893, GFE-T2894, GFE-T2895, GFE-T2896, GFE-T2909, GFE-T2911 - Group Member: Verify that a group member has created any group, when create post on the following, they can select a group as visibility, and the post appears on both the Following and the selected Group page.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPostOnGroup({
      verifiedInput: postNew,
    });
    await myChannelPage.editAndVerifyPost({
      verifiedInput: faker.lorem.sentence(12),
    });
    await myChannelPage.deleteAndVerifyPost();
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
  });

  test(`GFE-T2897, GFE-T2898, GFE-T2899, GFE-T2900, GFE-T2910, GFE-T2912 - Group Member: Verify that a group post on the Following page displays group info, allows editing content but not edit group post's visibility. Shows options: Edit post, Hide post, Delete post.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await videoDetailPage.goToLinkVideo({
      url: apiWaitUrl,
    });
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    const groupName = await myChannelPage.groupNameLocator.textContent();
    await myChannelPage.verifyInforPost({
      option: groupName,
      button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    });
    await myChannelPage.verifyEditContentNotVisibility({
      verifiedInput: faker.lorem.sentence(8),
      title: buttons.group,
    });
    await myChannelPage.verifyNoPostOnGroup({
      title: channelTabs.group,
      verifiedInput: postNew,
      moreBtn: myChannelPage.ShowMoreGroupJoinedBtn,
    });
  });

  test(`GFE-T2901, GFE-T2902, GFE-T2903, GFE-T2904 - Group Member: Verify that a group member has created any group, when create post on channel > post, they can select a group as visibility, post not appears on channel > post but appears on selected Group page.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.post});
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    await myChannelPage.page.goBack();
    await myChannelPage.verifyNoPost({
      verifiedInput: postNew,
    });
  });

  test(`GFE-T2905, GFE-T2906, GFE-T2907, GFE-T2908 - Group Member: Channel: Post Page: Verify that a group post on the Following page displays group info, allows editing content but not edit group post's visibility. Shows options: Edit post, Hide post, Delete post.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.selectPage({title: channelTabs.post});
    const postNew = faker.lorem.sentence(10);
    await myChannelPage.createPostAndEditVisibility({
      postContent: "postTitle",
      verifiedInput: postNew,
    });
    await myChannelPage.verifyPost({
      verifiedInput: postNew,
    });
    // await myChannelPage.avatarLeft();
    // const groupName = await myChannelPage.groupNameLocator.textContent();
    // await myChannelPage.verifyInforPost({
    //   option: groupName,
    //   button: [buttons.editPost, buttons.deletePost, buttons.hidePost],
    // });
    // await myChannelPage.verifyEditContentNotVisibility({
    //   verifiedInput: faker.lorem.sentence(8),
    //   title: buttons.group,
    // });
    await myChannelPage.deleteAndVerifyPost();
  });

  test(`GFE-T2784, GFE-T2785, GFE-T2877, GFE-T2919, GFE-T2920, GFE-T2921, GFE-T2922, GFE-T2923, GFE-T2924 - Verify that when logged-in user clicks 'Join group' button, a success toast is shown, the request appears in the group owner's Members requests, and button changes to an unclickable 'Pending' status.`, async ({
    loginPage,
    myChannelPage,
    videoDetailPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await videoDetailPage.goToLinkVideo({
      url: urlChannel.urlLinkToGroupChannel,
    });
    await myChannelPage.joinGroupBtn.click();
    await myChannelPage.verifyText({
      locator: myChannelPage.notificationCollection,
      title: messages.joinGroup,
    });
    await myChannelPage.verifyPendingButton();
    await myChannelPage.PROFILE_BUTTON.click();
    await myChannelPage.selectPage({title: AvatarMenu.signOut});
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.openSideBarMenu({option: groupTabs.member});
    await myChannelPage.verifyMembersRequests({
      locator: myChannelPage.memberRequestTitle,
      title: "Members requests",
    });
  });

  test(`GFE-T2914, GFE-T2916, GFE-T2917 - Verify 'Leave group' dropdown option shown when group member click 'Joined' button at right top of Group > click Cancel`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.verifyLeaveGroupOnJoined({
      option: buttons.leaveGroup,
    });
    await myChannelPage.clickCancelBtn();
  });

  test(`GFE-T2914, GFE-T2916, GFE-T2917, GFE-T2918 - Verify 'Leave group' dropdown option shown when group member click 'Joined' button at right top of Group > click Leave`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
    });
    await myChannelPage.viewGroup();
    await myChannelPage.verifyInfoAfterLeaveGroup({
      option: buttons.leaveGroup,
      title: "Gan Jing World",
      locator: myChannelPage.notificationCollection,
      messageLeave: messages.leaveGroup,
    });
  });

  test(`GFE-T2784, GFE-T2785, GFE-T2859, GFE-T2861, GFE-T2796, GFE-T2790, GFE-T2925, GFE-T2926, GFE-T2930 - Verify that an invited channel sees Invite card on Channel page, can decline the invitation, and after declining, is not added as a Group member and is redirected from the Home page.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc2);
    await myChannelPage.inviteMemberToGroup({
      option: InviteMenu.inviteGroup,
      title: "testJW04",
      locator: myChannelPage.pendingInvite,
      message: "Pending invite",
    });
    await myChannelPage.PROFILE_BUTTON.click();
    await myChannelPage.selectPage({title: AvatarMenu.signOut});
    await loginPage.SIGNIN_BUTTON.click();
    await myChannelPage.loginAccGJW({loginPage}, loginData.gjwNormalAcc);
    await loginPage.SUBMIT_SIGNIN_BUTTON.click();
    await myChannelPage.verifyInviteCard({
      locator: myChannelPage.InviteCard,
      title: messages.inviteGroup,
      button: [buttons.accept, buttons.decline],
    });
    await myChannelPage.PROFILE_BUTTON.click();
    await myChannelPage.clickPageOption({
      option: AvatarMenu.myChannel,
    });
    await myChannelPage.verifyInviteCard({
      locator: myChannelPage.InviteCard,
      title: messages.inviteGroup,
      button: [buttons.accept, buttons.decline],
    });
    await myChannelPage.clickDecline({
      option: buttons.decline,
    });
  });

  test(`GFE-T2784, GFE-T2785, GFE-T2859, GFE-T2861, GFE-T2796, GFE-T2790, GFE-T2925, GFE-T2926, GFE-T2927, GFE-T2928 - Verify that an invited channel sees Invite card on Channel page, can accept invitation, after which they become a group member and are redirected to the corresponding group details page.`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.playUserAcc3);
    await myChannelPage.inviteMemberToGroup({
      option: InviteMenu.inviteGroup,
      title: "testJW04",
      locator: myChannelPage.pendingInvite,
      message: "Pending invite",
    });
    await myChannelPage.PROFILE_BUTTON.click();
    await myChannelPage.selectPage({title: AvatarMenu.signOut});
    await loginPage.SIGNIN_BUTTON.click();
    await myChannelPage.loginAccGJW({loginPage}, loginData.gjwNormalAcc);
    await loginPage.SUBMIT_SIGNIN_BUTTON.click();
    await myChannelPage.verifyInviteCard({
      locator: myChannelPage.InviteCard,
      title: messages.inviteGroup,
      button: [buttons.accept, buttons.decline],
    });
    await myChannelPage.PROFILE_BUTTON.click();
    await myChannelPage.clickPageOption({
      option: AvatarMenu.myChannel,
    });
    await myChannelPage.verifyAcceptInvite({
      locator: myChannelPage.InviteCard,
      title: messages.inviteGroup,
      button: [buttons.accept, buttons.decline],
      option: buttons.accept,
      titleGroupOtp: "Group members",
      memberName: "testJW04",
    });
  });

  test(`GFE-T2915, GFE-T2917 - Verify 'Leave group' dropdown option > click Leave Group`, async ({
    loginPage,
    myChannelPage,
  }) => {
    await myChannelPage.loginMyChannel({loginPage}, loginData.gjwNormalAcc);
    await myChannelPage.expandMeMenu({
      menu: AvatarMenu.myChannel,
      url: apiUrl,
    });
    await myChannelPage.openMenu({option: leftSidebarGroup.Groups});
    await myChannelPage.viewGroupJoin();
    await myChannelPage.openSideBarMenu({option: groupTabs.member});
    await myChannelPage.verifyLeaveGroup({
      option: "Leave group",
      locator: myChannelPage.leaveText,
      title: labelMessages.LeaveGroupMessage,
    });
    await myChannelPage.leaveGroupBtn.click();
  });
});
