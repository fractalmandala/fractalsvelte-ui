export const LISTBOX_MAX_HEIGHTS = [
	'none',
	'max-h-xs',
	'max-h-sm',
	'max-h-md',
	'max-h-bs',
	'max-h-lg',
	'max-h-xl'
] as const;
export type ListboxMaxHeight = (typeof LISTBOX_MAX_HEIGHTS)[number];

export function listboxMaxHeightClass(maxHeight: ListboxMaxHeight): string[] {
	if (maxHeight === 'none') return [];
	return [maxHeight, 'scroll-y', 'scroll-thin', 'overflow-hidden'];
}

export const LISTBOX_TYPEAHEAD_MS = 400;
