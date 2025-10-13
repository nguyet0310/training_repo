import test from "@lib/BaseTest";
import {loginData} from "../../data/login";

test(
  "Video list - 1564: Verify that when a user navigates to a video list, they will see a rent/buy label.",
  {tag: ["@Smoke", "@vm2"]},
  async ({mePage, loginPage, moviePage}) => {
    await moviePage.loginAccount({loginPage}, loginData.mediumUser);
    await mePage.verifySomeLabelsInVideoList();
    await mePage.gotoContentDetail();
    await mePage.verifyContentDetailPage();
  },
);
