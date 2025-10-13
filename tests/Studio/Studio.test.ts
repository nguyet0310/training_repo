import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {
  ContentType,
  LeftMenu,
  ContentDetails,
  Visibility,
  Content,
  LeftMenuDetail,
  ContentTitle,
  Button,
  characters,
  text,
  Timer,
} from "@lib/HelperAction";
const {faker} = require("@faker-js/faker");
import {messages, labelMessages} from "../../data/Studio";
import {commonData} from "../../data/common";


test.describe("studio", {tag: ["@e2e", "@prod", "@studio"]}, () => {
  const testData = [{contentType: ContentType.video}];

  testData.forEach(({contentType}) => {
    test(
      `GJWSTUDIO-T83-Verify Studio can upload ${contentType}`,
      {tag: ["@parallel"]},
      async ({studioPage, loginPage}) => {
        await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW);
        await studioPage.openSideBarMenu({
          menu: LeftMenu.content,
        });
        await studioPage.selectUploadContent(contentType);

        await studioPage.fillContentDetail({
          title: faker.lorem.sentence(8),
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLang,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
        await studioPage.deleteAllContent();
      },
    );
  });

  testData.forEach(({contentType}) => {
    test(`Verify can update content ${contentType}`, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.selectUploadContent(contentType);

      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.clickOnEditBtn();
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(15),
        description: faker.lorem.sentence(30),
      });
      await studioPage.handleContentButton({contentType: "other" as ContentType});
      await studioPage.verifyText({
        locator: studioPage.notification,
        title: messages.VIDEO,
      });
      await studioPage.clickOnBackChannel();
      await studioPage.deleteAllContent();
    });
  });
  // Article
  test(
    `GJWSTUDIO-T194-Verify Studio Can Create an Article`,
    {tag: ["@parallel"]},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.jwNormalAcc);

      const titleArticle = faker.lorem.sentence(8);
      const descriptionArticleContent = faker.lorem.sentence(18);
      const descriptionArticle = faker.lorem.sentence();
      await studioPage.selectUploadContent(ContentType.article);
      const articleData = {
        title: titleArticle,
        articleContent: descriptionArticleContent,
        description: descriptionArticle,
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
      };

      await studioPage.fillArticleContent({
        ...articleData,
        uploadThumbnail: true,
      });
      await studioPage.verifyArticleDetail({
        ...articleData,
        button: ["Preview", "Update", Button.delete],
      });

      await studioPage.clickOnback();
      await studioPage.deleteAllContent();
    },
  );

  test(
    `GJWSTUDIO-T205-Verify Studio Can update an Article`,
    {tag: ["@parallel"]},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.htNormalAcc);
      await studioPage.selectUploadContent(ContentType.article);
      await studioPage.fillArticleContent({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        articleContent: "This is a test article",
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        uploadThumbnail: true,
      });
      await studioPage.clickOnback();
      await studioPage.clickOnEditBtn();

      await studioPage.fillArticleContent({
        title: faker.lorem.sentence(18),
        description: faker.lorem.sentence(30),
        articleContent: "This is a test articleok",
        category: ContentDetails.categoryChange,
        contentLang: ContentDetails.contentLangChange,
      });
      await studioPage.clickOnUpdateBtn();
      await studioPage.verifyText({
        locator: studioPage.notification,
        title: messages.ARTICLE,
      });
      await studioPage.clickOnback();
      await studioPage.deleteAllContent();
    },
  );
  // short video

  test(`GJWSTUDIO-T114-Verify Studio can upload Short`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNomalAcc2);

    await studioPage.selectUploadContent(ContentType.short);

    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(18),
      description: faker.lorem.sentence(30),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.deleteAllContent();
  });

  test(`GJWSTUDIO-T113-Verify can update content Short`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNomalAcc2);

    await studioPage.selectUploadContent(ContentType.short);

    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.clickOnEditBtn();
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(15),
      description: faker.lorem.sentence(30),
      category: ContentDetails.categoryChange,
      contentLang: ContentDetails.contentLangChange,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.SHORT,
    });
    // click on back button
    await studioPage.clickOnBackChannel();
    await studioPage.deleteAllContent();
  });

  //share
  // Weibo not show on Share
  // Reddit not working on Lambda
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T95-Verify Share icon and Functionality `, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW3);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.handleThreeDotMenu({
        option: Button.share,
      });
      await studioPage.verifyShare({
        locator: studioPage.titleDialog,
        title: commonData.shareVideoTitle,
      });
      await studioPage.clickShareIcon({
        items: ["Line", "Facebook", "X", "Telegram"], //"Weibo", "Reddit"
      });
      await studioPage.clickButtonCopy();
      await studioPage.verifyText({
        locator: studioPage.notification,
        title: messages.COPYLINK,
      });
      await studioPage.clickCloseIcon();
      await studioPage.deleteAllContent();
    });
  });
  // Verify can watch
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T94-Verify can watch in GJW app ${contentType}`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.userTestAnalytics3);

      await studioPage.selectUploadContent(contentType);
      const videoTitle = faker.lorem.sentence(8);

      await studioPage.fillContentDetail({
        title: videoTitle,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType: ContentType.video});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });

      // Click to watch video and  verify video is playing
      await studioPage.displayNewPageContent({title: videoTitle});
      await studioPage.deleteAllContent();
    });
  });

  test(`GJWSTUDIO-T123-Verify can watch in GJW app Short`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.enNormalUser1);

    await studioPage.selectUploadContent(ContentType.short);
    const shortTitle = faker.lorem.sentence(12);
    await studioPage.fillContentDetail({
      title: shortTitle,
      description: faker.lorem.sentence(30),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.page.waitForSelector(`text=${shortTitle}`, {state: "visible"});
    await studioPage.displayNewPageContent({title: shortTitle});
  });

  test(`GJWSTUDIO-T206-Verify can read in GJW app Article `, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW);

    await studioPage.selectUploadContent(ContentType.article);
    const articleTitle = faker.lorem.sentence(8);
    await studioPage.fillArticleContent({
      description: faker.lorem.sentence(30),
      title: articleTitle,
      articleContent: faker.lorem.sentence(18),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      uploadThumbnail: true,
    });
    await studioPage.clickOnback();
    await studioPage.displayNewPageContent({title: articleTitle});
    await studioPage.deleteAllContent();
  });

  // Verify Pagination
  // case run takes more than 10 minutes
  // test(`GJWSTUDIO-T102-Verify Pagination On Content Video `, async ({studioPage, loginPage}) => {
  //   await studioPage.loginAndNavigate({loginPage}, loginData.enNormalUser2);

  //   for (let i = 0; i < 11; i++) {
  //     await studioPage.selectUploadContent(ContentType.video);
  //     await studioPage.fillContentDetail({
  //       title: `Video ${i + 1} - ${faker.lorem.sentence(8)}`,
  //       description: faker.lorem.sentence(),
  //       category: ContentDetails.category,
  //       contentLang: ContentDetails.contentLang,
  //       audience: ContentDetails.audience,
  //     });
  //     await studioPage.handleContentButton({contentType: ContentType.video});
  //   }
  //   await studioPage.openSideBarMenu({
  //     menu: LeftMenu.content,
  //   });
  //   await studioPage.verifyItemPage();
  //   await studioPage.verifyText({
  //     locator: studioPage.itemPage,
  //     title: "10",
  //   });
  //   await studioPage.clickOnNextPage();
  //   await studioPage.deleteAllContent();
  // });

  // case run takes more than 10 minutes
  // test(`GJWSTUDIO-T129-Verify Pagination On Content Short `, async ({studioPage, loginPage}) => {
  //   await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW3);

  //   for (let i = 0; i < 12; i++) {
  //     await studioPage.selectUploadContent(ContentType.short);
  //     await studioPage.fillContentDetail({
  //       title: `Short ${i + 1} - ${faker.lorem.sentence(8)}`,
  //       description: faker.lorem.sentence(),
  //       category: ContentDetails.category,
  //       contentLang: ContentDetails.contentLang,
  //       audience: ContentDetails.audience,
  //     });
  //     await studioPage.handleContentButton({contentType: ContentType.short});
  //   }
  //   await studioPage.verifyItemPage();
  //   await studioPage.verifyText({
  //     locator: studioPage.itemPage,
  //     title: "10",
  //   });
  //   await studioPage.clickOnNextPage();
  //   await studioPage.deleteAllContent();
  // });

  // case run takes more than 10 minutes
  test(`GJWSTUDIO-T209-Verify Pagination On Content Articles `, async ({studioPage, loginPage}) => {
    test.setTimeout(Timer.XXL); //very long test
    await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc2);
    for (let i = 0; i < 11; i++) {
      await studioPage.selectUploadContent(ContentType.article);
      await studioPage.fillArticleContent({
        description: faker.lorem.sentence(30),
        title: `Articles ${i + 1} - ${faker.lorem.sentence(8)}`,
        articleContent: faker.lorem.sentence(18),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        uploadThumbnail: true,
      });
      await studioPage.clickOnback();
    }
    await studioPage.verifyItemPage();
    await studioPage.verifyText({
      locator: studioPage.itemPage,
      title: "10",
    });
    await studioPage.clickOnNextPage();
    await studioPage.deleteAllContent();
    await studioPage.deleteAllContent();
  });

  //comment
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T299-Can comments display correctly in comment tab`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW2);

      await studioPage.selectUploadContent(contentType);
      const videoTitle = faker.lorem.sentence(8);
      const comment = faker.lorem.sentence(10);
      await studioPage.fillContentDetail({
        title: videoTitle,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.displayNewPageComment({
        title: videoTitle,
        comment: comment,
      });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.comment,
      });
      await studioPage.verifyComment({
        title: comment,
      });
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.clickDeleteContent({
        option: Button.delete,
      });
      // await studioPage.verifyText({
      //   locator: studioPage.noComment,
      //   title: labelMessages.NoComment,
      // });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });

  test(`GJWSTUDIO-T969-Verify can create comment for article `, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW2);

    const articleTitle = faker.lorem.sentence(8);
    const comment = faker.lorem.sentence(10);

    await studioPage.selectUploadContent(ContentType.article);
    await studioPage.fillArticleContent({
      title: articleTitle,
      articleContent: faker.lorem.sentence(18),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      uploadThumbnail: true,
    });
    await studioPage.clickOnback();
    await studioPage.page.waitForSelector(`text=${articleTitle}`, {state: "visible"});
    await studioPage.displayNewPageComment({
      title: articleTitle,
      comment: comment,
    });
    await studioPage.openSideBarMenu({
      menu: LeftMenu.comment,
    });
    await studioPage.verifyComment({
      title: comment,
    });
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.clickDeleteContent({
      option: Button.delete,
    });
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.deleteAllContent();
  });

  test.skip(`Verify can create comment for  Short`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNomalAcc);

    await studioPage.selectUploadContent(ContentType.short);
    const shortTitle = faker.lorem.sentence(12);
    const comment = faker.lorem.sentence(10);

    await studioPage.fillContentDetail({
      title: shortTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.displayNewPageComment({
      title: shortTitle,
      comment: comment,
    });
    await studioPage.openSideBarMenu({
      menu: LeftMenu.comment,
    });
    await studioPage.verifyComment({
      title: comment,
    });
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.clickDeleteContent({
      option: Button.delete,
    });
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
  });

  //playlist
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T406-Add playlist for ${contentType}`, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.jwNormalAcc);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      const videoCount = 2;
      for (let i = 0; i < videoCount; i++) {
        await studioPage.selectUploadContent(contentType);
        await studioPage.fillContentDetail({
          title: `Video ${i + 1} - ${faker.lorem.sentence(8)}`,
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLangChange,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
      }
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.displayNewPagePlaylist({title: titlePlayList, videoCount: videoCount});
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
    });
  });

  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T409-Remove playlist for ${contentType}`, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.gjwNomalAcc);

      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      await studioPage.fillContentPlayList({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T430-Verify that user can Set as playlist thumbnail `, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.kbNormalAcc);

      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      await studioPage.fillContentPlayList({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.changeThumbnail();
      await studioPage.clickSaveBtn();
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.handleThreeDotMenu({option: "Set as playlist thumbnail"});
      await studioPage.clickSaveBtn();
      await studioPage.clickOnback();
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });

  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T431-Verify that user can Move to bottom/top`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      const videoCount = 2;
      for (let i = 0; i < videoCount; i++) {
        const titleVideo = `Video ${i + 1} - ${faker.lorem.sentence(8)}`;
        await studioPage.selectUploadContent(contentType);
        await studioPage.fillContentDetail({
          title: titleVideo,
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLang,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
      }
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.getVideoTitlesFromList({
        direction: "Move to bottom",
        option: 0,
      });
      await studioPage.clickOnMoreOptions({
        index: 1,
      });
      await studioPage.getVideoTitlesFromList({
        direction: "Move to top",
        option: 1,
      });

      await studioPage.clickOnback();
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
    });
  });

  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T424-Video:Verify that user can add videos to a playlist`, async ({
      studioPage,
      loginPage,
    }) => {
      test.setTimeout(Timer.XXL);
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});

      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      //video unlisted
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.changeVisibility({
        order: 0,
        option: Visibility.unlisted,
      });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.clickOnAddContent({
        createButton: false,
        option: Content.video,
      });
      await studioPage.clickOnback();
      //Private
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      const titleVideo = faker.lorem.sentence(8);
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: titleVideo,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.changeVisibility({
        order: 0,
        option: Visibility.private,
      });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.clickOnAddContent({
        createButton: false,
        option: Content.video,
      });
      await studioPage.clickOnback();
      await studioPage.clickShareButton({option: Button.share});
      await studioPage.clickButtonCopy();
      await studioPage.clickCloseIcon();
      await studioPage.verifyAvatarOptions({
        option: "Sign out",
        title: "Gan Jing World",
      });
      await studioPage.navigateToUrlClipboard();
      await studioPage.verifyTitle({
        title: titlePlayList,
      });
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });

  testData.forEach(({contentType}) => {
    test(` GJWSTUDIO-T410-Can change Public of playlist `, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.subscriptionTwAcc);
      const videoTitle = faker.lorem.sentence(8);
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: videoTitle,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.changeVisibility({
        order: 0,
        option: Visibility.public,
      });
      await studioPage.clickShareButton({option: Button.share});
      await studioPage.clickButtonCopy();
      await studioPage.clickCloseIcon();
      await studioPage.verifyAvatarOptions({
        option: "Sign out",
        title: "Gan Jing World",
      });
      await studioPage.navigateToUrlClipboard();
      await studioPage.verifyTitleVideoPlayList({
        titleVideoPublic: videoTitle,
      });
      await studioPage.loginAndNavigate({loginPage}, loginData.subscriptionTwAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });
  testData.forEach(({contentType}) => {
    test(` GJWSTUDIO-T410-Can change unlisted  of playlist `, async ({studioPage, loginPage}) => {
      const titleVideo = faker.lorem.sentence(8);

      await studioPage.loginAndNavigate({loginPage}, loginData.enNormalUser1);
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: titleVideo,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      await studioPage.fillContentPlayList({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.changeVisibility({
        order: 0,
        option: Visibility.unlisted,
      });
      await studioPage.clickShareButton({option: Button.share});
      await studioPage.clickButtonCopy();
      await studioPage.clickCloseIcon();
      await studioPage.verifyAvatarOptions({
        option: "Sign out",
        title: "Gan Jing World",
      });
      await studioPage.navigateToUrlClipboard();
      await studioPage.verifyTitleVideoPlayList({
        titleVideoPrivate: titleVideo,
      });
      await studioPage.loginAndNavigate({loginPage}, loginData.enNormalUser1);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.deleteAllContent();
    });
  });

  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T420-Can play all video of playlist`, async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.userTestAnalytics3);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      const videoCount = 3;
      for (let i = 0; i < videoCount; i++) {
        await studioPage.selectUploadContent(contentType);
        await studioPage.fillContentDetail({
          title: `Video ${i + 1} - ${faker.lorem.sentence(8)}`,
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLang,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
      }
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.displayNewPageAllPlaylist({videoCount: videoCount});

      await studioPage.clickDeletePlayList();
      await studioPage.verifyText({
        locator: studioPage.notification,
        title: messages.DELETE_VIDEO_PLAYLIST,
      });
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
    });
  });

  // download video
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T96-Verify Studio can download ${contentType}`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser3);

      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.handleThreeDotMenu({option: Button.download});
      await studioPage.downloadContent();
      await studioPage.deleteAllContent();
    });
  });

  // download short
  test(`GJWSTUDIO-T128-Verify Studio can download Short`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser3);

    await studioPage.selectUploadContent(ContentType.short);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.handleThreeDotMenu({option: Button.download});
    await studioPage.downloadContent();
    await studioPage.deleteAllContent();
  });

  // Verify Details page
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T238-Verify that the Details page ${contentType}`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser3);
      await studioPage.selectUploadContent(contentType);
      const titleVideo = faker.lorem.sentence(8);
      const descriptionVideo = faker.lorem.sentence();
      await studioPage.fillContentDetail({
        title: titleVideo,
        description: descriptionVideo,
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.verifyContentDetail({
        title: titleVideo,
        description: descriptionVideo,
        options: [
          ContentDetails.disableComment,
          ContentDetails.holdAllComment,
          ContentDetails.schedule,
        ],
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        Visibility: Visibility.public,
        button: [Button.cancel, Button.save, Button.delete, Button.download],
        thumbnail: ContentDetails.thumbnail,
        uploadContent: ContentType.video,
      });

      await studioPage.clickOnBackChannel();
      await studioPage.deleteAllContent();
    });
  });

  test(`GJWSTUDIO-T239, GJWSTUDIO-T240-Detail page: download, delete video`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc3);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.clickdownloadBtn();
    await studioPage.downloadContent();
    await studioPage.clickDeleteBtn();
  });

  test(`GJWSTUDIO-T255, GJWSTUDIO-T256-Detil page, can download, delete short`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser);

    await studioPage.selectUploadContent(ContentType.short);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.clickOnEditBtn();
    await studioPage.clickdownloadBtn();
    await studioPage.downloadContent();
    await studioPage.clickDeleteBtn();
  });

  // disable comment video
  test("GJWSTUDIO-T244-Can Turn ON/OFF disable comment for video", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.clickChangeComments({
      option: ContentDetails.disableComment,
      title: ContentDetails.offComment,
    });
    await studioPage.clickSaveBtn();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test("GJWSTUDIO-T251, GJWSTUDIO-T252-Verify Can change Category, Visibility on video", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.categoryChange,
    });
    await studioPage.VisibilityContentUpload({
      visibility: Visibility.private,
    });
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // Edit Multiple visibility videos
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T76- Verify can Edit Multiple visibility videos`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser2);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      const videoCount = 2;
      for (let i = 0; i < videoCount; i++) {
        await studioPage.selectUploadContent(contentType);
        await studioPage.fillContentDetail({
          title: `Video ${i + 1} - ${faker.lorem.sentence(8)}`,
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLangChange,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
      }
      await studioPage.menuEditMultiple({
        menu: ContentTitle.visibility,
        option: Visibility.private,
      });
    });
  });

  // Edit Multiple visibility Articles
  test(`GJWSTUDIO-T199-Verify can Edit Multiple visibility articles`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc);
    const articleCount = 2;
    for (let i = 0; i < articleCount; i++) {
      await studioPage.selectUploadContent(ContentType.article);
      await studioPage.fillArticleContent({
        title: `Article ${i + 1} - ${faker.lorem.sentence(8)}`,
        articleContent: faker.lorem.sentence(18),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        uploadThumbnail: true,
      });
      await studioPage.clickOnback();
    }
    await studioPage.menuEditMultiple({
      menu: ContentTitle.visibility,
      option: Visibility.private,
    });
    await studioPage.deleteAllContent();
  });

  test(`GJWSTUDIO-T200-Edit Multiple category articles`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc);
    const articleCount = 2;
    for (let i = 0; i < articleCount; i++) {
      await studioPage.selectUploadContent(ContentType.article);
      await studioPage.fillArticleContent({
        title: `Article ${i + 1} - ${faker.lorem.sentence(8)}`,
        articleContent: faker.lorem.sentence(18),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        uploadThumbnail: true,
      });
      await studioPage.clickOnback();
    }
    await studioPage.menuEditMultiple({
      menu: ContentTitle.category,
      option: ContentDetails.categoryChange,
    });
    await studioPage.deleteAllContent();
  });

  // Edit Multiple Category videos
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T77- Verify can Edit Multiple category videos`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser2);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      const videoCount = 2;
      for (let i = 0; i < videoCount; i++) {
        await studioPage.selectUploadContent(contentType);
        await studioPage.fillContentDetail({
          title: `Video ${i + 1} - ${faker.lorem.sentence(8)}`,
          description: faker.lorem.sentence(),
          category: ContentDetails.category,
          contentLang: ContentDetails.contentLangChange,
          audience: ContentDetails.audience,
        });
        await studioPage.handleContentButton({contentType});
      }
      await studioPage.menuEditMultiple({
        menu: ContentTitle.category,
        option: ContentDetails.categoryChange,
      });
    });
  });

  // Create Premiere
  test("GJWSTUDIO-T160-Verify can create Premiere content successfully", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.clickOnEditBtn();
    await studioPage.verifyContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      options: [
        ContentDetails.disableComment,
        ContentDetails.holdAllComment,
        ContentDetails.schedule,
      ],
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      Visibility: Visibility.public,
      button: [Button.cancel, Button.save, Button.delete],
      thumbnail: ContentDetails.thumbnail,
      uploadContent: "Upload Premiere",
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });
  //Upload LiveStream
  test("GJWSTUDIO-T131-Can Create Scheduled LS Successfully", async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);

    const lsTitle = faker.lorem.sentence(8);

    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: lsTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.deleteOneContent();
  });

  //Update Premiere
  test("GJWSTUDIO-T63 - Verify can update Premiere content successfully", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);

    const premiereTitle = faker.lorem.sentence(8);
    await studioPage.selectUploadContent(ContentType.premiere);

    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    await studioPage.clickOnEditBtn();
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
    });
    await studioPage.changeSchedule();
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  //Update LS
  test("GJWSTUDIO-T267-Can Update Schedule LS Successfully", async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);

    const lsTitle = faker.lorem.sentence(8);

    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: lsTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.clickOnEditBtn();
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(15),
      description: faker.lorem.sentence(30),
    });
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // Visibility Premiere
  test("GJWSTUDIO-T297-Verify can change Visibility Premiere successfully", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    //premiere unlisted
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.changeVisibility({
      order: 0,
      option: Visibility.unlisted,
    });
    await studioPage.deleteOneContent();

    //Private
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    await studioPage.changeVisibility({
      order: 0,
      option: Visibility.private,
    });
    await studioPage.deleteOneContent();
  });

  // Visibility LiveStream
  test("GJWSTUDIO-T280-Verify can change Visibility LiveStream successfully", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);

    //LiveStream unlisted
    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.changeVisibility({
      order: 0,
      option: Visibility.unlisted,
    });
    await studioPage.deleteOneContent();

    //Private
    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.changeVisibility({
      order: 0,
      option: Visibility.private,
    });
    await studioPage.deleteOneContent();
  });

  //share premieres
  // Weibo not show on Share
  // Reddit not working on Lambda
  test(`GJWSTUDIO-T169-Verify can Copy and share link premieres`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    const index = await studioPage.findTitleIndex(premiereTitle);
    await studioPage.clickOnMoreOptions({
      index: index,
    });
    await studioPage.handleThreeDotMenu({
      option: Button.share,
    });
    await studioPage.verifyShare({
      locator: studioPage.titleDialog,
      title: "Share this premiere",
    });
    await studioPage.clickShareIcon({
      items: ["Line", "Facebook", "X", "Telegram"], //"Weibo", "Reddit"
    });
    await studioPage.clickButtonCopy();
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.COPYLINK,
    });
    await studioPage.clickCloseIcon();
    await studioPage.deleteContentByIndex(await studioPage.findTitleIndex(premiereTitle));
  });
  //share live stream
  // Weibo not show on Share
  // Reddit not working on Lambda
  test(`GJWSTUDIO-T362-Verify can Copy and share link livestream `, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);

    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.handleThreeDotMenu({
      option: Button.share,
    });
    await studioPage.verifyShare({
      locator: studioPage.titleDialog,
      title: "Share this live stream",
    });
    await studioPage.clickShareIcon({
      items: ["Line", "Facebook", "X", "Telegram"], //"Weibo", "Reddit"
    });
    await studioPage.clickButtonCopy();
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.COPYLINK,
    });
    await studioPage.clickCloseIcon();
    await studioPage.deleteOneContent();
  });
  // Cancel Upload premieres
  test.skip("GJWSTUDIO-T164-Verify can clicks the 'Cancel Upload' button", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.clickCloseIcon();
    await studioPage.optionCancel();
    await studioPage.verifyText({
      locator: studioPage.noticeUpload,
      title: labelMessages.CancelContent,
    });
    await studioPage.cancelContent();
  });

  test("Verify can comment on a Premieres", async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    const comment = faker.lorem.sentence(10);
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.verifyLabelOnVideo({
      option: ContentTitle.premiered,
    });
    await studioPage.displayNewPageComment({
      title: premiereTitle,
      comment: comment,
    });
    await studioPage.clickOnEditBtnByIndex(await studioPage.findTitleIndex(premiereTitle));
    await studioPage.selectCommentDetail({menu: LeftMenuDetail.comment});
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.clickDeleteContent({
      option: Button.delete,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteContentByIndex(await studioPage.findTitleIndex(premiereTitle));
  });

  // just use account 'normalUser' - account no previously premiere
  // add premieres to playlist
  test(`GJWSTUDIO-T424-Verify that user can add premiere to a playlist`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereDescription = faker.lorem.sentence();
    const premiereCount = 2;
    for (let i = 0; i < premiereCount; i++) {
      await studioPage.selectUploadContent(ContentType.premiere);
      await studioPage.fillContentDetail({
        title: `Premiere ${i + 1} - ${faker.lorem.sentence(8)}`,
        description: premiereDescription,
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType: ContentType.premiere});
    }
    await studioPage.openSideBarMenu({
      menu: LeftMenu.playlist,
    });
    await studioPage.clickAddNew();
    const titlePlayList = faker.lorem.sentence(8);
    await studioPage.fillContentPlayList({
      title: titlePlayList,
      description: faker.lorem.sentence(),
    });
    await studioPage.clickOnAddContent({
      createButton: true,
      option: Content.premieres,
    });
    await studioPage.deleteOneContent();
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    await studioPage.deleteAllContent();
  });

  // download premieres
  test(`GJWSTUDIO-193-Verify Studio can download premieres`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.verifyLabelOnVideo({
      option: ContentTitle.premiered,
    });
    const index = await studioPage.findTitleIndex(premiereTitle);
    await studioPage.clickOnMoreOptions({
      index: index, //assuming the last content on first page is premiered
    });
    await studioPage.handleThreeDotMenu({option: Button.download});
    await studioPage.downloadContent();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T290-Verify schedule disabled for premiered video`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.verifyLabelOnVideo({
      option: ContentTitle.premiered,
    });
    const index = await studioPage.findTitleIndex(premiereTitle);
    await studioPage.clickOnEditBtnByIndex(index);
    await studioPage.verifyDisabled({title: "use_schedule"});
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T283, GJWSTUDIO-T284-Detail page: download, delete premieres`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.verifyLabelOnVideo({
      option: ContentTitle.premiered,
    });
    await studioPage.clickOnEditBtnByIndex(await studioPage.findTitleIndex(premiereTitle));
    await studioPage.clickdownloadBtn();
    await studioPage.downloadContent();
    await studioPage.clickDeleteBtn();
  });

  //FixMe: 2025-0928: need to support parallel tests
  test.fixme(
    `GJWSTUDIO-T196-Verify that the each item show enough information`,
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnOptionBtn({option: Content.premieres});
      const premiereTitle = faker.lorem.sentence(8);
      const premiereDescription = faker.lorem.sentence();
      const comment = faker.lorem.sentence(10);
      await studioPage.selectUploadContent(ContentType.premiere);
      await studioPage.fillContentDetail({
        title: premiereTitle,
        description: premiereDescription,
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handlePremiereButton({contentType: ContentType.premiere});
      await studioPage.displayNewPageComment({
        title: premiereTitle,
        comment: comment,
      });

      await studioPage.deleteOneContent();
    },
  );

  // watch premiering
  test(`GJWSTUDIO-T172-Verify Studio going premiering video`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    await studioPage.deleteContent();
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.selectUploadPremiere(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.premiereOnGoingNewPage({
      title: premiereTitle,
    });

    await studioPage.deleteContentByIndex(await studioPage.findTitleIndex(premiereTitle));
  });

  //FixMe: 2025-09-28: needs to support parallel tests
  test.fixme(
    `GJWSTUDIO-T175-Verify can item show enough information`,
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.clickOnOptionBtn({option: Content.premieres});
      const premiereTitle = faker.lorem.sentence(6);
      const premiereDescription = faker.lorem.sentence();
      const comment = faker.lorem.sentence(10);
      await studioPage.selectUploadContent(ContentType.premiere);
      await studioPage.fillContentDetail({
        title: premiereTitle,
        description: premiereDescription,
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handlePremiereButton({contentType: ContentType.premiere});
      await studioPage.displayNewPageComment({
        title: premiereTitle,
        comment: comment,
      });
      await studioPage.verifyInfoContent({
        locator: studioPage.tileVideo,
        title: premiereTitle,
        language: ContentDetails.contentLang,
        visibility: Visibility.public,
        labelContent: ContentTitle.premiered,
      });
      await studioPage.deleteContentByIndex(await studioPage.findTitleIndex(premiereTitle));
    },
  );

  test(`GJWSTUDIO-T177-Edit multiple videos premiere`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    // premiered
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    // upcoming
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.menuEditMultiple({
      menu: ContentTitle.visibility,
      option: Visibility.private,
    });
    await studioPage.deleteAllContent();
  });

  test(`GJWSTUDIO-T178-Edit category for multiple videos premiere`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    // premiered
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    // upcoming
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.menuEditMultiple({
      menu: ContentTitle.category,
      option: ContentDetails.categoryChange,
    });
    await studioPage.deleteAllContent();
  });

  test("GJWSTUDIO-T192-Verify can comment on a Premieres", async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    const comment = faker.lorem.sentence(10);
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handlePremiereButton({contentType: ContentType.premiere});
    await studioPage.verifyLabelOnVideo({
      option: ContentTitle.premiered,
    });
    await studioPage.displayNewPageComment({
      title: premiereTitle,
      comment: comment,
    });
    await studioPage.clickOnEditBtn();
    await studioPage.selectCommentDetail({menu: LeftMenuDetail.comment});
    await studioPage.clickOnMoreOptions({
      index: 0,
    });
    await studioPage.clickDeleteContent({
      option: Button.delete,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // add livestream to playlist
  test(`GJWSTUDIO-T269-Verify that user can add livestream to a playlist`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);

    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.openSideBarMenu({
      menu: LeftMenu.playlist,
    });
    await studioPage.clickAddNew();
    const titlePlayList = faker.lorem.sentence(8);
    await studioPage.fillContentPlayList({
      title: titlePlayList,
      description: faker.lorem.sentence(),
    });
    await studioPage.clickOnAddContent({
      createButton: true,
      option: Content.livestream,
    });
    await studioPage.deleteOneContent();
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.livestream});
    await studioPage.deleteOneContent();
  });

  //play videos to a playlist
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T426-Verify that user can play videos to a playlist`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playTestGJW);
      await studioPage.openSideBarMenu({menu: LeftMenu.content});
      await studioPage.deleteContent();
      await studioPage.selectUploadContent(contentType);
      const videoTitle = faker.lorem.sentence(8);
      await studioPage.fillContentDetail({
        title: videoTitle,
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});

      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });

      await studioPage.clickOnEditBtn();
      await studioPage.playALlNewPage({
        title: videoTitle,
      });
      await studioPage.clickOnback();
    });
  });

  // column shorts
  test(`GJWSTUDIO-T103-Verify can see the following column on shorts`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.wkNormalUser3);
    await studioPage.selectUploadContent(ContentType.short);
    const titleVideo = faker.lorem.sentence(8);
    const descriptionVideo = faker.lorem.sentence();
    await studioPage.fillContentDetail({
      title: titleVideo,
      description: descriptionVideo,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.short});
    await studioPage.verifyShortsPage({
      menu: ["Shorts List", ContentTitle.visibility, "Date", "Video Views", "Likes", "Comments"],
    });
    await studioPage.deleteAllContent();
  });

  // disable comment
  test("GJWSTUDIO-T288-Verify can Turn ON/OFF disable comment premieres", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});

    await studioPage.selectUploadContent(ContentType.premiere);
    const premiereTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    const index = await studioPage.findTitleIndex(premiereTitle);
    await studioPage.clickOnEditBtnByIndex(index);
    await studioPage.clickChangeComments({
      option: ContentDetails.disableComment,
      title: ContentDetails.offComment,
    });
    await studioPage.changeSchedule();
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // enable or disable Live Chat
  test("GJWSTUDIO-T289-Verify can enable or disable the Live Chat feature", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
    const lsTitle = faker.lorem.sentence(8);

    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: lsTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();
    await studioPage.livestreamCreateChat({
      title: lsTitle,
      message: faker.lorem.sentence(3),
    });
    await studioPage.clickOnSettingBtn();
    await studioPage.verifyText({
      locator: studioPage.changeLiveChat,
      title: ContentDetails.liveChat,
    });
    await studioPage.clickChangeLiveChat();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // Cancel Upload video
  testData.forEach(({contentType}) => {
    test.skip("GJWSTUDIO-T87-Verify can clicks 'Cancel Upload' button on video", async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.clickCloseIcon();
      await studioPage.optionCancel();
      await studioPage.verifyText({
        locator: studioPage.noticeUpload,
        title: labelMessages.CancelContent,
      });
      await studioPage.cancelContent();
    });
  });

  //change language,
  test("GJWSTUDIO-T66-Verify can changing the language", async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
    await studioPage.verifyLanguageMenu({
      menu: [
        "English",
        "中文正體",
        "中文简体",
        "日本",
        "한국어",
        "Deutsch",
        "Español",
        "Français",
        "Русский",
        "Tiếng Việt",
      ],
    });
    await studioPage.clickOptionLanguage({
      menu: "中文正體",
    });
    await studioPage.verifyLanguageFont({title: "創作中心"});
  });

  // add premieres, video to multile playlist
  test(`GJWSTUDIO-T286-Verify that user can add premiere to multile playlist`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    const premiereTitle = faker.lorem.sentence(8);
    const premiereDescription = faker.lorem.sentence();
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.selectUploadContent(ContentType.video);

    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnOptionBtn({option: Content.premieres});
    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: premiereTitle,
      description: premiereDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});

    await studioPage.openSideBarMenu({
      menu: LeftMenu.playlist,
    });
    await studioPage.clickAddNew();
    const titlePlayList = faker.lorem.sentence(8);
    await studioPage.fillContentPlayList({
      title: titlePlayList,
      description: faker.lorem.sentence(),
    });
    await studioPage.clickAddMultipleContent({
      createButton: true,
      option: Content.premieres,
    });
    await studioPage.deleteOneContent();
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.deleteOneContent();
    await studioPage.clickOnOptionBtn({option: Content.video});
    await studioPage.deleteOneContent();
  });

  // add livestream, video to multile playlist
  test(`GJWSTUDIO-T268-Verify that user can add livestream to multile playlist`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.selectUploadContent(ContentType.livestream);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.video});

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});

    await studioPage.openSideBarMenu({
      menu: LeftMenu.playlist,
    });
    await studioPage.clickAddNew();
    const titlePlayList = faker.lorem.sentence(8);
    await studioPage.fillContentPlayList({
      title: titlePlayList,
      description: faker.lorem.sentence(),
    });
    await studioPage.clickAddMultipleContent({
      createButton: true,
      option: Content.livestream,
    });
    await studioPage.deleteOneContent();
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.deleteOneContent();
    await studioPage.clickOnOptionBtn({option: Content.livestream});
    await studioPage.deleteOneContent();
  });

  // edit video in playlist
  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T428-Verify can Edit title and description of video in Playlist`, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);
      await studioPage.selectUploadContent(contentType);
      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLangChange,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      const titlePlayList = faker.lorem.sentence(8);
      await studioPage.fillContentPlayList({
        title: titlePlayList,
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnAddContent({
        createButton: true,
        option: Content.video,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.clickOnMoreOptions({
        index: 0,
      });
      await studioPage.editContent({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
      });
      await studioPage.clickOnback();
      await studioPage.deleteAllContent();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
    });
  });

  testData.forEach(({contentType}) => {
    test(`GJWSTUDIO-T250-Verify can change the thumbnail of a video by clicking `, async ({
      studioPage,
      loginPage,
    }) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playNormalAcc);

      await studioPage.selectUploadContent(contentType);

      await studioPage.fillContentDetail({
        title: faker.lorem.sentence(8),
        description: faker.lorem.sentence(),
        category: ContentDetails.category,
        contentLang: ContentDetails.contentLang,
        audience: ContentDetails.audience,
      });
      await studioPage.handleContentButton({contentType});
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.clickCaptionButton();
      await studioPage.handleContentButton({contentType: "other" as ContentType});
      await studioPage.verifyText({
        locator: studioPage.notification,
        title: messages.VIDEO,
      });
      await studioPage.clickOnBackChannel();
    });
  });

  // watch livestream
  test(`GJWSTUDIO-T150-Verify can watch stream`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);
    await studioPage.selectUploadContent(ContentType.livestream);
    const livestreamTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    await studioPage.livestreamNewPage({
      title: livestreamTitle,
    });
    await studioPage.deleteOneContent();
  });

  // update thumbnail premiere
  test(`GJWSTUDIO-T294-Verify can change thumbnail video by upload image`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.normalUser);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});

    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.clickOnEditBtn();
    await studioPage.changeThumbnail();
    await studioPage.changeSchedule();
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T295-Verify can change thumbnail video by clicking`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.clickOnOptionBtn({option: Content.premieres});

    await studioPage.selectUploadContent(ContentType.premiere);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.premiere});
    await studioPage.clickOnEditBtn();
    await studioPage.clickCaptionButton();
    await studioPage.changeSchedule();
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T270-Verify can change schedule for livestream`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premierePlayAcc);
    await studioPage.selectUploadContent(ContentType.livestream);
    const livestreamTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.clickOnEditBtn();
    await studioPage.changeSchedule();
    await studioPage.handleContentButton({contentType: "other" as ContentType});
    await studioPage.verifyText({
      locator: studioPage.notification,
      title: messages.VIDEO,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T272-Verify can turn on/off disable comment`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);
    await studioPage.selectUploadContent(ContentType.livestream);
    const livestreamTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.clickOnEditBtn();
    await studioPage.clickChangeComments({
      option: ContentDetails.disableComment,
      title: ContentDetails.offComment,
    });
    await studioPage.clickSaveBtn();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T277-Verify can upload thumbnail for livestream`, async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);
    await studioPage.selectUploadContent(ContentType.livestream);
    const livestreamTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.clickOnEditBtn();
    await studioPage.changeThumbnail();
    await studioPage.clickSaveBtn();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(`GJWSTUDIO-T278-Verify can cancel edit`, async ({studioPage, loginPage}) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.premiereAccount);
    await studioPage.selectUploadContent(ContentType.livestream);
    const livestreamTitle = faker.lorem.sentence(8);
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.livestream});
    // await studioPage.lSoptionButton();

    await studioPage.clickOnEditBtn();
    await studioPage.fillContentDetail({
      title: livestreamTitle,
      description: faker.lorem.sentence(),
    });
    await studioPage.clickCancelBtn();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // enable/disable hold all comments
  test("GJWSTUDIO-T85-Verify can enable/disable hold all comments", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNormalAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.clickChangeComments({
      option: ContentDetails.holdAllComment,
      title: "comment_mode",
    });
    await studioPage.verifyEnabled({title: "comment_mode"});
    await studioPage.clickSaveBtn();
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  //case is not stable, normal account can create livestream on Lambda => fixed
  //FixMe: 2025-09-28
  test.fixme(
    "GJWSTUDIO-T434-Verify the channel owner doesn't have permission to create",
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playUserAcc2);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnOptionBtn({option: Content.livestream});
      await studioPage.verifyNoPermission({
        content: ContentType.livestream,
        locator: studioPage.noticeUpload,
        title: labelMessages.PermissionContent,
      });
      await studioPage.premiumNewPage();
      await studioPage.verifyContentEmpty();
      await studioPage.openSideBarMenu({
        menu: LeftMenu.playlist,
      });
      await studioPage.clickAddNew();
      await studioPage.clickAddContent({option: Content.livestream});
      await studioPage.verifyText({
        locator: studioPage.noticeText,
        title: labelMessages.PremiumContent,
      });
      await studioPage.premiumNewPage();
      await studioPage.clickClosePlaylist();
      await studioPage.clickCancelBtn();
    },
  );

  // subtitle
  test("GJWSTUDIO-T312-Verify can original video's language tab is shown", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNormalAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.selectUploadContent(ContentType.video);
    const titleVideo = faker.lorem.sentence(8);
    const videoDescription = faker.lorem.sentence();
    await studioPage.fillContentDetail({
      title: titleVideo,
      description: videoDescription,
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.selectSubtitleDetail({menu: LeftMenuDetail.subtitle});
    await studioPage.verifySubtitleDetail({
      title: titleVideo,
      description: videoDescription,
      contentLang: ContentDetails.contentLang,
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  // changes on the page
  test("GJWSTUDIO-T314-Verify can changes on the page when click 'Back' button", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNormalAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });
    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.selectSubtitleDetail({menu: LeftMenuDetail.subtitle});
    await studioPage.fillSubtitleDetail({
      title: faker.lorem.sentence(15),
      description: faker.lorem.sentence(30),
    });
    await studioPage.clickOnBackChannel();
    await studioPage.verifyText({
      locator: studioPage.noticeUpload,
      title: labelMessages.LeavePage,
    });
    await studioPage.backToContent({
      leave: Button.leave,
      cancel: Button.cancel,
    });
    await studioPage.deleteOneContent();
  });

  // changes language, no title
  test("GJWSTUDIO-T316-Verify can no title is provided in the selected language", async ({
    studioPage,
    loginPage,
  }) => {
    await studioPage.loginAndNavigate({loginPage}, loginData.gjwNormalAcc);
    await studioPage.openSideBarMenu({
      menu: LeftMenu.content,
    });

    await studioPage.selectUploadContent(ContentType.video);
    await studioPage.fillContentDetail({
      title: faker.lorem.sentence(8),
      description: faker.lorem.sentence(),
      category: ContentDetails.category,
      contentLang: ContentDetails.contentLang,
      audience: ContentDetails.audience,
    });
    await studioPage.handleContentButton({contentType: ContentType.video});
    await studioPage.clickOnEditBtn();
    await studioPage.selectSubtitleDetail({menu: LeftMenuDetail.subtitle});
    await studioPage.verifySubtitlePublish({
      option: "Tiếng Việt/Vietnamese",
      locator: studioPage.titleSub,
      title: "",
    });
    await studioPage.clickOnBackChannel();
    await studioPage.deleteOneContent();
  });

  test(
    `GJWSTUDIO-T61, T62, T672 - Verify hamburger menu, expand avatar`,
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.mediumUser);
      await studioPage.verifyHamburgerMenu();
    },
  );

  test(
    `GJWSTUDIO-T139, GJWSTUDIO-T184, Verify Empty page on LS, Premieres`,
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.userBeginner);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnOptionBtn({option: "Live Streams"});
      await studioPage.verifyContentEmpty();

      await studioPage.clickOnOptionBtn({option: "Premieres"});
      await studioPage.verifyContentEmpty();
    },
  );
  test(
    "GJWSTUDIO-T311, T312, T313, T314, T318 - Verify subtitle page detail",
    {tag: "@Smoke"},
    async ({studioPage, loginPage, basePage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.homeAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.openSubtitlePage();
      await studioPage.clickOnAddNewLang();
      await studioPage.verifyLangListNotContainAppliedLang("English");
      await studioPage.clickOnBackChannel();
      await basePage.verifyTextElement(studioPage.dialogMessages, messages.Back_channel);
      await studioPage.cancelBtn.click();
      await basePage.verifyUrl("subtitles");
      await studioPage.clickOnBackChannel();
      await basePage.verifyTextElement(studioPage.dialogMessages, messages.Back_channel);
      await studioPage.leavePageBtn.click();
      await basePage.verifyUrl("channel");
    },
  );

  test(
    `GJWSTUDIO-T769, T770, T771, GJWSTUDIO-T773, T775, GJWSTUDIO-T758 - Verify upload Short, Videos popup`,
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.playlistTest);
      await studioPage.verifyUploadContentPopup({
        shorts: ContentType.short,
        video: ContentType.video,
      });
    },
  );

  test(
    "GJWSTUDIO-T331 - Verify error message show when fill short title too short",
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.homeAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.clickOnEditBtn();
      await studioPage.fillInfo({
        selector: studioPage.editShortTitle,
        contentText: characters.shortCharacters,
      });
      await studioPage.verifyMessagesShowAfterFillInfo({
        messages: messages.ErrorMessages,
      });
    },
  );

  test(
    "GJWSTUDIO-T332 - Verify User can edit content title and description from subtitle page",
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.videoDetailAcc);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.openSubtitlePage();
      await studioPage.fillInfo({
        selector: studioPage.titleSub,
        contentText: faker.lorem.sentence(3),
      });
      await studioPage.fillInfo({
        selector: studioPage.descriptionSub,
        contentText: faker.lorem.sentence(5),
      });
      await studioPage.publishButton.click();
      await studioPage.verifyMessagesShowAfterFillInfo({
        messages: messages.UpdateContentMessages,
      });
    },
  );

  test(
    "GJWSTUDIO-T105,T777 - Verify save draft videos, shorts after clicking X button",
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.user3Messages);
      await studioPage.openSideBarMenu({
        menu: LeftMenu.content,
      });
      await studioPage.verifySaveDraft();
    },
  );

  test(
    "GJWSTUDIO - T704 - Add Feature Section in Channel setting",
    {tag: "@Smoke"},
    async ({studioPage, loginPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.featureSectionsAcc);
      await studioPage.openChannelSettingsMenu({
        tab: "Layout",
      });
      await studioPage.addAndRemoveShortSectionFeature();
      await studioPage.addAndRemovePlaylistSection();
    },
  );

  test(
    "GJWSTUDIO - T716 - Open channel page FE after clicking messages",
    {tag: "@Smoke"},
    async ({studioPage, loginPage, channelDashBoardPage}) => {
      await studioPage.loginAndNavigate({loginPage}, loginData.featureSectionsAcc);
      await studioPage.openChannelSettingsMenu({
        tab: "Layout",
      });
      await studioPage.openChannelFePage();
      await channelDashBoardPage.verifyNewTabIsOpened({
        text: text.channel,
      });
    },
  );
  // test.afterAll(async ({studioPage}) => {
  //   console.log("All tests completed.");
  //   // You can add any cleanup code or final logging here
  //   studioPage.cleanUpData();
  // });
});
