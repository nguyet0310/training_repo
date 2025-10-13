const {join} = require("path");

export class HelperActions {
  getFullPath(relativePath: string) {
    return join(process.cwd(), relativePath);
  }
}

export const enum ContentType {
  video = "Upload Video",
  short = "Upload Shorts",
  article = "Add Article",
  premiere = "Create Premiere",
  livestream = "Schedule Stream",
}

export const enum Timer {
  XS = 1000, // 1 second
  SS = 2000, // 2 seconds
  SM = 5000, // 5 seconds
  S = 15000, // 15 seconds
  M = 30000, // 30 seconds
  XM = 60000, // 1 minute
  L = 120000, // 2 minutes
  XL = 300000, // 5 minutes
  MXL = 360000, // 6 minutes
  XXL = 600000, // 10 minutes
  XXXL = 900000, // 15 minutes
}

export const enum LeftMenu {
  playlist = "playlists",
  content = "content",
  comment = "comments",
}
export const enum LeftMenuDetail {
  comment = "Comments",
  subtitle = "Subtitles",
}
export const enum ContentDetails {
  category = "Autos",
  categoryChange = "Arts",
  contentLang = "English",
  contentLangChange = "Tiếng Việt",
  audience = "no",
  articleContent = "This is a test article",
  disableComment = "Disable comments",
  offComment = "comment_disabled",
  liveChat = "Live Chat",
  holdAllComment = "Hold all comments",
  schedule = "Schedule",
  thumbnail = "Thumbnail",
  capture = "Click to start the capturing process",
}

export const enum Visibility {
  public = "Public",
  private = "Private",
  unlisted = "Unlisted",
  draft = "Draft",
}
export const enum FilterResults {
  noResult = "No result",
}

export const enum FilterVisibility {
  public = "Visibility: Public",
  private = "Visibility: Private",
  unlisted = "Visibility: Unlisted",
  draft = "Visibility: Draft",
}

export const enum Content {
  video = "Videos",
  premieres = "Premieres",
  livestream = "Live Streams",
}

export const enum ContentTitle {
  languageTitle = "Content Language",
  category = "Category",
  visibility = "Visibility",
  premiered = "Premiered",
  upcoming = "Upcoming",
}

export const enum Button {
  cancel = "Cancel",
  save = "Save",
  share = "Share",
  delete = "Delete",
  download = "Download",
  leave = "Leave page",
}

export const enum text {
  channel = "channel",
  hashtag = "hashtag",
  new = "news",
}
export const enum Policy {
  term = "Terms of Use",
  community = "Community Guidelines",
}
export const enum characters {
  shortCharacters = "a",
}

export const enum ContentPost {
  video = "video",
  short = "short",
  photo = "photo",
}
export const enum ButtonContentPost {
  video = "post-video",
  photo = "post-photo",
  poll = "post-poll",
}
export const contentWithInput = [
  "postTitle",
  "postWallpaper",
  "postVideo",
  "postShort",
  "postMultiplePhoto",
  "postPhoto",
  "postStick",
] as const;

export const enum MovieMenu {
  free = "Free",
  courses = "Courses",
  epic = "Epic",
  subscription = "Subscription",
  purchased = "Purchased",
  kid = "Kids",
  liveTv = "Live TV",
}

export const MovieTVGenres = [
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
  "Musical & Dance",
  "Kids & Family",
  "Biographical (Biopic)",
  "Animated",
  "Crime",
] as const;

export const MovieRating = [
  "Not Rated",
  "n/a",
  "PG-13",
  "TV-PG",
  "TV-G",
  "TV-Y",
  "TV-14",
  "TV-Y7",
  "Passed",
  "Unrated",
  "Approved",
  "NR",
  "G",
  "PG",
] as const;

export const CTAbuttonMovie = [
  "Watch with Premium",
  "Watch with Premium Subscription",
  "Go to movie",
  "Go to series",
  "Buy or Rent",
] as const;

export const enum VisibilityType {
  visible = "visible",
  notVisible = "notVisible",
}
