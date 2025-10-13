import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {labelMessages, urlVideo, shareButton} from "../../data/video";
const {faker} = require("@faker-js/faker");

test.describe(
  "Verify Video Detail Page When Users Are Logged In",
  {tag: ["@prod", "@alpha", "@e2e"]},
  () => {
    test(`VD001:Verify user sees Followed channel toast and dropdown with Moderate notification after clicking Follow`, async ({
      loginPage,
      videoDetailPage,
    }) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.playTestGJW);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideo,
      });
      const title = await videoDetailPage.channelName.textContent();
      await videoDetailPage.verifyNotificationWhenFollowing(`Followed ${title}`);
      await videoDetailPage.handleNotificationButton({
        notiButton: "All",
        notification: labelMessages.notificationAll,
        title: "Following",
      });
      await videoDetailPage.handleNotificationButton({
        notiButton: "Moderate",
        notification: labelMessages.notificationModerate,
        title: "Following",
      });
      await videoDetailPage.handleNotificationButton({
        notiButton: "None",
        notification: labelMessages.notificationNone,
        title: "Following",
      });
      await videoDetailPage.handleNotificationButton({
        notiButton: "Unfollow",
        notification: `Unfollowed ${title}`,
        title: "Follow",
      });
    });

    test(`VD002: Verify user can rent video`, async ({loginPage, videoDetailPage, moviePage}) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.playTestGJW);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideoPremium,
      });
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifySeeMovie();
      await videoDetailPage.verifyButtonRen();
      const title = await videoDetailPage.titleMovieDetail.textContent();
      const priceRent = await videoDetailPage.priceRent.textContent();
      const Price = priceRent.replace("HD ", "");
      await videoDetailPage.verifyDialogRent({
        title: title,
        price: Price,
      });
    });

    test(`VD003: Verify user can buy video`, async ({loginPage, videoDetailPage}) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.twNormalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToPremiumContent,
      });
      const title = await videoDetailPage.channelName.textContent();
      await videoDetailPage.verifySubscribeVisibility({
        title: "Become a subscriber",
        price: "$4.99",
      });
    });

    test(`VD004: Verify user can share video`, async ({loginPage, videoDetailPage}) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.twNormalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideo,
      });
      await videoDetailPage.clickOnShareBtn({
        share: videoDetailPage.shareBtn,
      });
      await videoDetailPage.copyVideo();
      await videoDetailPage.verifyShareItem({
        shareBtn: shareButton.facebook,
      });
      await videoDetailPage.verifyShareItem({
        shareBtn: shareButton.line,
      });
      await videoDetailPage.verifyShareItem({
        shareBtn: shareButton.twitter,
      });
      await videoDetailPage.copyVideo();
    });
    test(`VD005: Verify that the loop/shuffle/sort  button is added to Regular Playlist`, async ({
      loginPage,
      videoDetailPage,
      moviePage,
    }) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.twNormalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkPlaylist,
      });
      await moviePage.verifyAdsMovieTV();
      // await videoDetailPage.playVideoPlaylist();
      await videoDetailPage.verifyPlaylistLoop({
        playlistItem: "loop",
      });
      await videoDetailPage.verifyShufflePlayList({
        playlistItem: "shuffle",
      });
      await videoDetailPage.verifySortPlayList();
      await videoDetailPage.clickOnShareBtn({
        share: videoDetailPage.sharePlayList,
      });
      await videoDetailPage.clickOnCloseBtn();
      await videoDetailPage.verifyPlaylistToggle({
        playlistItem: "close",
      });
    });
    test(`VD006: Verify user can like & comment video`, async ({
      loginPage,
      videoDetailPage,
      moviePage,
      studioPage,
    }) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.twNormalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinktwNormalUser,
      });
      await videoDetailPage.likeVideo();
      const comment = faker.lorem.sentence(10);
      await videoDetailPage.addComment(comment);
      await videoDetailPage.likeCommentVideo();
      await videoDetailPage.editCommentVideo({
        comment: comment + "auto",
        optionEdit: "edit",
      });
      await videoDetailPage.pinCommentVideo({
        comment: comment + "auto",
        pinOption: "pin",
        unpinOption: "unpin",
      }),
        await videoDetailPage.clickOptionThreeDot({
          option: "unpin",
        });
      await videoDetailPage.removeCommentVideo({
        comment: comment + "auto",
        deleteOption: "delete",
      });
      await moviePage.verifyMenuOption({
        option: "Sign out",
      });
      await videoDetailPage.loginAccount({loginPage}, loginData.enNormalUser1);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinktwNormalUser,
      });
      await videoDetailPage.addComment(comment);
      await moviePage.verifyMenuOption({
        option: "Sign out",
      });
      await videoDetailPage.loginAccount({loginPage}, loginData.twNormalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinktwNormalUser,
      });
      await videoDetailPage.hideCommentVideo({
        notification: labelMessages.notificationHide,
      });
      await moviePage.verifyMenuOption({
        option: "Creator studio",
      });
      await studioPage.gotItBtn.click();
      await studioPage.gotItBtn.click();
      await studioPage.openSideBarMenu({
        menu: "community",
      });
      await videoDetailPage.clickXHiddenUser.click();
    });

    test(`VD007: Verify user can save & report video`, async ({loginPage, videoDetailPage}) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.playUserAcc3);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideo,
      });
      await videoDetailPage.saveVideo({
        notification: labelMessages.notificationSave,
      });
      await videoDetailPage.unSaveVideo({
        notification: labelMessages.deleteNoticeSave,
      });
      await videoDetailPage.reportVideo();
    });

    test(`VD008: Verify Video Detail Page Loads Correctly with URL Slug and ID`, async ({
      loginPage,
      videoDetailPage,
    }) => {
      await videoDetailPage.loginAccount({loginPage}, loginData.twUser11);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideoPremium,
      });
      await videoDetailPage.verifyUrlFormat();
    });
  },
);
