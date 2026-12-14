const PARAGRAPH_BREAK = /\n\s*\n/;
const BOLD_SEGMENT = /(\*\*[^*]+\*\*)/g;

export interface InlineSegment {
	text: string;
	bold: boolean;
}

/** Splits plain text into paragraphs at blank lines, dropping empty ones. */
export function toParagraphs(text: string | null | undefined): string[] {
	return (text ?? "")
		.split(PARAGRAPH_BREAK)
		.map((paragraph) => paragraph.trim())
		.filter(Boolean);
}

/** Splits a string on **bold** markers into safe inline text segments. */
export function toInlineSegments(text: string | null | undefined): InlineSegment[] {
	if (!text) return [];
	return text
		.split(BOLD_SEGMENT)
		.filter(Boolean)
		.map((part) => {
			if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
				return { text: part.slice(2, -2), bold: true };
			}
			return { text: part, bold: false };
		});
}
