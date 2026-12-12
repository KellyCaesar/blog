import { platformActivityConfig } from "../config/platformActivityConfig";

export async function fetchSteamJson<T>(
	path: string,
	key: string,
	parameters: Record<string, string>,
): Promise<T> {
	const url = new URL(path, "https://api.steampowered.com/");
	url.search = new URLSearchParams({ key, ...parameters }).toString();
	const response = await fetch(url.href, {
		redirect: "manual",
		signal: AbortSignal.timeout(3_000),
	});
	if (!response.ok) throw new Error(`Steam HTTP ${response.status}`);
	return response.json() as Promise<T>;
}

export async function resolveSteamAccount(
	key: string,
	id?: string,
): Promise<string> {
	const account = id?.trim() || platformActivityConfig.steam.id.trim();
	if (/^\d{17}$/.test(account)) return account;
	const vanity = platformActivityConfig.steam.vanity.trim();
	if (!vanity) throw new Error("Steam account unavailable");
	const { response } = await fetchSteamJson<{
		response: { success: number; steamid?: string };
	}>("ISteamUser/ResolveVanityURL/v1/", key, { vanityurl: vanity });
	if (
		response.success !== 1 ||
		!response.steamid ||
		!/^\d{17}$/.test(response.steamid)
	)
		throw new Error("Steam account unavailable");
	return response.steamid;
}
