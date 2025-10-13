import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {text} from "@lib/HelperAction";

test.describe("Studio Channel Test", {tag: ["@prod", "@Smoke", "@studio"]}, () => {
  test("GJWSTUDIO-T806 - Verify Channel DashBoard", async ({
    channelDashBoardPage,
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.mediumUser);
    await channelDashBoardPage.verifyLatestVideos();
    await studioPage.navigateToStudio();
    await channelDashBoardPage.verifyEarnOnGanJing();
    await channelDashBoardPage.verifyLatestComments();
    await channelDashBoardPage.verifyContentPerformances();
  });

  test("GJWSTUDIO-T814 - Verify latest videos, comments section with acc has no videos and comments", async ({
    channelDashBoardPage,
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.searchAcc);
    await channelDashBoardPage.verifyLatestCommentsIsHidden();
    await channelDashBoardPage.verifyUserHasNoVideos();
  });

  test("GJWSTUDIO-T809 - Verify User can open ads banner from channel dash board", async ({
    channelDashBoardPage,
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.mediumUser);
    await channelDashBoardPage.openAds();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.hashtag,
    });
  });

  test("GJWSTUDIO-T826, T830 - Verify User can open new creator and gjw stories channel from channel dash board", async ({
    channelDashBoardPage,
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.mediumUser);
    await channelDashBoardPage.openNewCreator();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.channel,
    });

    await studioPage.navigateToStudio();
    await channelDashBoardPage.openGjwStories();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.channel,
    });
    await channelDashBoardPage.verifyGjwStories();

    await studioPage.navigateToStudio();
    await channelDashBoardPage.gjwStoriesLogo.click();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.channel,
    });
    await channelDashBoardPage.verifyGjwStories();
  });

  test("GJWSTUDIO-T829, T828 Verify User can open new creator after clicking followers number", async ({
    channelDashBoardPage,
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.mediumUser);
    await studioPage.navigateToStudio();
    await channelDashBoardPage.followersNumber.click();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.channel,
    });
    await channelDashBoardPage.verifyGjwStories();
    await channelDashBoardPage.openContentDetail();
    await channelDashBoardPage.verifyNewTabIsOpened({
      text: text.new,
    });
  });
});
