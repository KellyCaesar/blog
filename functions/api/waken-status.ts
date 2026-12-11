import { platformActivityConfig } from "../../src/config/platformActivityConfig";

const upstream = new URL(
	"/api/status",
	platformActivityConfig.waken.profileUrl,
);
const headers = { "Cache-Control": "no-store" };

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
				return Response.json({ isOnline: status.data.isOnline }, { headers });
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
