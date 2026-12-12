export type PlatformActivityItem = {
	title: string;
	detail?: string;
	href?: string;
	imageUrl?: string;
};

type CuratedActivity = {
	profileUrl: string;
	items: PlatformActivityItem[];
};

export type PlatformActivitySnapshot = {
	profileUrl: string;
	updatedAt: string;
	metrics: { label: string; value: string }[];
	items: PlatformActivityItem[];
};

type AccountSnapshot = PlatformActivitySnapshot & { account: string };
export type PlatformActivityCache = {
	github?: AccountSnapshot & { contributions?: Record<string, number> };
	steam?: AccountSnapshot & { vanity?: string };
	netease?: AccountSnapshot;
};

export const platformActivityHref = "/#platform-activity";

export const platformActivityConfig: {
	enabled: boolean;
	github: { username: string };
	steam: { id: string; vanity: string };
	waken: { profileUrl: string };
	netease: CuratedActivity & { playlistId: string };
} = {
	enabled: true,
	// 留空时沿用 profileConfig 中的 GitHub 主页。
	github: { username: "" },
	// 也可通过 STEAM_ID 提供，Web API Key 只从 STEAM_API_KEY 读取。
	steam: { id: "", vanity: "Kinley7" },
	waken: { profileUrl: "https://waken.kinley7.cn/" },
	netease: { profileUrl: "", items: [], playlistId: "957385831" },
};
