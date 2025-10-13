import test from "@lib/BaseTest";
import {urlVideo} from "../../data/video";

test.describe(
  "Verify Video Detail Page When Users Are Not Logged In",
  {tag: ["@prod", "@alpha", "@e2e"]},
  () => {
    test(`VD001: Verify Sign In Dialoge Will Display if Non Login Users Click Save/Report/Follow`, async ({
      videoDetailPage,
    }) => {
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideo,
      });
      await videoDetailPage.verifyShowSignInPopup();
      await videoDetailPage.clickOnShareBtn({
        share: videoDetailPage.shareBtn,
      });
      await videoDetailPage.verifyShareScreen();
    });
    test(`VD002: Verify Sign In Dialoge Will Display if Non Login Users Click Subscribe`, async ({
      videoDetailPage,
    }) => {
      await videoDetailPage.goToLinkVideo({url: urlVideo.urlLinkToPremiumContent});
      await videoDetailPage.clickOnSubscribeBtn();
      await videoDetailPage.verifySigninPopupDisplay();
    });

    test(`VD003: Verify Sign In Dialoge Will Display if Non Login Users Click Rent`, async ({
      videoDetailPage,
      moviePage,
    }) => {
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideoPremium,
      });
      await moviePage.verifyGJWSaleOff();
      await videoDetailPage.verifyButtonRen();
      await videoDetailPage.buttonRent.click();
      await videoDetailPage.verifySigninPopupDisplay();
    });
    test(`VD004: Verify guest can like & comment video`, async ({videoDetailPage}) => {
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urlLinkToVideo,
      });
      await videoDetailPage.likeVideo();
    });
  },
);
