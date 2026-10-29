import Key from "../i18nKey";
import type { Translation } from "../translation";

export const en: Translation = {
	[Key.home]: "Home",
	[Key.about]: "About",
	[Key.archive]: "Archive",
	[Key.search]: "Search",
	[Key.searchNoResults]: "No results found.",
	[Key.searchTypeSomething]: "Type something to search...",
	[Key.searchLoading]: "Searching...",
	[Key.searchError]: "Search is temporarily unavailable. Please try again.",
	[Key.pageGeneratedAt]: "Page generated",
	[Key.postsEmpty]: "Articles are being prepared. Please check back later.",
	[Key.searchRetry]: "Retry search",
	[Key.searchSummary]: "Summary",
	[Key.searchContent]: "Content",
	[Key.searchViewMore]: "View more results ({count} more)",
	[Key.other]: "Other",

	// Navbar menu groups
	[Key.navArticles]: "Articles",
	[Key.navSocial]: "Social",
	[Key.navMine]: "Mine",
	[Key.navAbout]: "About",
	[Key.navLinks]: "Links",
	[Key.all]: "All",

	[Key.tags]: "Tags",
	[Key.categories]: "Categories",
	[Key.allCategories]: "All Categories",
	[Key.allTags]: "All Tags",
	[Key.allSeries]: "All Series",
	[Key.recentPosts]: "Recent Posts",
	[Key.postList]: "Post List",
	[Key.tableOfContents]: "Table of Contents",
	[Key.tocEmpty]: "No table of contents on this page",
	[Key.music]: "Music",
	[Key.dynamic]: "Moments",
	[Key.latestDynamics]: "Latest Moments",
	[Key.moreDynamics]: "More moments",
	[Key.dynamicDescription]: "Short thoughts and everyday moments.",
	[Key.dynamicEmpty]: "No moments have been posted yet",
	[Key.dynamicSearch]: "Search moments...",
	[Key.dynamicNoResults]: "No matching moments found",
	[Key.dynamicLoading]: "Loading moments",
	[Key.dynamicAllYears]: "All years",
	[Key.dynamicLoadMore]: "Load more",
	[Key.dynamicBackToList]: "Back to moments",
	[Key.dynamicProfile]: "View {name}'s profile",
	[Key.dynamicPermalink]: "Permalink to this moment",
	[Key.dynamicCollapseGallery]: "Collapse",
	[Key.dynamicViewOriginal]: "View full size",
	[Key.dynamicPreviousImage]: "Previous image",
	[Key.dynamicNextImage]: "Next image",
	[Key.dynamicViewImage]: "View image {index}",
	[Key.dynamicSelectImage]: "Select image {index}",
	[Key.musicNoPlaying]: "No playing",
	[Key.musicLyrics]: "Lyrics",
	[Key.musicVolume]: "Volume",
	[Key.musicPlayMode]: "Switch Play Mode",
	[Key.musicPrev]: "Previous",
	[Key.musicNext]: "Next",
	[Key.musicPlaylist]: "Playlist",
	[Key.musicNoLyrics]: "No lyrics available",
	[Key.musicLoadingLyrics]: "Loading lyrics...",
	[Key.musicFailedLyrics]: "Failed to load lyrics",
	[Key.musicNoSongs]: "No songs",
	[Key.musicError]: "Player Error",
	[Key.musicPlayFailed]: "Playback failed",
	[Key.musicPlay]: "Play",
	[Key.musicPause]: "Pause",
	[Key.musicProgress]: "Playback Progress",
	[Key.musicCover]: "Cover",
	[Key.musicNoCover]: "No cover available",
	[Key.musicAudioPlayer]: "Audio Player",
	[Key.musicFloatingLyrics]: "Floating Lyrics",
	[Key.musicCloseFloatingLyrics]: "Close floating lyrics",

	// Announcement
	[Key.announcement]: "Announcement",
	[Key.announcementClose]: "Close",

	[Key.comments]: "Comments",
	[Key.commentSection]: "Comments",
	[Key.commentSubtitle]: "Share your thoughts and discuss with everyone",
	[Key.commentNotConfigured]: "Comment system not configured",
	[Key.guestbookCommentHint]:
		"You have not enabled the comment system in the configuration file yet. After enabling it, visitors will be able to leave messages here",
	[Key.friends]: "Friends",
	[Key.friendsDescription]:
		"Here are my friends, welcome to visit and communicate with each other",
	[Key.searchFriends]: "Search friends...",
	[Key.friendsEmpty]: "No friends yet.",
	[Key.booknav]: "Bookmark Nav",
	[Key.booknavDescription]:
		"A curated collection of useful sites, organized by category.",
	[Key.searchBooknav]: "Search bookmarks...",
	[Key.booknavEmpty]: "No bookmarks yet.",

	// Project showcase
	[Key.projects]: "Projects",
	[Key.projectsDescription]: "Here are the projects I've built",
	[Key.projectDetails]: "View details",
	[Key.projectBack]: "Back to projects",
	[Key.projectEmpty]: "No projects yet",
	[Key.projectSearch]: "Search projects",
	[Key.projectStatusPlanning]: "Planning",
	[Key.projectStatusDeveloping]: "In Development",
	[Key.projectStatusPublished]: "Published",
	[Key.projectStatusArchived]: "Archived",
	[Key.guestbook]: "Guestbook",
	[Key.guestbookDescription]:
		"Welcome to leave your mark here, share your thoughts and suggestions",
	[Key.untitled]: "Untitled",
	[Key.uncategorized]: "Uncategorized",
	[Key.noTags]: "No Tags",

	[Key.wordCount]: "word",
	[Key.wordsCount]: "words",
	[Key.minuteCount]: "minute",
	[Key.minutesCount]: "minutes",
	[Key.postCount]: "post",
	[Key.postsCount]: "posts",
	[Key.tagsCount]: "tags",
	[Key.noData]: "No data yet",

	[Key.themeColor]: "Theme Color",

	[Key.lightMode]: "Light",
	[Key.darkMode]: "Dark",
	[Key.systemMode]: "System",

	[Key.more]: "More",
	[Key.collapse]: "Collapse",

	[Key.author]: "Author",
	[Key.publishedAt]: "Published at",
	[Key.updatedAt]: "Updated at",
	[Key.readTime]: "Read time",
	[Key.license]: "License",
	[Key.bangumi]: "Bangumi",

	// Bangumi Filter and Status Text
	[Key.bangumiTitle]: "My Bangumi",
	[Key.bangumiSubtitle]: "Record my ACG journey",
	[Key.bangumiFilterAll]: "All",
	[Key.bangumiFilterWatched]: "Watched",
	[Key.bangumiFilterWatching]: "Watching",
	[Key.bangumiFilterWish]: "Wish",
	[Key.bangumiFilterOnHold]: "On Hold",
	[Key.bangumiFilterDropped]: "Dropped",
	[Key.bangumiFilterGamePlayed]: "Played",
	[Key.bangumiFilterGamePlaying]: "Playing",
	[Key.bangumiFilterGameWish]: "Wish to Play",
	[Key.bangumiFilterBookRead]: "Read",
	[Key.bangumiFilterBookReading]: "Reading",
	[Key.bangumiFilterBookWish]: "Wish to Read",
	[Key.bangumiFilterMusicListened]: "Listened",
	[Key.bangumiFilterMusicListening]: "Listening",
	[Key.bangumiFilterMusicWish]: "Wish to Listen",
	[Key.bangumiStatusWish]: "Wish",
	[Key.bangumiStatusWatched]: "Watched",
	[Key.bangumiStatusWatching]: "Watching",
	[Key.bangumiStatusOnHold]: "On Hold",
	[Key.bangumiStatusDropped]: "Dropped",
	[Key.bangumiStatusGameWish]: "Wish to Play",
	[Key.bangumiStatusGamePlayed]: "Played",
	[Key.bangumiStatusGamePlaying]: "Playing",
	[Key.bangumiStatusBookWish]: "Wish to Read",
	[Key.bangumiStatusBookRead]: "Read",
	[Key.bangumiStatusBookReading]: "Reading",
	[Key.bangumiStatusMusicWish]: "Wish to Listen",
	[Key.bangumiStatusMusicListened]: "Listened",
	[Key.bangumiStatusMusicListening]: "Listening",
	[Key.bangumiStatusUnknown]: "Unknown",
	[Key.bangumiNoData]: "No Data",
	[Key.bangumiNoDataDescription]: "No items in this category",
	[Key.bangumiEmpty]: "No Data",
	[Key.bangumiEmptyReason]:
		"Possible reasons: username does not exist, network connection issue, or API limit",
	[Key.bangumiFetchError]: "Bangumi Data Fetch Failed",
	[Key.bangumiFetchErrorDesc]:
		"Failed to fetch data from Bangumi API during build. This page is temporarily unavailable.",
	[Key.bangumiUsername]: "Username",
	[Key.bangumiApi]: "API",
	[Key.bangumiConfigTip]:
		"Tip: Please set the correct Bangumi username in the page configuration",
	[Key.bangumiPrevPage]: "Previous",
	[Key.bangumiNextPage]: "Next",
	[Key.bangumiCurrentPage]: "Page",
	[Key.bangumiTotalPages]: "of",
	[Key.bangumiPage]: "page",

	// Bangumi Categories
	[Key.bangumiCategoryBook]: "Book",
	[Key.bangumiCategoryAnime]: "Anime",
	[Key.bangumiCategoryMusic]: "Music",
	[Key.bangumiCategoryGame]: "Game",
	[Key.bangumiCategoryReal]: "Real",

	// Bangumi Data Update
	[Key.bangumiLastUpdated]: "Data updated on",
	[Key.bangumiUpdatedAt]: "Build time",
	[Key.bangumiDataStatic]: "Static data",

	// VNDB
	[Key.vndb]: "VNDB",
	[Key.vndbSubtitle]: "My visual novel list from VNDB",
	[Key.vndbFilterAll]: "All",
	[Key.vndbFilterVoted]: "Voted",
	[Key.vndbFilterUnvoted]: "Unvoted",
	[Key.vndbFilterNotes]: "With notes",
	[Key.vndbStatusWishlist]: "Wishlist",
	[Key.vndbStatusPlaying]: "Playing",
	[Key.vndbStatusFinished]: "Finished",
	[Key.vndbStatusStalled]: "Stalled",
	[Key.vndbStatusDropped]: "Dropped",
	[Key.vndbStatusUnknown]: "Unknown",
	[Key.vndbNoData]: "No Data",
	[Key.vndbNoDataDescription]: "No items in this category",
	[Key.vndbEmpty]: "No Data",
	[Key.vndbEmptyReason]:
		"Possible reasons: user ID does not exist, list is private, network issue, or API limit",
	[Key.vndbFetchError]: "VNDB Data Fetch Failed",
	[Key.vndbFetchErrorDesc]:
		"Failed to fetch data from VNDB API during build. This page is temporarily unavailable.",
	[Key.vndbNotConfigured]: "VNDB User ID Not Configured",
	[Key.vndbNotConfiguredDesc]:
		"Please configure your VNDB user ID in src/config/siteConfig.ts",
	[Key.vndbLastUpdated]: "Data updated on",
	[Key.vndbVotes]: "votes",
	[Key.vndbLengthVeryShort]: "Very short",
	[Key.vndbLengthShort]: "Short",
	[Key.vndbLengthMedium]: "Medium",
	[Key.vndbLengthLong]: "Long",
	[Key.vndbLengthVeryLong]: "Very long",

	// Anime Tracking - Bilibili

	// Anime Tracking - Shared components

	// Moments
	[Key.moments]: "Moments",
	[Key.recentMoments]: "Recent Moments",
	[Key.recentLife]: "Recent Records",
	[Key.recentItems]: "Recent Updates",

	// Changelog
	[Key.changelog]: "Changelog",
	[Key.changelogTitle]: "Changelog",
	[Key.changelogSubtitle]:
		"Tracking feature iterations, bug fixes, and important changes",
	[Key.changelogAll]: "All",
	[Key.changelogFeature]: "Feature",
	[Key.changelogImprovement]: "Improvement",
	[Key.changelogFix]: "Fix",
	[Key.changelogRemoval]: "Removal",
	[Key.changelogNoData]: "No changelog entries yet",

	// Bookshelf Page
	[Key.books]: "Bookshelf",
	[Key.booksTitle]: "My Bookshelf",
	[Key.booksSubtitle]:
		"Tracking my reading journey, sharing the beauty of books.",
	[Key.bookshelfReading]: "Reading",
	[Key.bookshelfRead]: "Read",
	[Key.bookshelfWantRead]: "Want to Read",
	[Key.booksNoData]: "No books on the shelf yet",

	// Movies & Music Page
	[Key.moviesGames]: "Movies & Music",
	[Key.moviesGamesTitle]: "Movies & Music",
	[Key.moviesGamesSubtitle]: "Movies, shows, and music I've enjoyed.",
	[Key.moviesGamesTabAll]: "All",
	[Key.moviesGamesTabMovie]: "Movies",
	[Key.moviesGamesTabTV]: "TV Shows",
	[Key.moviesGamesTabAnime]: "Anime",
	[Key.moviesGamesTabDocumentary]: "Documentaries",
	[Key.moviesGamesTabGame]: "Games",
	[Key.moviesGamesTabMusic]: "Music",
	[Key.moviesGamesNoData]: "No content yet",
	[Key.moviesGamesDoubanRating]: "Douban Rating",
	[Key.moviesGamesTracklist]: "Tracklist",

	// Games Page (platform game library)
	[Key.games]: "Games",
	[Key.gamesTitle]: "My Game Library",
	[Key.gamesSubtitle]:
		"Games I've played across platforms, with playtime and achievement progress.",
	[Key.gamesTabAll]: "All",
	[Key.gamesPlaytime]: "Playtime",
	[Key.gamesLastPlayed]: "Last played",
	[Key.gamesAchievements]: "Achievements",
	[Key.gamesNoData]: "No game data yet",
	[Key.gamesStoreLink]: "Store link",

	// Music Page
	[Key.musicPage]: "Music",
	[Key.musicPageTitle]: "My Music",
	[Key.musicPageSubtitle]: "Music I love, and stories in the melodies.",
	[Key.musicPageNoData]: "No music entries yet",
	// Music genre categories
	[Key.musicGenreAll]: "All",
	[Key.musicGenreRnBSoul]: "R&B/Soul",
	[Key.musicGenreHipHopRap]: "Hip-Hop/Rap",
	[Key.musicGenrePop]: "Pop",
	[Key.musicGenreIndieAlt]: "Indie/Alternative",
	[Key.musicGenreLatinWorld]: "Latin/World",
	[Key.musicGenreFolk]: "Folk",
	[Key.musicGenreRock]: "Rock",
	[Key.musicGenreElectronic]: "Electronic",
	[Key.musicGenreSoundtrack]: "Soundtrack",

	// Pagination
	[Key.paginationFirst]: "First",
	[Key.paginationPrev]: "Previous",
	[Key.paginationNext]: "Next",
	[Key.paginationLast]: "Last",
	[Key.paginationPage]: "Page",
	[Key.paginationOf]: "of",
	[Key.paginationTotal]: ", Total",
	[Key.paginationRecords]: " records",
	[Key.paginationJump]: "Jump to page",

	// 404 Page
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "Page Not Found",
	[Key.notFoundDescription]:
		"Sorry, the page you visited does not exist or has been moved.",
	[Key.backToHome]: "Back to Home",

	// RSS Page
	[Key.rss]: "RSS Feed",
	[Key.rssDescription]: "Subscribe to get latest updates",
	[Key.rssSubtitle]:
		"Subscribe via RSS to get the latest articles and updates imediately",
	[Key.rssLink]: "RSS Link",
	[Key.rssCopyToReader]: "Copy link to your RSS reader",
	[Key.rssCopyLink]: "Copy Link",
	[Key.rssLatestPosts]: "Latest Posts",
	[Key.rssWhatIsRSS]: "What is RSS?",
	[Key.rssWhatIsRSSDescription]:
		"RSS (Really Simple Syndication) is a standard format for publishing frequently updated content. With RSS, you can:",
	[Key.rssBenefit1]:
		"Get the latest website content in time without manually visiting",
	[Key.rssBenefit2]: "Manage subscriptions to multiple websites in one place",
	[Key.rssBenefit3]: "Avoid missing important updates and articles",
	[Key.rssBenefit4]: "Enjoy an ad-free, clean reading experience",
	[Key.rssHowToUse]:
		"It is recommended to use Feedly, Inoreader or other RSS readers to subscribe to this site.",
	[Key.rssCopied]: "RSS link copied to clipboard!",
	[Key.rssCopyFailed]: "Copy failed, please copy the link manually",

	// Atom Page
	[Key.atom]: "Atom Feed",
	[Key.atomDescription]: "Subscribe to get latest updates",
	[Key.atomSubtitle]:
		"Subscribe via Atom to get the latest articles and updates immediately",
	[Key.atomLink]: "Atom Link",
	[Key.atomCopyToReader]: "Copy link to your Atom reader",
	[Key.atomCopied]: "Atom link copied to clipboard!",

	// Last Modified Time Card
	[Key.lastModifiedPrefix]: "Last updated on ",
	[Key.lastModifiedOutdated]: "Some content may be outdated",
	[Key.lastModifiedDaysAgo]: "{days} days ago",
	[Key.year]: "year",
	[Key.month]: "month",
	[Key.day]: "day",
	[Key.hour]: "hour",
	[Key.minute]: "minute",
	[Key.second]: "second",

	// Page Views Statistics
	[Key.pageViews]: "Views",
	[Key.pageViewsLoading]: "Loading...",
	[Key.pageViewsError]: "Stats unavailable",

	// Pinned
	[Key.pinned]: "Pinned",

	// Related Posts
	[Key.relatedPosts]: "Related Posts",
	[Key.randomPosts]: "Random Posts",
	[Key.smartRecommend]: "Smart",
	[Key.randomRecommend]: "Random",
	[Key.noRelatedPosts]: "No related posts",
	[Key.noRandomPosts]: "No random posts",

	// Article Series
	[Key.series]: "Series",
	[Key.seriesPartOf]: "Part of series",
	[Key.seriesPart]: "Part {n}",
	[Key.seriesThisArticle]: "This article",
	[Key.noSeries]: "No series yet",

	// Encrypted
	[Key.postEncrypted]: "This post is encrypted",

	// Wallpaper Mode
	[Key.wallpaperMode]: "Wallpaper Mode",
	[Key.wallpaperBannerMode]: "Banner Wallpaper",
	[Key.wallpaperFullscreenMode]: "Fullscreen Wallpaper",
	[Key.fullscreenLayout]: "Fullscreen Layout",
	[Key.fullscreenClassicLayout]: "Classic",
	[Key.fullscreenHeroLayout]: "Hero",
	[Key.wallpaperOverlayMode]: "Overlay Wallpaper",
	[Key.wallpaperNoneMode]: "None Wallpaper",

	// Wallpaper Settings
	[Key.wallpaperSettings]: "Wallpaper Settings",
	[Key.wallpaperTitle]: "Home Wallpaper Title",
	[Key.wallpaperCarousel]: "Wallpaper Carousel",
	[Key.wavesAnimation]: "Waves Animation",
	[Key.gradientTransition]: "Gradient Transition",
	[Key.sakuraEffect]: "Sakura Effect",
	[Key.effectsSettings]: "Effects Settings",
	[Key.overlaySettings]: "Transparency Settings",
	[Key.overlayOpacity]: "Wallpaper Opacity",
	[Key.overlayBlur]: "Background Blur",
	[Key.overlayCardOpacity]: "Card Opacity",

	// Settings Panel Tabs
	[Key.settingsTabAppearance]: "Appearance",
	[Key.settingsTabWallpaper]: "Wallpaper",
	[Key.settingsTabEffects]: "Effects",

	// Card Style
	[Key.cardSettings]: "Card Style",
	[Key.cardBorder]: "Card Border & Shadow",
	[Key.cardFollowTheme]: "Card Follow Theme Color",

	// Post List Layout
	[Key.postListLayout]: "Post List Layout",
	[Key.postListLayoutList]: "List",
	[Key.postListLayoutGrid]: "Grid",

	// Sponsor Page
	[Key.sponsor]: "Sponsor",
	[Key.sponsorTitle]: "Support Me",
	[Key.sponsorDescription]:
		"If my content has been helpful to you, welcome to sponsor me through the following methods. Your support is the driving force for my continued creation!",
	[Key.sponsorMethods]: "Payment Methods",
	[Key.sponsorList]: "Sponsors",
	[Key.sponsorEmpty]: "No sponsors yet",
	[Key.sponsorAmount]: "Amount",
	[Key.sponsorDate]: "Date",
	[Key.sponsorMessage]: "Message",
	[Key.sponsorAnonymous]: "Anonymous",
	[Key.scanToSponsor]: "Scan to Sponsor",
	[Key.sponsorGoTo]: "Go to Sponsor",
	[Key.sponsorButton]: "Support & Share",
	[Key.sponsorButtonText]:
		"If this article helped you, please share or support!",

	[Key.shareOnSocial]: "Share Article",
	[Key.shareOnSocialDescription]:
		"If this article helped you, please share it with others!",

	// Site Statistics
	[Key.siteStats]: "Site Statistics",
	[Key.siteStatsPostCount]: "Posts",
	[Key.siteStatsDynamicCount]: "Moments",
	[Key.siteStatsCategoryCount]: "Categories",
	[Key.siteStatsTagCount]: "Tags",
	[Key.siteStatsTotalWords]: "Total Words",
	[Key.siteStatsRunningDays]: "Running Days",
	[Key.siteStatsLastUpdate]: "Last Activity",
	[Key.siteStatsDaysAgo]: "{days} days ago",
	[Key.siteStatsDays]: "{days} days",

	// Personal homepage (GUAVA DISPATCH)
	[Key.homeNow]: "Now",
	[Key.homeFeatured]: "This Issue",
	[Key.homeRecentDynamic]: "Latest Updates",
	[Key.homePortalIndex]: "Life Index",
	[Key.homeRandomPost]: "Surprise Me",
	[Key.homeAllPosts]: "All Posts",
	[Key.homeViewAll]: "View all",
	[Key.homeReadArticle]: "Read article",
	[Key.homeStats]: "Colophon",
	[Key.homeStatsCities]: "Cities visited",
	[Key.today]: "Today",

	// Site Info
	[Key.siteInfo]: "Site Info",
	[Key.siteInfoBuildTime]: "Build Time",
	[Key.siteInfoBuildPlatform]: "Build Platform",
	[Key.siteInfoBlogVersion]: "Blog Version",
	[Key.siteInfoAstroVersion]: "Astro Version",
	[Key.siteInfoNodeVersion]: "Node Version",
	[Key.siteInfoPnpmVersion]: "pnpm Version",
	[Key.siteInfoSystem]: "System",
	[Key.siteInfoExpand]: "Show build info",
	[Key.siteInfoCollapse]: "Hide build info",
	[Key.siteInfoDomain]: "Domain",
	[Key.siteInfoLicense]: "License",

	// Calendar Component
	[Key.calendarSunday]: "Sun",
	[Key.calendarMonday]: "Mon",
	[Key.calendarTuesday]: "Tue",
	[Key.calendarWednesday]: "Wed",
	[Key.calendarThursday]: "Thu",
	[Key.calendarFriday]: "Fri",
	[Key.calendarSaturday]: "Sat",
	[Key.calendarJanuary]: "Jan",
	[Key.calendarFebruary]: "Feb",
	[Key.calendarMarch]: "Mar",
	[Key.calendarApril]: "Apr",
	[Key.calendarMay]: "May",
	[Key.calendarJune]: "Jun",
	[Key.calendarJuly]: "Jul",
	[Key.calendarAugust]: "Aug",
	[Key.calendarSeptember]: "Sep",
	[Key.calendarOctober]: "Oct",
	[Key.calendarNovember]: "Nov",
	[Key.calendarDecember]: "Dec",
	[Key.calendar]: "Site Calendar",
	[Key.calendarHeatmapWeek]: "Week {week} of {month}, {count} posts",
	[Key.advertisement]: "Advertisement",

	[Key.shareArticle]: "Share",
	[Key.generatingPoster]: "Generating Poster...",
	[Key.copied]: "Copied",
	[Key.copyLink]: "Copy Link",
	[Key.savePoster]: "Save Poster",
	[Key.scanToRead]: "Scan to Read",

	// Code Block Collapsible Configuration
	[Key.codeCollapsibleShowMore]: "Show more",
	[Key.codeCollapsibleShowLess]: "Show less",
	[Key.codeCollapsibleExpanded]: "Code block expanded",
	[Key.codeCollapsibleCollapsed]: "Code block collapsed",

	// Gallery Page
	[Key.gallery]: "Gallery",
	[Key.galleryDescription]: "Capturing beautiful moments in life",
	[Key.galleryPhotos]: "photos",
	[Key.galleryAlbums]: "albums",
	[Key.galleryNoAlbums]: "No albums yet",
	[Key.galleryBackToAlbums]: "Back to albums",
	[Key.galleryEnterAlbum]: "Enter album",
	[Key.searchAlbums]: "Search albums...",

	// Password Protection
	[Key.passwordProtected]: "Password Protected",
	[Key.passwordProtectedDesc]:
		"This content is password protected. Please enter the password to view.",
	[Key.passwordHint]: "Hint",
	[Key.passwordPlaceholder]: "Enter password",
	[Key.passwordSubmit]: "Unlock",
	[Key.passwordError]: "Incorrect password, please try again.",
	[Key.passwordProtectedRss]:
		"This article is encrypted. Please visit the website to view it.",

	// Background video player
	[Key.videoPlay]: "Play background video",
	[Key.videoPause]: "Pause background video",
	[Key.videoPrev]: "Previous video",
	[Key.videoNext]: "Next video",
	[Key.videoLoadError]: "Video failed to load",

	// Immersive Reading
	[Key.immersiveReading]: "Immersive Reading",
	[Key.enterImmersiveReading]: "Enter Immersive Reading",
	[Key.exitImmersiveReading]: "Exit Immersive Reading",
	[Key.tocExpand]: "Expand directory",
	[Key.tocCollapse]: "Collapse directory",
};
