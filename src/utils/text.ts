const PARAGRAPH_BREAK = /\n\s*\n/;
const INLINE_TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|\[[^\]]+\]\(\/[^)\s]*\))/g;
const LINK_TOKEN = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/;

export interface InlineSegment {
	text: string;
	kind: "plain" | "bold" | "accent" | "link";
	href?: string;
}

/** Splits plain text into paragraphs at blank lines, dropping empty ones. */
export function toParagraphs(text: string | null | undefined): string[] {
	return (text ?? "")
		.split(PARAGRAPH_BREAK)
		.map((paragraph) => paragraph.trim())
		.filter(Boolean);
}

/** Splits a string on **bold**, ==accent==, and [label](/path) markers into safe inline segments. */
export function toInlineSegments(text: string | null | undefined): InlineSegment[] {
	if (!text) return [];
	return text
		.split(INLINE_TOKEN)
		.filter(Boolean)
		.map((part) => {
			if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
				return { text: part.slice(2, -2), kind: "bold" };
			}
			if (part.startsWith("==") && part.endsWith("==") && part.length > 4) {
				return { text: part.slice(2, -2), kind: "accent" };
			}
			const linkMatch = part.match(LINK_TOKEN);
			if (linkMatch) {
				return { text: linkMatch[1], kind: "link", href: linkMatch[2] };
			}
			return { text: part, kind: "plain" };
		});
}
