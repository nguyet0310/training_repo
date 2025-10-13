import test from "@lib/BaseTest";
import {commonData} from "../../data/common";

test(
  `GFE-T3104, GFE-T3063, GFE-T3078, GFE-T3077, GFE-T3094, GFE-T3084, GFE-T3088, GFE-T3089, GFE-T3042, GFE-T3091, GFE-T3064 : Verify User can search shenyun, movies, episodes, playlist`,
  {tag: ["@prod", "@alpha", "@e2e"]},
  async ({basePage, searchPage, moviePage}) => {
    await basePage.navigateToURL();
    await searchPage.searchTerm({
      searchKey: commonData.shenYunName,
    });
    await searchPage.clickShowMoreChannel();
    await searchPage.verifyChannel({
      channelName: "Shen Yun",
    });
    await searchPage.gjwLogo.click();

    //search movies
    await searchPage.searchTerm({
      searchKey: commonData.movieName,
    });
    await searchPage.gotoMoviesFromSearchResults();
    await moviePage.scrollDown();
    await searchPage.verifyMovieDetail({
      movieTab: commonData.youMayLike,
    });

    await searchPage.gjwLogo.click();
    await searchPage.searchTerm({
      searchKey: commonData.episodesName,
    });
    await searchPage.gotoEpisodesFromSearchResults();
    await searchPage.verifyEpisodesDetail();

    //search playlist
    await searchPage.gjwLogo.click();
    await searchPage.searchTerm({
      searchKey: commonData.playlistName,
    });
    await searchPage.openPlaylistTab();
    await searchPage.openFullPlaylist();
    await searchPage.verifyPlaylistShow();
    await searchPage.goBack();
    await searchPage.playlistTitle.click();
    await searchPage.verifyPlaylistShow();
    await searchPage.goBack();
    await searchPage.summerChannelName.click();
    await searchPage.verifyChannel({
      channelName: "Summer Scent",
    });
  },
);
