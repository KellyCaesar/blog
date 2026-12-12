import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { musicPlayerConfig } from "../src/config/musicConfig";
import {
	type PlatformActivityCache,
	type PlatformActivityItem,
	type PlatformActivitySnapshot,
	platformActivityConfig,
} from "../src/config/platformActivityConfig";
import { getPlatformGithubUsername } from "../src/utils/platform-activity";
import {
	fetchSteamJson,
	resolveSteamAccount,
} from "../src/utils/steam-activity";

const output = new URL(
	"../src/constants/platform-activity.json",
	import.meta.url,
);

async function fetchJson<T>(
	url: URL | string,
	headers: Record<string, string> = {},
): Promise<T> {
	const response = await fetch(url, {
		headers,
		signal: AbortSignal.timeout(5000),
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return response.json() as Promise<T>;
}

async function fetchGithub(
	account: string,
): Promise<NonNullable<PlatformActivityCache["github"]>> {
	const base = `https://api.github.com/users/${encodeURIComponent(account)}`;
	const headers: Record<string, string> = {
		Accept: "application/vnd.github+json",
	};
	if (process.env.GITHUB_TOKEN)
		headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const [profile, events, repos] = await Promise.all([
		fetchJson<{ public_repos: number; followers: number }>(base, headers),
		fetchJson<{ type: string; created_at: string; repo: { name: string } }[]>(
			`${base}/events/public?per_page=30`,
			headers,
		),
		fetchJson<{ language: string | null; fork: boolean }[]>(
			`${base}/repos?sort=pushed&per_page=20&type=owner`,
			headers,
		),
	]);
	const pushes = events.filter((event) => event.type === "PushEvent");
	const repositories = new Map<string, PlatformActivityItem>();
	for (const { repo, created_at } of pushes) {
		if (repositories.has(repo.name) || !/^[\w.-]+\/[\w.-]+$/.test(repo.name))
			continue;
		repositories.set(repo.name, {
			title: repo.name,
			detail: created_at.slice(0, 10),
			href: `https://github.com/${repo.name}`,
		});
	}
	const languages = new Map<string, number>();
	for (const { language, fork } of repos) {
		if (language && !fork)
			languages.set(language, (languages.get(language) ?? 0) + 1);
	}
	const [topLanguage] = [...languages].sort((a, b) => b[1] - a[1]);
	return {
		account,
		profileUrl: `https://github.com/${encodeURIComponent(account)}`,
		updatedAt: new Date().toISOString(),
		metrics: [
			{ label: "公开仓库", value: String(profile.public_repos) },
			{ label: "关注者", value: String(profile.followers) },
			{ label: "近 30 条公开事件中的推送", value: String(pushes.length) },
			...(topLanguage
				? [{ label: "近期仓库常用语言", value: topLanguage[0] }]
				: []),
		],
		items: [...repositories.values()].slice(0, 6),
	};
}

async function fetchSteam(
	key: string,
	id?: string,
): Promise<NonNullable<PlatformActivityCache["steam"]>> {
	const account = await resolveSteamAccount(key, id);
	const recent = await fetchSteamJson<{
		response: {
			games?: { appid: number; name: string; playtime_2weeks: number }[];
			total_count?: number;
		};
	}>("IPlayerService/GetRecentlyPlayedGames/v1/", key, { steamid: account });
	const games = recent.response.games ?? [];
	const hours = (minutes: number) => `${(minutes / 60).toFixed(1)} 小时`;
	const metrics: PlatformActivitySnapshot["metrics"] = [];
	if (recent.response.total_count !== undefined) {
		metrics.push({
			label: "近两周游玩",
			value: hours(games.reduce((sum, game) => sum + game.playtime_2weeks, 0)),
		});
	}
	return {
		account,
		profileUrl: `https://steamcommunity.com/profiles/${encodeURIComponent(account)}/`,
		vanity: /^\d{17}$/.test(id || platformActivityConfig.steam.id)
			? undefined
			: platformActivityConfig.steam.vanity,
		updatedAt: new Date().toISOString(),
		metrics,
		items: games.slice(0, 6).map((game) => ({
			title: game.name,
			detail: hours(game.playtime_2weeks),
			href: `https://store.steampowered.com/app/${game.appid}/`,
			imageUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appid}/header.jpg`,
		})),
	};
}

async function fetchGithubContributions(
	account: string,
): Promise<Record<string, number>> {
	const url = `https://github.com/users/${encodeURIComponent(account)}/contributions`;
	const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
	if (!response.ok) throw new Error(`GitHub calendar HTTP ${response.status}`);
	const first = new Date();
	first.setUTCDate(first.getUTCDate() - first.getUTCDay() - 11 * 7);
	const start = first.toISOString().slice(0, 10);
	const end = new Date().toISOString().slice(0, 10);
	const entries = new Map<string, number>();
	for (const [tag] of (await response.text()).matchAll(/<td\b[^>]*>/gi)) {
		const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
		const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
		if (date && level !== undefined && date >= start && date <= end)
			entries.set(date, Number(level));
	}
	if (entries.size < 70)
		throw new Error("Incomplete GitHub contribution calendar");
	return Object.fromEntries(
		[...entries].sort(([a], [b]) => a.localeCompare(b)),
	);
}

async function fetchNetease(
	account: string,
): Promise<NonNullable<PlatformActivityCache["netease"]>> {
	const meting = musicPlayerConfig.meting;
	const sources = [meting?.api, ...(meting?.fallbackApis ?? [])].filter(
		(source): source is string => Boolean(source),
	);
	const controller = new AbortController();
	try {
		const items = await Promise.any(
			sources.map(async (source) => {
				const url = source
					.replace(":server", "netease")
					.replace(":type", "playlist")
					.replace(":id", account);
				const response = await fetch(url, {
					signal: AbortSignal.any([
						controller.signal,
						AbortSignal.timeout(10_000),
					]),
				});
				if (!response.ok) throw new Error(`Meting HTTP ${response.status}`);
				const data = await response.json();
				if (!Array.isArray(data)) throw new Error("Invalid playlist response");
				const entries: PlatformActivityItem[] = [];
				for (const track of data) {
					if (typeof track?.name !== "string" || !track.name.trim()) continue;
					entries.push({
						title: track.name.trim(),
						detail:
							typeof track.artist === "string"
								? track.artist.trim()
								: undefined,
					});
					if (entries.length === 6) break;
				}
				if (!entries.length) throw new Error("Playlist unavailable");
				return entries;
			}),
		);
		return {
			account,
			profileUrl: `https://music.163.com/playlist?id=${account}`,
			updatedAt: new Date().toISOString(),
			metrics: [],
			items,
		};
	} finally {
		controller.abort();
	}
}

async function main(): Promise<void> {
	if (!platformActivityConfig.enabled) return;
	const previous: PlatformActivityCache = await readFile(output, "utf8")
		.then(JSON.parse)
		.catch(() => ({}));
	const githubAccount = getPlatformGithubUsername();
	const steamId =
		process.env.STEAM_ID?.trim() || platformActivityConfig.steam.id.trim();
	const steamKey = process.env.STEAM_API_KEY?.trim();
	const playlistId = platformActivityConfig.netease.playlistId.trim();
	const [github, steam, netease, contributions] = await Promise.allSettled([
		githubAccount ? fetchGithub(githubAccount) : undefined,
		steamKey && (steamId || platformActivityConfig.steam.vanity)
			? fetchSteam(steamKey, steamId)
			: undefined,
		/^\d+$/.test(playlistId) ? fetchNetease(playlistId) : undefined,
		githubAccount ? fetchGithubContributions(githubAccount) : undefined,
	]);
	const next: PlatformActivityCache = {};
	const previousGithub =
		previous.github?.account.toLowerCase() === githubAccount.toLowerCase()
			? previous.github
			: undefined;
	if (github.status === "fulfilled" && github.value) next.github = github.value;
	else if (previousGithub) next.github = previousGithub;
	const calendar =
		contributions.status === "fulfilled"
			? contributions.value
			: previousGithub?.contributions;
	if (calendar) {
		next.github = {
			account: githubAccount,
			profileUrl: `https://github.com/${encodeURIComponent(githubAccount)}`,
			updatedAt: new Date().toISOString(),
			metrics: [],
			items: [],
			...next.github,
			contributions: calendar,
		};
	}
	if (contributions.status === "rejected")
		console.warn(
			"[PlatformActivity] GitHub 贡献日历同步失败，沿用同一账号的缓存（如有）。",
		);
	if (steam.status === "fulfilled" && steam.value) next.steam = steam.value;
	else if (
		previous.steam &&
		(steamId
			? previous.steam.account === steamId
			: previous.steam.vanity === platformActivityConfig.steam.vanity)
	)
		next.steam = previous.steam;
	if (netease.status === "fulfilled" && netease.value)
		next.netease = netease.value;
	else if (previous.netease?.account === playlistId)
		next.netease = previous.netease;
	if (netease.status === "rejected")
		console.warn(
			"[PlatformActivity] 网易云歌单同步失败，沿用同一歌单的缓存（如有）。",
		);
	if (github.status === "rejected")
		console.warn(
			"[PlatformActivity] GitHub 同步失败，沿用同一账号的缓存（如有）。",
		);
	if (steam.status === "rejected")
		console.warn(
			"[PlatformActivity] Steam 同步失败，沿用同一账号的缓存（如有）。",
		);
	if ((!steamId && !platformActivityConfig.steam.vanity) || !steamKey)
		console.log("[PlatformActivity] Steam 未配置同步凭据，跳过请求。");
	if (JSON.stringify(previous) === JSON.stringify(next)) return;
	const temp = new URL(`platform-activity.${randomUUID()}.tmp`, output);
	try {
		await writeFile(temp, `${JSON.stringify(next, null, "\t")}\n`, "utf8");
		await rename(temp, output);
	} finally {
		await rm(temp, { force: true });
	}
	console.log(`[PlatformActivity] 已缓存 ${Object.keys(next).length} 个平台。`);
}

main().catch((error) => {
	console.error("[PlatformActivity] 写入缓存失败。", error);
	process.exitCode = 1;
});
