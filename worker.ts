import { onRequest as getWakenStatus } from "./functions/api/waken-status";

export default {
	fetch(
		request: Request,
		env: { ASSETS: { fetch(request: Request): Promise<Response> } },
	): Promise<Response> {
		const { pathname } = new URL(request.url);
		if (pathname === "/api/waken-status" || pathname === "/api/waken-status/") {
			return getWakenStatus({ request });
		}
		return env.ASSETS.fetch(request);
	},
};
