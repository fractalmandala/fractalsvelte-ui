export const MENTION_PLACEMENTS = ['auto', 'top', 'bottom'] as const;
export type MentionPlacement = (typeof MENTION_PLACEMENTS)[number];
export const defaultMentionPlacement: MentionPlacement = 'auto';

export const MENTION_FIELD_PLACEMENTS: Record<MentionPlacement, string[]> = {
	auto: ['floating', 'at-bottom-start'],
	bottom: ['floating', 'at-bottom-start'],
	top: ['floating', 'at-top-start']
};

export const MENTION_POPUP_MAX_HEIGHTS = [
	'none',
	'max-h-xs',
	'max-h-sm',
	'max-h-md',
	'max-h-bs',
	'max-h-lg',
	'max-h-xl'
] as const;
export type MentionPopupMaxHeight = (typeof MENTION_POPUP_MAX_HEIGHTS)[number];

export function mentionPopupFrame(maxHeight: MentionPopupMaxHeight): string[] {
	if (maxHeight === 'none') return [];
	return [maxHeight, 'scroll-y', 'scroll-thin', 'overflow-hidden'];
}

export function mentionPlacementClasses(placement: MentionPlacement): string[] {
	return MENTION_FIELD_PLACEMENTS[placement] ?? MENTION_FIELD_PLACEMENTS.auto;
}

export const DEFAULT_MENTION_SYMBOLS: readonly string[] = ['@'];

export const MENTION_QUERY_LIMIT = 48;
export const MENTION_QUERY_SPACES = 1;
export const MENTION_BOUNDARY = /[\s([{<"'/]/;

export interface MentionTriggerMatch {
	symbol: string;
	start: number;
	query: string;
}

export interface MentionSelection {
	value: string;
	label: string;
	symbol: string;
	start: number;
}

export function mentionToken(symbol: string, label: string): string {
	return `${symbol}${label}`;
}

export function findMentionTrigger(
	text: string,
	caret: number,
	symbols: readonly string[],
	limit: number = MENTION_QUERY_LIMIT
): MentionTriggerMatch | null {
	if (symbols.length === 0) return null;
	if (caret < 1 || caret > text.length) return null;
	let spaces = 0;
	for (let index = caret - 1; index >= 0 && caret - index <= limit; index--) {
		const char = text[index] ?? '';
		if (char === '\n' || char === '\r') return null;
		if (symbols.includes(char)) {
			const before = index > 0 ? (text[index - 1] ?? '') : '';
			if (before !== '' && !MENTION_BOUNDARY.test(before)) return null;
			return { symbol: char, start: index, query: text.slice(index + 1, caret) };
		}
		if (/\s/.test(char)) {
			spaces += 1;
			if (spaces > MENTION_QUERY_SPACES) return null;
		}
	}
	return null;
}

export function mentionStatus(count: number, query: string): string {
	const scope = query.trim() === '' ? '' : ` for ${query.trim()}`;
	if (count === 0) return `No matches${scope}`;
	return `${count} ${count === 1 ? 'match' : 'matches'}${scope}`;
}

export function mentionTrimLabel(label: string, limit: number): string {
	const collapsed = label.replace(/\s+/g, ' ').trim();
	if (collapsed.length <= limit) return collapsed;
	return `${collapsed.slice(0, Math.max(0, limit - 1)).trimEnd()}…`;
}
