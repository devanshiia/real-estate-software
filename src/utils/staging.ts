const PRODUCTION_HOSTS = new Set(["realestatesoftware.co.in", "www.realestatesoftware.co.in"]);

/**
 * Returns true when the request hostname is a staging or preview domain
 * that should be excluded from search engine indexing.
 */
export function isStagingHostname(hostname: string): boolean {
	const host = hostname.toLowerCase();
	if (PRODUCTION_HOSTS.has(host)) return false;
	if (host === "localhost" || host === "127.0.0.1") return false;
	return (
		host.endsWith(".workers.dev") ||
		host.endsWith(".pages.dev") ||
		host.startsWith("staging.") ||
		host.includes("staging")
	);
}
