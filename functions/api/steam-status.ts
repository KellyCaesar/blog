import {
	fetchSteamJson,
	resolveSteamAccount,
} from "../../src/utils/steam-activity";

export type SteamEnvironment = {
	STEAM_ID?: string;
	STEAM_API_KEY?: string;
};

export async function onRequest({
	request,
	env,
}: {
	request: Request;
	env: SteamEnvironment;
}): Promise<Response> {
	const headers = { "Cache-Control": "no-store" };
	if (request.method !== "GET")
		return new Response(null, {
			status: 405,
			headers: { ...headers, Allow: "GET" },
		});
	const key = env.STEAM_API_KEY?.trim();
	if (key) {
		try {
			const account = await resolveSteamAccount(key, env.STEAM_ID);
			const { response } = await fetchSteamJson<{
				response: {
					players: { communityvisibilitystate: number; personastate: number }[];
				};
			}>("ISteamUser/GetPlayerSummaries/v2/", key, { steamids: account });
			const player = response.players[0];
			if (
				player?.communityvisibilitystate === 3 &&
				typeof player.personastate === "number"
			)
				return Response.json(
					{ isOnline: player.personastate > 0 },
					{ headers },
				);
		} catch {
			// 不记录外部请求 URL，避免将 Steam Key 写入日志。
		}
	}
	return Response.json(
		{ error: "Status unavailable" },
		{ status: 503, headers },
	);
}
