import { defineMiddleware } from "astro:middleware";

const CSP_DIRECTIVES = [
	"default-src 'self'",
	"script-src 'self' 'unsafe-inline' 'unsafe-eval'",
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data: blob: https:",
	"font-src 'self' data:",
	"connect-src 'self' https:",
	"frame-ancestors 'self'",
	"base-uri 'self'",
	"form-action 'self'",
	"upgrade-insecure-requests",
].join("; ");

export const onRequest = defineMiddleware(async (_context, next) => {
	const response = await next();
	const headers = new Headers(response.headers);

	if (!headers.has("Strict-Transport-Security")) {
		headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
	}
	if (!headers.has("Content-Security-Policy")) {
		headers.set("Content-Security-Policy", CSP_DIRECTIVES);
	}
	if (!headers.has("X-Frame-Options")) {
		headers.set("X-Frame-Options", "SAMEORIGIN");
	}

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
});
