import type { APIRoute } from "astro";
import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";

export const prerender = false;

const DB_PATH = resolve(process.cwd(), "data.db");

function getDb(): DatabaseSync {
	const db = new DatabaseSync(DB_PATH);
	db.exec(`
		CREATE TABLE IF NOT EXISTS demo_enquiries (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name TEXT NOT NULL,
			email TEXT NOT NULL,
			phone TEXT NOT NULL,
			company TEXT,
			role TEXT NOT NULL,
			message TEXT,
			source_page TEXT,
			created_at TEXT NOT NULL DEFAULT (datetime('now'))
		)
	`);
	return db;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
	let body: Record<string, unknown>;
	try {
		body = (await request.json()) as Record<string, unknown>;
	} catch {
		return new Response(JSON.stringify({ ok: false, error: "Invalid JSON payload." }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}

	const company = typeof body.company === "string" ? body.company.trim() : "";
	const name = typeof body.name === "string" ? body.name.trim() : "";
	const email = typeof body.email === "string" ? body.email.trim() : "";
	const phone = typeof body.phone === "string" ? body.phone.trim() : "";
	const sourcePage = typeof body.sourcePage === "string" ? body.sourcePage.trim() : "/";

	if (!company || company.length < 2) {
		return new Response(JSON.stringify({ ok: false, error: "Please enter your company name." }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}
	if (!name || name.length < 2) {
		return new Response(JSON.stringify({ ok: false, error: "Please enter your full name." }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}
	if (!email || !EMAIL_RE.test(email)) {
		return new Response(
			JSON.stringify({ ok: false, error: "Please enter a valid work email address." }),
			{ status: 400, headers: { "Content-Type": "application/json" } },
		);
	}
	if (!phone || phone.replace(/\D/g, "").length < 7) {
		return new Response(
			JSON.stringify({ ok: false, error: "Please enter a valid phone number." }),
			{ status: 400, headers: { "Content-Type": "application/json" } },
		);
	}

	let db: DatabaseSync | null = null;
	try {
		db = getDb();
		const stmt = db.prepare(`
			INSERT INTO demo_enquiries (name, email, phone, company, role, message, source_page)
			VALUES (?, ?, ?, ?, ?, ?, ?)
		`);
		const result = stmt.run(name, email, phone, company, "Demo Enquiry", null, sourcePage);
		return new Response(
			JSON.stringify({
				ok: true,
				id: Number(result.lastInsertRowid),
				message: "Thank you! Your demo request has been received. Our team will contact you shortly.",
			}),
			{ status: 201, headers: { "Content-Type": "application/json" } },
		);
	} catch (err) {
		console.error("[api/enquiries] Failed to save enquiry:", err);
		return new Response(
			JSON.stringify({ ok: false, error: "Could not save your enquiry. Please try again." }),
			{ status: 500, headers: { "Content-Type": "application/json" } },
		);
	} finally {
		db?.close();
	}
};
