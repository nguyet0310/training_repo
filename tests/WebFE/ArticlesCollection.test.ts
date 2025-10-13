import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {expect} from "@playwright/test";
import {url} from "data/url";
import {faker, ur} from "@faker-js/faker";
import {Timer} from "@lib/HelperAction";

test.describe(
  "Verify Channel Articles Collection Tests",
  {tag: ["@prod", "@alpha", "@Smoke"]},
  () => {
    test.only(`GFE-T2654, GFE-T2655, GFE-T2656, GFE-T2657, GFE-T2658, GFE-T2659, GFE-T2660, GFE-T2661, GFE-T2662, GFE-T2663, GFE-T2664, GFE-T2665  - Verify Articles Collection UI`, async ({
      myChannelPage,
      articlePage,
      loginPage,
      collectionPage,
    }) => {
      await test.step(`Navigate to Application and login`, async () => {
        await loginPage.navigateToURL();
        await loginPage.login({
          username: loginData.userTw1.email,
          password: loginData.userTw1.password,
        });
      });
      await loginPage.page.goto(url.articleUrl);
      await loginPage.page.waitForURL(url.articleUrl);
      await articlePage.page.waitForTimeout(1000);

      await articlePage.clickOnSaveButton();

      await test.step(`Verify pop up show default collection`, async () => {
        const result = await articlePage.verifySaveToPopUpIsShown();
        expect(result).toBeTruthy();
        const isDefault = await articlePage.verifyUserCanNotChangeDefaultVisibility();
        expect(isDefault).toBeTruthy();
      });

      await articlePage.page.waitForTimeout(Timer.SS);

      await test.step(`Verify user can click on add new collection button`, async () => {
        await articlePage.verifyUserCanClickNewCollectionButton();
      });

      // newCollectionName
      const newCollectionName = faker.string.alpha({length: 8});

      await test.step(`Verify button only active when name and visibility are provided`, async () => {
        expect(await articlePage.verifyButtonIsDisable()).toBeTruthy();
        await articlePage.fillCollectionName(newCollectionName);
        expect(await articlePage.verifyButtonIsDisable()).toBeFalsy();
      });

      await test.step(`Click create button and verify new collection is created and save to popup reappear `, async () => {
        await articlePage.clickCreateButton();
        expect(await articlePage.verifyNewCollectionIsCreated(newCollectionName)).toBeTruthy();
        expect(await articlePage.verifySaveToPopUpIsShown()).toBeTruthy();
      });

      // Close popup Click Collection tab in My Channel and verify new collection is added
      await test.step(`Close popup Click Collection tab in My Channel and verify new collection is added`, async () => {
        await articlePage.closePopUp();
        await myChannelPage.expandMeMenu({menu: "My Channel", url: "**/channel/**"});
        await myChannelPage.clickOnATab({tabName: "Collections"});
        expect(
          await myChannelPage.verifyNewCollectionIsAddAtCollectionsTab(newCollectionName),
        ).toBeTruthy();
      });

      //click to first collection
      await test.step(`Click to first collection and verify article is saved`, async () => {
        await myChannelPage.clickOnATab({tabName: "Collections"});
        await myChannelPage.clickOnACollection(newCollectionName);
      });

      // verify Article Tab is shown
      await myChannelPage.verifyArticleTabIsVisible();

      await myChannelPage.verifyPlayAllButtonIsNotVisible();

      await myChannelPage.verifyMenuActionOfArticle();

      // Test Case 2305: Verify article UI
      await test.step(`Verify article UI`, async () => {
        await myChannelPage.verifyArticleBlock(url.articleUrl);
      });

      await myChannelPage.verifyWhenClickArticleThumbnail();
      await myChannelPage.verifyWhenClickArticleTitle();

      await myChannelPage.verifyWhenClickChannelAvatar();
      await myChannelPage.verifyWhenClickChannelName();

      await myChannelPage.verifySaveArticleToForLaterCollection();

      await test.step(`Test Case 2311: Verify that 'Set as collection thumbnail' option works well`, async () => {
        await myChannelPage.clickOnACollection(newCollectionName);
        await myChannelPage.verifySetAsCollectionThumbnailFunction();
      });

      await test.step(`Test Case 2313: Verify that 'Remove from collection' option works well`, async () => {
        await myChannelPage.clickOnACollection(newCollectionName);
        await myChannelPage.verifyRemoveArticleFromCollection();
      });

      await collectionPage.deleteFirstCollection();
    });
  },
);
