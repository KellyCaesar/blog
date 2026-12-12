import {
	onRequest as getSteamStatus,
	type SteamEnvironment,
} from "./functions/api/steam-status";
import { onRequest as getWakenStatus } from "./functions/api/waken-status";

export default {
	fetch(
		request: Request,
		env: SteamEnvironment & {
			ASSETS: { fetch(request: Request): Promise<Response> };
		},
	): Promise<Response> {
		const { pathname } = new URL(request.url);
		if (pathname === "/api/steam-status" || pathname === "/api/steam-status/")
			return getSteamStatus({ request, env });
		if (pathname === "/api/waken-status" || pathname === "/api/waken-status/") {
			return getWakenStatus({ request });
		}
		return env.ASSETS.fetch(request);
	},
};
