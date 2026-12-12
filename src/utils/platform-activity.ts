import {
	type PlatformActivityCache,
	type PlatformActivitySnapshot,
	platformActivityConfig,
} from "../config/platformActivityConfig";
import { profileConfig } from "../config/profileConfig";
import cacheData from "../constants/platform-activity.json";

export function getPlatformGithubUsername(): string {
	return (
		platformActivityConfig.github.username.trim() ||
		profileConfig.links
			?.map(
				({ url }) => url.match(/^https:\/\/github\.com\/([\w-]+)\/?$/i)?.[1],
			)
			.find(Boolean) ||
		""
	);
}

export type PlatformActivityCard = Omit<
	PlatformActivitySnapshot,
	"updatedAt"
> & {
	id: "steam" | "waken" | "netease" | "github";
	name: string;
	icon: string;
	caption: string;
	empty: string;
	updatedAt?: string;
	contributions?: Record<string, number>;
};

export function getHomePlatformActivity(): PlatformActivityCard[] {
	if (!platformActivityConfig.enabled) return [];
	const cache: PlatformActivityCache = cacheData;
	const username = getPlatformGithubUsername();
	const github =
		cache.github?.account.toLowerCase() === username.toLowerCase()
			? cache.github
			: undefined;
	const expectedSteam =
		process.env.STEAM_ID?.trim() || platformActivityConfig.steam.id.trim();
	const steam = (
		expectedSteam
			? cache.steam?.account === expectedSteam
			: cache.steam?.vanity === platformActivityConfig.steam.vanity
	)
		? cache.steam
		: undefined;
	const { waken, netease } = platformActivityConfig;
	const playlist =
		cache.netease?.account === netease.playlistId ? cache.netease : undefined;

	return [
		{
			id: "steam",
			name: "Steam",
			icon: "fa7-brands:steam",
			caption: "近期游玩",
			empty: steam ? "暂无公开的近期游玩记录。" : "尚未同步 Steam 动态。",
			profileUrl: expectedSteam
				? `https://steamcommunity.com/profiles/${encodeURIComponent(expectedSteam)}/`
				: platformActivityConfig.steam.vanity
					? `https://steamcommunity.com/id/${encodeURIComponent(platformActivityConfig.steam.vanity)}/`
					: "",
			items: [],
			...steam,
			metrics: (steam?.metrics ?? []).filter(({ label }) => label !== "状态"),
		},
		{
			id: "waken",
			name: "Waken-wa",
			icon: "material-symbols:monitor-heart-outline-rounded",
			caption: "实时在线状态",
			empty: "",
			metrics: [],
			items: [],
			profileUrl: waken.profileUrl,
		},
		{
			id: "netease",
			name: "网易云音乐",
			icon: "material-symbols:music-note-rounded",
			caption: netease.playlistId ? "个人歌单" : "音乐收藏",
			empty: netease.playlistId ? "歌单曲目暂未同步。" : "暂无公开的音乐收藏。",
			metrics: [],
			profileUrl:
				netease.profileUrl ||
				(netease.playlistId
					? `https://music.163.com/playlist?id=${encodeURIComponent(netease.playlistId)}`
					: ""),
			items: playlist?.items ?? netease.items,
			updatedAt: playlist?.updatedAt,
		},
		{
			id: "github",
			name: "GitHub",
			icon: "fa7-brands:github",
			caption: "公开开发活动",
			empty: github ? "近期暂无公开推送。" : "尚未同步公开开发活动。",
			profileUrl: username
				? `https://github.com/${encodeURIComponent(username)}`
				: "",
			metrics: [],
			items: [],
			...github,
		},
	];
}
