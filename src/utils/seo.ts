export interface SeoOverride {
	title: string;
	description: string;
}

const SEO_OVERRIDES: Record<string, SeoOverride> = {
	"/": {
		title: "Real Estate CRM Software India | Leads, AI & Inventory",
		description:
			"AI real estate CRM for developers and brokers in India. Manage leads, WhatsApp and AI calling, live inventory, channel partners and handover in one platform.",
	},
	"/features-ai-pre-sales": {
		title: "AI Pre-Sales Software for Real Estate | WhatsApp & Voice AI",
		description:
			"Qualify property buyers 24/7 with WhatsApp AI and voice calling. Capture budget and BHK, then book site visits straight into your sales calendar.",
	},
	"/features/ai-pre-sales": {
		title: "AI Pre-Sales Software for Real Estate | WhatsApp & Voice AI",
		description:
			"Qualify property buyers 24/7 with WhatsApp AI and voice calling. Capture budget and BHK, then book site visits straight into your sales calendar.",
	},
	"/features-channel-partner-crm": {
		title: "Channel Partner CRM for Real Estate Brokers | Source Locking",
		description:
			"Register broker leads with timestamped tagging, lock lead ownership and track brokerage payouts. Cut attribution disputes between builders and partners.",
	},
	"/features/channel-partner-crm": {
		title: "Channel Partner CRM for Real Estate Brokers | Source Locking",
		description:
			"Register broker leads with timestamped tagging, lock lead ownership and track brokerage payouts. Cut attribution disputes between builders and partners.",
	},
	"/features-inventory-management": {
		title: "Real Estate Inventory Management Software | Unit Matrix",
		description:
			"Track units across towers and floors in real time. Block units during negotiation, generate cost sheets and prevent double bookings.",
	},
	"/features/inventory-management": {
		title: "Real Estate Inventory Management Software | Unit Matrix",
		description:
			"Track units across towers and floors in real time. Block units during negotiation, generate cost sheets and prevent double bookings.",
	},
	"/features-marketing-automation": {
		title: "Real Estate Lead Sync & Marketing Automation | ROI",
		description:
			"Sync Meta and Google Ads leads in real time, automate buyer nurture flows, and track site visits and bookings back to each campaign.",
	},
	"/features/marketing-automation": {
		title: "Real Estate Lead Sync & Marketing Automation | ROI",
		description:
			"Sync Meta and Google Ads leads in real time, automate buyer nurture flows, and track site visits and bookings back to each campaign.",
	},
	"/features-post-sales": {
		title: "Post-Sales & Handover Software for Real Estate Builders",
		description:
			"Manage booking to possession with digital KYC, demand letters, payment milestones, snag tracking and handover checklists in one system.",
	},
	"/features/post-sales": {
		title: "Post-Sales & Handover Software for Real Estate Builders",
		description:
			"Manage booking to possession with digital KYC, demand letters, payment milestones, snag tracking and handover checklists in one system.",
	},
	"/integrations": {
		title: "Real Estate CRM Integrations | Exotel, WhatsApp & Meta",
		description:
			"Connect Exotel, WhatsApp Business API, Meta Lead Ads, Google Ads and SMS gateways to your real estate CRM. No third-party middleware fees.",
	},
	"/pricing": {
		title: "Pricing | Real Estate Software",
		description:
			"Pay once for access, pay only for what you use. Explore Lite and Enterprise plans, token pricing, and frequently asked questions.",
	},
	"/terms-of-service": {
		title: "Terms of Service | Real Estate Software",
		description:
			"Terms of Service governing your use of realestatesoftware.co.in and the Real Estate Software platform operated by Insomniacs Digital Private Limited.",
	},
	"/privacy-policy": {
		title: "Privacy Policy | Real Estate Software",
		description:
			"Privacy Policy explaining how Insomniacs Digital Private Limited collects, uses, stores, and shares personal data for realestatesoftware.co.in and its CRM services.",
	},
	"/about": {
		title: "About Us | Real Estate Software",
		description:
			"Insomniacs Digital Private Limited operates realestatesoftware.co.in, providing CRM software for real estate developers and brokers in India.",
	},
	"/demo": {
		title: "Book a Free Real Estate CRM Demo | Personalised Walkthrough",
		description:
			"Book a 30-minute walkthrough of real estate software built around your projects, WhatsApp and AI calling, and sales workflow.",
	},
	"/contact": {
		title: "Contact Real Estate Software | Talk to Our Team",
		description:
			"Contact the Real Estate Software team about pricing, onboarding, data migration or integrations for your builder or brokerage firm.",
	},
	"/compare/real-estate-crm-vs-generic-crm": {
		title: "Real Estate CRM vs Generic CRM | Features Compared",
		description:
			"See why builders and brokers need a real estate CRM with inventory, site visits, cost sheets and partner commissions, not a generic contact tool.",
	},
	"/compare/real-estate-software-vs-excel-whatsapp": {
		title: "Real Estate Software vs Excel and WhatsApp | Compared",
		description:
			"Excel and WhatsApp break down as property teams grow. Compare lead tracking, inventory, follow-ups and commissions in one connected platform.",
	},
};

export function getSeoOverride(pathname: string): SeoOverride | undefined {
	const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
	return SEO_OVERRIDES[normalized];
}
