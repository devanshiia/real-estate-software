import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

const STATIC_PATHS = [
	"/",
	"/features/ai-pre-sales",
	"/features/channel-partner-crm",
	"/features/inventory-management",
	"/features/marketing-automation",
	"/features/post-sales",
	"/integrations",
	"/pricing",
	"/compare/real-estate-crm-vs-generic-crm",
	"/compare/real-estate-software-vs-excel-whatsapp",
	"/about",
	"/contact",
	"/terms-of-service",
	"/privacy-policy",
];

const EXCLUDED_SLUGS = new Set([
	"home",
	"about",
	"blogs",
	"demo",
	"contact",
	"features-ai-pre-sales",
	"features-channel-partner-crm",
	"features-inventory-management",
	"features-marketing-automation",
	"features-post-sales",
]);

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ url }) => {
	const origin = url.origin;
	const paths = new Set<string>(STATIC_PATHS);

	try {
		const { entries } = await getEmDashCollection("pages");
		for (const entry of entries ?? []) {
			if (!entry?.id || EXCLUDED_SLUGS.has(entry.id)) continue;
			paths.add(`/${entry.id}`);
		}
	} catch {
		// Fall back to static routes if collection lookup is unavailable
	}

	const urlEntries = Array.from(paths)
		.map((path) => {
			const priority =
				path === "/"
					? "1.0"
					: path === "/contact" || path === "/pricing"
						? "0.9"
						: path === "/terms-of-service" || path === "/privacy-policy"
							? "0.5"
							: "0.8";
			return `  <url>\n    <loc>${escapeXml(`${origin}${path}`)}</loc>\n    <priority>${priority}</priority>\n  </url>`;
		})
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

	return new Response(xml, {
		status: 200,
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
