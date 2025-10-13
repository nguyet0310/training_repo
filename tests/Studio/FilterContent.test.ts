import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {LeftMenu, Visibility, FilterResults, FilterVisibility} from "@lib/HelperAction";

test.describe("studio", {tag: ["@prod", "@Smoke", "@studio"]}, () => {
  test.beforeEach(async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.renewPremiumPlan);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
  });

  //please check account before running these cases
  test(`GJWSTUDIO-T78, GJWSTUDIO-T79, GJWSTUDIO-T80, GJWSTUDIO-T81. Verify User can filter video`, async ({
    filterContentPage,
  }) => {
    //Filter Public content
    await filterContentPage.filterContent({
      visibility: Visibility.public,
      visibilityFilter: FilterVisibility.public,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.public);
    await filterContentPage.closeFilterModal();

    //Filter private content
    await filterContentPage.filterContent({
      visibility: Visibility.private,
      visibilityFilter: FilterVisibility.private,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.private);
    await filterContentPage.closeFilterModal();

    //Filter Unlisted content
    await filterContentPage.filterContent({
      visibility: Visibility.unlisted,
      visibilityFilter: FilterVisibility.unlisted,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
    await filterContentPage.closeFilterModal();

    //Filter Draft content
    await filterContentPage.filterContent({
      visibility: Visibility.draft,
      visibilityFilter: FilterVisibility.draft,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.draft);
  });

  test(`GJWSTUDIO-T109, GJWSTUDIO-T110, GJWSTUDIO-T111. Verify User can filter short`, async ({
    filterContentPage,
    studioPage,
  }) => {
    await studioPage.clickOnOptionBtn({option: "Shorts"});
    //Filter Public content
    await filterContentPage.filterContent({
      visibility: Visibility.public,
      visibilityFilter: FilterVisibility.public,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.public);
    await filterContentPage.closeFilterModal();

    //Filter private content
    await filterContentPage.filterContent({
      visibility: Visibility.private,
      visibilityFilter: FilterVisibility.private,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
    await filterContentPage.closeFilterModal();

    //Filter Unlisted content
    await filterContentPage.filterContent({
      visibility: Visibility.unlisted,
      visibilityFilter: FilterVisibility.unlisted,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.unlisted);
    await filterContentPage.closeFilterModal();

    //Filter Draft content
    await filterContentPage.filterContent({
      visibility: Visibility.draft,
      visibilityFilter: FilterVisibility.draft,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.draft);
  });

  test(`GJWSTUDIO-T201, GJWSTUDIO-T202, GJWSTUDIO-T203, GJWSTUDIO-T204. Verify User can filter articles`, async ({
    filterContentPage,
    studioPage,
  }) => {
    await studioPage.clickOnOptionBtn({option: "Articles"});
    //Filter Public content
    await filterContentPage.filterContent({
      visibility: Visibility.public,
      visibilityFilter: FilterVisibility.public,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.public);
    await filterContentPage.closeFilterModal();

    //Filter Private content
    await filterContentPage.filterContent({
      visibility: Visibility.private,
      visibilityFilter: FilterVisibility.private,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
    await filterContentPage.closeFilterModal();

    //Filter Unlisted content
    await filterContentPage.filterContent({
      visibility: Visibility.unlisted,
      visibilityFilter: FilterVisibility.unlisted,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
    await filterContentPage.closeFilterModal();

    //Filter Draft content
    await filterContentPage.filterContent({
      visibility: Visibility.draft,
      visibilityFilter: FilterVisibility.draft,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
  });

  test(`GJWSTUDIO-T143, GJWSTUDIO-T144, GJWSTUDIO-T145,  GJWSTUDIO-T146. Verify User can filter Live Streams`, async ({
    filterContentPage,
    studioPage,
  }) => {
    await studioPage.clickOnOptionBtn({option: "Live Streams"});
    //Filter Public content
    await filterContentPage.filterContent({
      visibility: Visibility.public,
      visibilityFilter: FilterVisibility.public,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.public);
    await filterContentPage.closeFilterModal();

    //Filter Unlisted content
    await filterContentPage.filterContent({
      visibility: Visibility.unlisted,
      visibilityFilter: FilterVisibility.unlisted,
    });
    await filterContentPage.closeFilterModal();

    //Filter Private content
    await filterContentPage.filterContent({
      visibility: Visibility.private,
      visibilityFilter: FilterVisibility.private,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
  });

  test(`GJWSTUDIO-T179, GJWSTUDIO-T180, GJWSTUDIO-T181, GJWSTUDIO-T182. Verify User can filter Premieres`, async ({
    filterContentPage,
    studioPage,
  }) => {
    await studioPage.clickOnOptionBtn({option: "Premieres"});
    //Filter Public content
    await filterContentPage.filterContent({
      visibility: Visibility.public,
      visibilityFilter: FilterVisibility.public,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.public);
    await filterContentPage.closeFilterModal();

    //Filter Unlisted content
    await filterContentPage.filterContent({
      visibility: Visibility.unlisted,
      visibilityFilter: FilterVisibility.unlisted,
    });
    await filterContentPage.verifyNoFilterResults({
      message: FilterResults.noResult,
    });
    await filterContentPage.closeFilterModal();

    //Filter Private content
    await filterContentPage.filterContent({
      visibility: Visibility.private,
      visibilityFilter: FilterVisibility.private,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.private);
    await filterContentPage.closeFilterModal();

    //Filter Draft content
    await filterContentPage.filterContent({
      visibility: Visibility.draft,
      visibilityFilter: FilterVisibility.draft,
    });
    await filterContentPage.verifyVisibilityFilterResults(Visibility.draft);
    await filterContentPage.closeFilterModal();
  });
});
