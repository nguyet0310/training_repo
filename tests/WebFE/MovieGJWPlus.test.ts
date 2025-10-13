import test from "@lib/BaseTest";
import {loginData} from "../../data/login";
import {messages, labelMessages} from "../../data/MovieTV";
const {faker} = require("@faker-js/faker");
import {urlVideo} from "../../data/video";
import {VisibilityType, Timer} from "@lib/HelperAction";
import {movieButtons, movieDetailTabs} from "../../data/MovieTV";
import {channelTabs, AvatarMenu} from "../../data/channel";

test.describe(
  "web FE: Movie & TV (GJW+)",
  {tag: ["@prod", "@alpha", "@e2e"]},
  () => {
    test(`GJW-TopMenu111: Verify that Guest can see the top menu show`, async ({
      loginPage,
      moviePage,
    }) => {
      await test.step(`Navigate to Application`, async () => {
        await loginPage.navigateToURL();
      });
      await moviePage.clickGJWMovie();
      await moviePage.verifyMenuShow({
        options: ["Free", "Genres", "Courses", "Epic", "Kids", "Live TV"],
        locator: moviePage.signinMovie,
        signinMovie: "Sign In",
      });
    });

    test(`GJW-TopMenu: Verify that Logged in users can see the top menu show`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyMenuShow({
        options: ["Free", "Genres", "Courses", "Epic", "Kids", "Live TV", "Purchased"],
        locator: moviePage.avatarAcc,
        avatarAcc: "Me",
        notice: moviePage.noticeMovie,
      });
    });

    test(`GJW-TopMenu: Verify that click each menu in the top, it's redirected to correct page`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.gjwNewPage({
        options: ["Free", "Courses", "Epic", "Kids", "Live TV", "Purchased"],
      });
    });

    test(`GJW-TopMenu: Verify that the Genres list, click each of them will redirected to correct page`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.GenresNewPage({
        options: [
          "TV Series",
          "Drama",
          "Romance",
          "Thriller",
          "Documentary",
          "Comedy",
          "Mystery",
          "Action & Adventure",
          "Sci-Fi",
          "Faith & Spirituality",
          "Fantasy",
          "War",
          "Reality TV",
          "Sport & Fitness",
          "Historical",
          "Educational",
        ],
      });
    });

    test(`GJW-TopSlider: Verify can auto play the movie or TV trailers, no caption, mute/unmute trailer, play/pause trailer, click '<' & '>'`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyWatchMovieInBanner();
      await moviePage.clickPlayOrPauseMovie();
      await moviePage.clickVolumeMovie();
      await moviePage.clickSwiperButton();
    });

    test(`GJW-TopSlider: Verify that click the 'Buy or Rent' button, the movie details page is redirected`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.BuyOrRent],
      });
    });

    //change UI => click Watch with Premium don't redirect to detail page, redirect to pay page
    test(`GJW-TopSlider: Verify that click the 'Watch with Premium' button, the movie details page is redirected`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.WatchWithPremiumSub],
      });
    });

    test(`Banner & Trailer: Verify user can see the top trailer/banner displayed full screen, and scroll down to check the sections on the home page `, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyMovieFullScreen();
      await moviePage.scrollToBottomToLoadMore();
    });

    test(`Banner & Trailer: Verify The following information are displayed on the top trailer: CTA button click`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyWatchMovieInBanner();
      await moviePage.verifyInfoOnTrailer({
        locator: moviePage.movieTVGenre,
        genreInDes: moviePage.movieTVGenresInDes,
      });
    });

    test(`Subscribe & Switch Plan: 
    Subscribe: Verify that the Premium Gold plan, GJW+ streaming plan subscriber should NOT see the "Subscribe" button, see "Watch Now" button`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyNotSeeSubscribe({
        option: "SUBSCRIBE",
      });
      await moviePage.verifyDetailPage({
        title: [movieButtons.GoToMovie],
      });
      await moviePage.verifyNotSeeSubscribe({
        option: "SUBSCRIBE",
      });
      await moviePage.verifyWatchDetailMovieTV({
        option: movieButtons.WatchNow,
      });
    });

    //Change UI: click Watch with Premium don't redirect to Stripe checkout page, show popup GJW+
    test.skip(`Subscribe & Switch Plan: 
    Subscribe: Verify Guest has to login after select 'subscribe', then redirected to the Stripe checkout page`, async ({
      loginPage,
      moviePage,
    }) => {
      await test.step(`Navigate to Application`, async () => {
        await loginPage.navigateToURL();
      });
      await moviePage.clickGJWMovie();
      await moviePage.verifyDetailPage({
        title: [movieButtons.WatchWithPremiumSub],
      });
      // await moviePage.verifySubscribeGJWPre(
      //   {
      //     option: movieButtons.WatchWithPremiumSub,
      //     loginPage,
      //   },
      //   loginData.wkNormalUser3,
      // );

      await moviePage.verifyPopupSubscribeGJWPre(
        {
          option: movieButtons.WatchWithPremiumSub,
          loginPage,
          locator: moviePage.popupSubscribe,
          title: labelMessages.SubscribeGJW,
        },
        loginData.wkNormalUser3,
      );
    });

    //change UI: click Watch with Premium don't show GJW plan, show popup GJW+
    test(`Subscribe & Switch Plan:
    Switch plan: Verify user with no Premium Gold plan, no GJW+ streaming plan subscriber should see the "Subscribe" button, show GJW plan`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifySeeSubscribe({
        option: "SUBSCRIBE",
      });
      await moviePage.verifyDetailPage({
        title: [movieButtons.WatchWithPremiumSub],
      });
      await moviePage.verifyPopupGJWPre();
      await moviePage.verifySeeSubscribe({
        option: "SUBSCRIBE",
      });
      await moviePage.verifySubscribe({
        option: "SUBSCRIBE",
        locator: moviePage.bannerTitleGJwPlus,
        title: labelMessages.bannerTitleSubscribe,
      });
    });

    test(`Custom Sections: Click'View All' next to section name, will be redirected to the separate landing page to see all content`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.clickViewAllMovieTV();
    });

    test(`Custom Sections: Verify show below elements on the customized featured sections.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyShowElementFeatured({
        getDuration: () => moviePage.timeOfMovie.textContent(),
        seasonNumber: "1 Season",
      });
    });

    test(`My Subscriptions - Partner Channels: Verify can see cooperated channels,click GJW+ icon channel to go to GJW premium `, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.clickGJWLanguage({option: "中文正體"});
      await moviePage.verifyGJWChannel({
        locator: moviePage.mySubscriptionsSection,
        title: "加盟頻道",
      });
    });

    test(`My Subscriptions - Partner Channels: Verify click each channel icon, redirected to channel page > 'Premium content' tab; click the '>' and '<' buttons `, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.clickGJWLanguage({option: "中文正體"});
      await moviePage.verifyCooperatedChannel({
        locator: moviePage.mySubscriptionsSection,
        title: "加盟頻道",
        index: 1,
      });
      await moviePage.verifyCooperatedChannel({
        locator: moviePage.mySubscriptionsSection,
        title: "加盟頻道",
        index: 2,
      });
      await moviePage.verifyCooperatedChannel({
        locator: moviePage.mySubscriptionsSection,
        title: "加盟頻道",
        index: 3,
      });
      await moviePage.clickLeftRightSwiperBtn();
    });

    // change UI: Select a plan to subscribe, after login, redirect to Stripe checkout page => Select a plan to subscribe, show popup GJW+
    test.skip(`My Subscriptions - Partner Channels: Verify see '立即訂閱', click this button show GJW God popup. Select a plan to subscribe, after login, redirected to the Stripe checkout page`, async ({
      loginPage,
      moviePage,
      basePage,
    }) => {
      await basePage.navigateToTWurl();
      await moviePage.clickGJWMovie();
      // await moviePage.verifySignUpChannel(
      //   {
      //     title: "立即訂閱",
      //     loginPage,
      //     locator: moviePage.signUpChannel,
      //     option: "立即訂閱",
      //   },
      //   loginData.wkNormalUser3,
      // );

      await moviePage.verifyText({
        locator: moviePage.signUpChannel,
        title: "立即訂閱",
      });
      await moviePage.signUpChannel.click();
      await moviePage.verifyPopupSubscribeGJWPre(
        {
          option: "立即訂閱",
          loginPage,
          locator: moviePage.popupSubscribe,
          title: labelMessages.TWSubscribeGJW,
        },
        loginData.wkNormalUser3,
      );
    });

    test(`Genre Pages: Verify click 'View all' button on each Genre section on the GJW+ > corresponding genre content displayed on the separate Genre page. Genre display, the content (Movie/TVseries) on the page shows the below element`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.genresViewAll({
        option: ["Drama"],
      });
      await moviePage.verifyGenresPage({
        title: "Drama",
        index: "1",
        locatorGenre: moviePage.movieTvGenresDetail,
      });
    });

    test(`Movie Player: Verify clicks video thumbnail on each page of GJW+, redirected to movie player to watch it, and go back GJW+`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyMoviePlayer({index: 1});
    });

    test(`Movie Player: (Free video ) Guest:  after click video thumbnail on GJW+ >> it shows Login/signup firstly `, async ({
      loginPage,
      moviePage,
      basePage,
    }) => {
      await basePage.navigateToURL();
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyWatchFreeMovieSignIn(
        {
          option: movieButtons.WatchNow,
          loginPage,
        },
        loginData.wkNormalUser3,
      );
    });

    test(`Movie Player: (Free video ) login user (non subscriber): after click video thumbnail on GJW+ >> Watch on movie player directly`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.clickFreeMovie({
        option: "Free",
        index: 1,
      });
      await moviePage.clickWatchDetailMovieTV({
        option: movieButtons.WatchNow,
      });
    });

    test(`Movie Player: (Free video ) login user (subscriber): after clicking the video thumbnail on GJW+ >> Watch on movie player directly `, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.premierePlayAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickFreeMovie({
        option: "Free",
        index: 1,
      });
      await moviePage.clickWatchDetailMovieTV({
        option: movieButtons.WatchNow,
      });
    });

    test(`Movie Player: (Member-video) login user (subscriber): click video thumbnail on GJW+ >> Watch on the movie player directly`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.premierePlayAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickMovie({
        index: 1,
      });
      await moviePage.clickWatchDetailMovieTV({
        option: "Watch",
      });
    });

    test(`Purchased: Verify purchased movies/TVseries and rental movies are displayed on Purchased page,  display below elements: Cover, Video duration time, Title, Expired time label`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.premiereAccount);
      await moviePage.clickGJWMovie();
      await moviePage.verifyPurchasedPage({
        option: "Purchased",
        titlePage: "Your Purchases",
        locator: moviePage.titleMovieTV,
        titleMovie: "Personally Yours",
        // durationMovie: "1:30:16",
      });
    });

    test(`Trailers: Verify see details page of selected movie/TV from below entries: button movie/TV's banner, banner area of the featured movie/TV, movie/TV card in grid area`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.watchTrailer({
        title: movieButtons.WatchWithPremiumSub,
        index: 1,
      });
    });

    // (normal account) use this case when see movie banner with a "Go to movie" button
    test(`Trailers: Verify can see movie/TV trailer or banner with below elements on the top of the details page and some button`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifySeeMovie();
      await moviePage.verifyDetailPage({
        title: [movieButtons.GoToMovie],
      });
      await moviePage.verifyTrailerDetail({
        locator: moviePage.volumeMovieBtn,
        volumeSlider: moviePage.volumeSlider,
      });
      await moviePage.clickMovieTvDetailAndBack();
    });

    // use this case when see movie banner with a "Go to movie" button
    // test(`Movie Player: Verify that Guest click Watch Now button on movie details page, the Sign in/Sign up popup show`, async ({
    //   loginPage,
    //   moviePage,
    //   basePage,
    // }) => {
    //   await basePage.navigateToURL();
    //   await moviePage.clickGJWMovie();
    //   await moviePage.verifyDetailPage({
    //     title: ["Go to movie"],
    //   });
    //   await moviePage.verifyWatchFreeMovieSignIn(
    //     {
    //       option: "Watch Now",
    //       loginPage,
    //     },
    //     loginData.wkNormalUser3,
    //   );
    // });

    // (normal account) use this case when see movie banner with a "Go to movie" button
    // TODO: How to know when page status changes?
    // test(`Movie Player: Verify that Logged in user click Watch Now button on movie details page, the movie can be played in full screen. Verify detail movie/TV`, async ({
    //   loginPage,
    //   moviePage,
    // }) => {
    //   await moviePage.loginAccount({loginPage}, loginData.premiereAccount);
    //   await moviePage.clickGJWMovie();
    //   await moviePage.verifyGJWSaleOff();
    //   await moviePage.verifyDetailPage({
    //     title: ["Go to movie"],
    //   });
    //   await moviePage.watchMovieTVDetail({
    //     locator: moviePage.volumeMuted,
    //     title: "TAP TO UNMUTE",
    //     volumeLocator: moviePage.volumeMovieDetail,
    //     volumeSlider: moviePage.volumeSliderDetail,
    //     langCaption: "Off",
    //     speedOption: "0.75x",
    //     indexQuality: "2",
    //     qualityOption: "Auto",
    //   });
    // });

    test(`TVOD: Options: Verify can see different purchase options on the top trailer movie details page based on the movie license types - Buy or Rent`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyPriceBuyOrRent({
        titleOption: [movieButtons.BuyOrRent],
        locator: moviePage.priceBuyOrRent,
        title: "RentHD $",
      });
    });

    test(`TVOD: Buy or Rent: Verify click 'Buy' or 'Rent' button on the movie top banner, the user will see below Buy or Rent confirmation popup`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.BuyOrRent],
      });
      await moviePage.clickBuyOrRent({
        option: "Rent",
        index: "2",
        title: "Rent",
        button: movieButtons.PayNow,
      });
    });

    // change Ui: don't click ->Stripe page; click -> show popup GJW+
    test(`SVOD: TV: Verify don't subscribe GJW+, can see 'Watch with GJW Premium' on details page, click ->Stripe page`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.genresViewAll({
        option: ["TV Series"],
      });
      await moviePage.verifyGenresPage({
        title: "TV Series",
        index: "1",
        locatorGenre: moviePage.movieTvGenresDetail,
      });
      // await moviePage.clickGJWPremiumOnTV({
      //   title: movieButtons.WatchWithPremiumSub,
      // });
      await moviePage.clickBtnGJWPre({
        option: movieButtons.WatchWithPremiumSub,
      });
      await moviePage.verifyPopupGJWPre();
    });

    // change UI: not display 'GJW Premium' pop-up. Click "Watch with Premium" => go to pay page
    // change UI:  Don't click "Watch with Premium" => go to pay page. Click show popup subscribe GJW+
    test(`SVOD: TV: Verify each episode when clicked will display 'GJW Premium' pop-up and plan choices.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.genresViewAll({
        option: ["TV Series"],
      });
      await moviePage.verifyGenresPage({
        title: "TV Series",
        index: "1",
        locatorGenre: moviePage.movieTvGenresDetail,
      });
      await moviePage.scrollDown();
      await moviePage.clickXPlansPremium();
      // await moviePage.clickPremiumTVseries({
      //   title: "Watch with Premium",
      //   locator: moviePage.buttonOnTV,
      // });
      // await moviePage.clickBtnGoToStripe({
      //   button: "Accept Offer",
      // });

      // await moviePage.clickBtnGoToStripe({
      //   button: "Watch with Premium",
      // });
      await moviePage.clickBtnGJWPre({
        button: movieButtons.WatchWithPremium,
      });
      await moviePage.verifyPopupGJWPre();
    });

    test(`SVOD: TV: Verify see 'Watch S{N} E{N}, it shows first episode of first season, 'Watch with GJW Premium' disappeared, can watch any episode in this TV series`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.genresViewAll({
        option: ["TV Series"],
      });
      await moviePage.verifyGenresPage({
        title: "TV Series",
        index: "1",
        locatorGenre: moviePage.movieTvGenresDetail,
      });
      await moviePage.watchPremiumTVseries({
        title: "Watch S1 E1",
      });
      await moviePage.scrollDown();
      await moviePage.clickPremiumTVseries({
        title: "S1E2",
        locator: moviePage.watchSeasonEpisodes,
      });
      await moviePage.clickBack();
    });

    test(`SVOD: TV: Verify if the TV series is both SVOD and TVOD, then 'Watch with GJW Premium'/'Buy Season'/'Buy Episode' buttons are displayed, 'Watch with GJW Premium'/'Buy Episode' button shows on each episode`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.playTestGJW3);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkTVisSVODandTVOD,
      });
      await moviePage.verifyGJWPreAndBuyTvOnBanner({
        titles: [
          movieButtons.WatchWithPremiumSub,
          movieButtons.BuySeason,
          movieButtons.BuyEpisodes,
        ],
      });
      await moviePage.scrollDown();
      await moviePage.verifyGJWPreAndBuyTvEpisode({
        buttons: [movieButtons.WatchWithPremium, movieButtons.BuyEpisode],
        visibilityType: VisibilityType.visible,
      });
    });

    test(`SVOD: TV: Verify after user subscribes GJW premium/purchases full season, all purchases options buttons are disappeared on the banner/trailer section and each episode.`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkTVisSVODandTVOD,
      });
      await moviePage.verifyDontSeeGJWPreAndBuyTvOnBanner({
        titles: [
          movieButtons.WatchWithPremiumSub,
          movieButtons.BuySeason,
          movieButtons.BuyEpisodes,
        ],
        buttonWatch: "Watch S1 E2",
      });
      await moviePage.scrollDown();
      await moviePage.verifyGJWPreAndBuyTvEpisode({
        buttons: [movieButtons.WatchWithPremium, movieButtons.BuyEpisodes],
        visibilityType: VisibilityType.notVisible,
      });
    });

    test(`SVOD: Movie: Verify after user successfully subscribes GJW premium, purchase options on this movie details page disappear, 'watch Now' button shows on movie banner, click to watch movie in full screen;`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifyDontSeeGJWPreAndBuyMovieOnBanner({
        titles: [movieButtons.WatchWithPremiumSub, movieButtons.Buy, movieButtons.Rent],
        option: movieButtons.WatchNow,
      });
      await moviePage.clickWatchMovieFullScreen({
        option: movieButtons.WatchNow,
      });
    });

    test(`SVOD: Options in case movie is both TVOD & SVOD: Verify 'Watch with GJW Premium'/'Buy'/'Rent' buttons are displayed on Movie Banner`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.playTestGJW3);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWPreAndBuyOrRentMovieOnBanner({
        titleGJW: movieButtons.WatchWithPremiumSub,
        titleBuy: [movieButtons.BuyHDMore, movieButtons.BuyHD],
        titleRent: [movieButtons.RentHDMore, movieButtons.RentHD],
      });
    });

    test(`AVOD: Once the 15-minute ad is shown, it won't play again even if the user rewinds to that point`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyAdsRunToFifteenMinutes({minutes: "15:00"});
    });

    test(`AVOD: Verify If the user fast forward, the latest missed ads should be shown right away before movie play resumes.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyMovieRunFastShowAds();
    });

    test(`AVOD: Verify If the user watched to 8 min, then forward to 35 min, then the ads at 30 min should bae shown right away.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyDisplayAdsStartToPerMinute({
        minuteFirst: "8:00",
        minuteSecond: "35:00",
      });
    });

    test(`AVOD: Verify user rewinds to 14 min, sees ads at 15 min, continues watching to 30 min (no ads), and sees next ad at 45 min. And rewinds, FE does not play latest missed ads, movie should play as usual.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser3);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyMovieRunFastShowAds();
      await moviePage.verifyDisplayAdsPerMinute({
        minuteFirst: "14:00",
        minuteSecond: "15:00",
      });
      await moviePage.seekToTime({minutes: "30:00"});
      await moviePage.verifyWithoutAds();
      await moviePage.seekToTime({minutes: "45:00"});
      await moviePage.verifyWithAds();
      await moviePage.verifyRewindAds();
    });

    test(`AVOD: Verify user refreshes movie and selects 'Continue to Watch', all ads reset and can replay. Preroll plays automatically, and the movie resumes from the last position.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyAdsMovieTV();
      await moviePage.movieTVTimeAdjustment({minutes: "12:00"});
      await moviePage.VerifyAdsResetOnRefreshMovie({
        option: "Continue watching",
        minutes: "15:00",
      });
    });

    test(`AVOD: Verify user leaves movie and selects 'Continue to Watch', all ads reset and can replay. Preroll plays automatically, and the movie resumes from the last position.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyAdsMovieTV();
      await moviePage.movieTVTimeAdjustment({minutes: "11:00"});
      await moviePage.VerifyAdsResetOnLeaveMovie({
        option: "Continue watching",
        minutes: "15:00",
      });
    });

    test(`AVOD: Verify user watched both 15min and 30min ads already, when he back to start, he won't see the 2 ads, but will see ads after that that he hasn't watched yet.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyAdsMovieTV();
      await moviePage.movieTVTimeAdjustment({minutes: "15:00"});
      await moviePage.verifyWithAds();
      await moviePage.seekToTime({minutes: "30:00"});
      await moviePage.verifyWithAds();
      await moviePage.seekToTime({minutes: "00:00"});
      await moviePage.seekToTime({minutes: "15:00"});
      await moviePage.verifyWithoutAds();
      await moviePage.seekToTime({minutes: "30:00"});
      await moviePage.verifyWithoutAds();
      await moviePage.seekToTime({minutes: "45:00"});
      await moviePage.verifyWithAds();
    });

    test(`AVOD: Verify user watch the movie till the end, and click replay, he will only have to watch ads that he hasn't watched yet.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.playUserAcc2);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyAdsMovieTV();
      await moviePage.clickTimeEndMovie({minutes: "15:00"});
    });

    test(`Continue Watching Section: Verify watched movie/TVseries, can see 'Continue Watching' section on GJW+ home; see img,progress bar; click watched movie/TV ->go to detail page`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.verifyContinueWatching({
        title: "Continue Watching",
      });
    });

    test(`Captions: Verify that regardless if movie has subtitle or not, do not display subtitle by default on the movie player.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.gjwNormalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.verifyContinueWatching({
        title: "Continue Watching",
      });
    });

    // (normal account) use this case when see movie banner with a "Go to movie" button
    test(`Share: Verify 'share' next to 'like', click share and verify information on share post movie`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.GoToMovie],
      });
      await moviePage.verifyShareMovieTV({
        locator: moviePage.shareTitle,
        title: "Share",
        option: "Share now",
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.post,
        index: "1",
      });
      await moviePage.scrollDown();
      await moviePage.verifyPostMovieTv({type: "Movie"});
      await moviePage.verifyMenuOption({
        option: AvatarMenu.signOut,
      });
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser);
      await moviePage.verifyPostFollowChannel({
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.followers,
        index: "1",
      });
      await moviePage.scrollDown();
      await moviePage.verifyPostMovieTv({type: "Movie"});
      await moviePage.verifyMenuOption({
        option: AvatarMenu.signOut,
      });
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.deletePost({
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.post,
        index: "1",
        option: "Delete post",
      });
    });

    test(`Share: Verify 'share' next to 'like', click share and verify information on share post TV`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.clickGenrePage({option: "TV Series", index: "1"});
      await moviePage.verifyShareMovieTV({
        locator: moviePage.shareTitle,
        title: "Share",
        option: "Share now",
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.post,
        index: "1",
      });
      await moviePage.scrollDown();
      await moviePage.verifyPostMovieTv({type: "TV"});
      await moviePage.verifyMenuOption({
        option: AvatarMenu.signOut,
      });
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser);
      await moviePage.verifyPostFollowChannel({
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.followers,
        index: "1",
      });
      await moviePage.scrollDown();
      await moviePage.verifyPostMovieTv({type: "TV"});
      await moviePage.verifyMenuOption({
        option: AvatarMenu.signOut,
      });
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.deletePost({
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.post,
        index: "1",
        option: "Delete post",
      });
    });

    test.skip(`Save & Like: Verify clicks 'like'; '+' button,'Save to collection' popup shows up; save movie/Tv in existing/new collections`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.GoToMovie],
      });
      await moviePage.verifyLikeAndSave({
        title: "Movie",
      });
      await moviePage.verifyMovieSaveCollection({
        pageOpt: AvatarMenu.myChannel,
        contentTitle: channelTabs.collections,
        index: "1",
        option: "For later",
        optionNew: "Movie",
      });
    });

    test(`Single Movie: Details Page: Verify visits the movie/TV details page, see top trailer/banner displayed fullscreen,  scroll down to check 'Episodes/More like this' and 'Details' tabs, some info displayed on top banner`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalAcc);
      await moviePage.clickGJWMovie();
      await moviePage.verifyGJWSaleOff();
      await moviePage.verifyDetailPage({
        title: [movieButtons.WatchWithPremiumSub],
      });
      await moviePage.subscribeCloseBtn.click();
      await moviePage.movieTVTitle.click();
      await moviePage.verifyBannerMovieTVDetail({
        locatorGenre: moviePage.movieTvGenresDetail,
        genreInDes: moviePage.movieTVGenresInDes,
        locator: moviePage.volumeMovieBtn,
        volumeSlider: moviePage.volumeSlider,
      });
      await moviePage.scrollDown();
      await moviePage.verifyInfoUnderBannerMovieTV();
    });

    test(`Single Movie: Continue: Verify movie detail page, Watch button will: if watched 100%: button shows "Watch again"`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.enNormalUser2);
      await moviePage.clickGJWMovie();
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkMovieFree,
      });
      await moviePage.playMovieTV.click();
      await moviePage.verifyWatchAgainWhenMovieTimeout({
        button: movieButtons.WatchAgain,
      });
    });

    test(`Single Movie: Continue: Verify movie detail page, Watch button will: if watched 100%: button shows "Watch again"(Chinese translation is same as "Continue Watching")`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser);
      await moviePage.clickGJWMovie();
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkMovieFreeTW,
      });
      await moviePage.clickWatchDetailMovieTV({option: "立即觀看"});
      await moviePage.verifyWatchAgainWhenMovieTimeout({
        button: "繼續觀看",
      });
    });

    test(`Single Movie: Continue: Verify if watched, but not 100%: button shows "Continue watching", and with the progress bar`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.wkNormalUser2);
      await moviePage.clickGJWMovie();
      await moviePage.clickWatchMovieFree({
        option: "Free",
        title: movieButtons.GoToMovie,
      });
      await moviePage.verifyMovieRunFastShowAds();
      await moviePage.verifyContinueWhenMovieTimeout({
        button: movieButtons.ContinueWatching,
      });
    });

    test(`Seasons & Episodes: Details Page: Description: Verify that the user can see the movie/TV title, resolution label, rating (if any), genre, synopsis, and Episodes/Details tab on the trailer or banner.`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.clickGenrePage({option: "TV Series", index: "1"});
      await moviePage.verifyMovieTVDetailPage({locatorGenre: moviePage.movieTvGenresDetail});
      await moviePage.verifyEpisodesAndDetail({
        titles: [movieDetailTabs.Episodes, movieDetailTabs.Details],
      });
    });

    test(`Seasons & Episodes: Details Page: Season Menu: Verify if TV series has more than one seasons, user see 'Season' dropdown button underneath TV series title, and see more some information. If TV series has one season, 'Season' dropdown button is hidden`, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.verifySeasonButton();
    });

    test(`Seasons & Episodes: Details Page: Episodes List: Verify if selected TV, go to detail, user see 'Episodes' tab. If selected season is finished, all episodes in the selected season are displayed. And user can see elements on each episode. `, async ({
      loginPage,
      moviePage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.normalUser);
      await moviePage.clickGJWMovie();
      await moviePage.clickGenrePage({option: "TV Series", index: "1"});
      await moviePage.verifyEpisodesList();
      await moviePage.verifyInfoEachEpisode();
    });

    test(`Seasons & Episodes: Buy Seaons: Verify that clicking the 'Buy Season' button opens a popup showing the cover, name, season number, episode count, and redirects to Stripe checkout after clicking 'Pay Now'.`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.userTestAnalytics3);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkMovieTvBuySeason,
      });
      await moviePage.clickBuySeasonOrEpisodes({button: movieButtons.BuySeason});
      await moviePage.verifyBuySeasonOrEpisodes({
        title: "Fantastic Friends",
        option: "Season 1 - 6 Episodes",
        payButton: movieButtons.PayNow,
      });
    });

    test(`Seasons & Episodes: Buy Episodes: Verify after click 'Buy episode N' button in the episode list, user sees a 'Buy' popup with the episode's cover and name, then is redirected to the Stripe checkout page after clicking 'Pay Now'.`, async ({
      loginPage,
      moviePage,
      videoDetailPage,
    }) => {
      await moviePage.loginAccount({loginPage}, loginData.userTestAnalytics3);
      await videoDetailPage.goToLinkVideo({
        url: urlVideo.urLinkMovieTvBuySeason,
      });
      await moviePage.clickBuySeasonOrEpisodes({button: movieButtons.BuyEpisodes});
      await moviePage.clickEpisodesDetail.click();
      await moviePage.verifyBuySeasonOrEpisodes({
        title: "S1E1 Saint Lucia with Maisie Williams",
        option: "50 min 30 s",
        payButton: movieButtons.PayNow,
      });
    });
  },
);
