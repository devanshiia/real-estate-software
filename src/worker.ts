import handler, { createScheduledHandler, PluginBridge } from "@emdash-cms/cloudflare/worker";
import { isStagingHostname } from "./utils/staging";

export { PluginBridge };

export default {
	...handler,
	async fetch(...args: Parameters<typeof handler.fetch>): Promise<Response> {
		const [request] = args;
		const url = new URL(request.url);
		const isStaging = isStagingHostname(url.hostname);

		if (isStaging && url.pathname === "/robots.txt") {
			return new Response("User-agent: *\nDisallow: /\n", {
				status: 200,
				headers: {
					"Content-Type": "text/plain; charset=utf-8",
					"X-Robots-Tag": "noindex, nofollow",
				},
			});
		}

		const response = await handler.fetch(...args);
		if (!isStaging) return response;

		const headers = new Headers(response.headers);
		headers.set("X-Robots-Tag", "noindex, nofollow");
		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers,
		});
	},
	scheduled: createScheduledHandler(),
};
