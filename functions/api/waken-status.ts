import { platformActivityConfig } from "../../src/config/platformActivityConfig";

const upstream = new URL(
	"/api/status",
	platformActivityConfig.waken.profileUrl,
);
const headers = { "Cache-Control": "no-store" };

async function getPublicActivity() {
	try {
		const response = await fetch(
			new URL("/api/activity?public=1", upstream).href,
			{
				headers: { Accept: "application/json" },
				redirect: "manual",
				signal: AbortSignal.timeout(2_500),
			},
		);
		if (!response.ok) return undefined;
		const feed = await response.json();
		if (feed?.success !== true || !Array.isArray(feed.data?.activeStatuses))
			return undefined;
		const activity = feed.data.activeStatuses.find(
			(item: Record<string, unknown> | null) =>
				item &&
				!item.isCustomOfflineStatus &&
				!item.isCustomLockStatus &&
				!item.statusText &&
				typeof item.processName === "string" &&
				item.processName.trim() &&
				!/[\\/]/.test(item.processName),
		);
		if (!activity) return undefined;
		const name = activity.processName.trim().slice(0, 80);
		const type = activity.metadata?.deviceType;
		const device =
			type === "mobile" || type === "tablet" || type === "desktop"
				? type
				: undefined;
		const startedAt = Date.parse(activity.startedAt);
		const icon = activity.metadata?.media?.appIconUrl;
		const iconUrl =
			typeof icon === "string" &&
			/^\/api\/media\/covers\/[a-f0-9]+$/i.test(icon)
				? new URL(icon, upstream).href
				: undefined;
		return {
			name,
			device,
			startedAt:
				startedAt > 0 && startedAt <= Date.now()
					? new Date(startedAt).toISOString()
					: undefined,
			iconUrl,
		};
	} catch {
		return undefined;
	}
}

export async function onRequest({
	request,
}: {
	request: Request;
}): Promise<Response> {
	if (request.method !== "GET") {
		return new Response(null, {
			status: 405,
			headers: { ...headers, Allow: "GET" },
		});
	}

	try {
		const response = await fetch(upstream.href, {
			headers: { Accept: "application/json" },
			redirect: "manual",
			signal: AbortSignal.timeout(5_000),
		});
		if (response.ok) {
			const status = await response.json();
			if (
				status?.success === true &&
				typeof status.data?.isOnline === "boolean"
			) {
				const { isOnline } = status.data;
				const activity = isOnline ? await getPublicActivity() : undefined;
				return Response.json({ isOnline, activity }, { headers });
			}
		}
	} catch {
		// 超时、联网错误或无效 JSON 均按状态不可用处理。
	}
	return Response.json(
		{ error: "Status unavailable" },
		{ status: 503, headers },
	);
}
