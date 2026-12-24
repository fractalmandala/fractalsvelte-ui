export const EMPTY_STATE_SIZES = ['sm', 'md', 'lg'] as const;
export type EmptyStateSize = (typeof EMPTY_STATE_SIZES)[number];

export const EMPTY_STATE_ORIENTATIONS = ['vertical', 'horizontal'] as const;
export type EmptyStateOrientation = (typeof EMPTY_STATE_ORIENTATIONS)[number];

export const defaultEmptyStateSize: EmptyStateSize = 'md';
export const defaultEmptyStateOrientation: EmptyStateOrientation = 'vertical';

export const EMPTY_STATE_PADS: Record<EmptyStateSize, string> = {
	sm: 'pad-md',
	md: 'pad-xl',
	lg: 'pad-2xl'
};

export const EMPTY_STATE_GAPS: Record<EmptyStateSize, string> = {
	sm: 'gap-sm',
	md: 'gap-md',
	lg: 'gap-lg'
};

export const EMPTY_STATE_INNER_GAPS: Record<EmptyStateSize, string> = {
	sm: 'gap-xs',
	md: 'gap-sm',
	lg: 'gap-md'
};

export const EMPTY_STATE_MEDIA_SIZES: Record<EmptyStateSize, string> = {
	sm: 'h-bs',
	md: 'h-2xl',
	lg: 'h-3xl'
};

export const EMPTY_STATE_ICON_SIZES: Record<EmptyStateSize, number> = {
	sm: 16,
	md: 22,
	lg: 28
};

export const EMPTY_STATE_TITLE_WEIGHT = 'weight-600';
export type EmptyStateTitleWeight = typeof EMPTY_STATE_TITLE_WEIGHT | 'weight-500' | 'weight-700';

export const EMPTY_STATE_TITLE_LEVELS = [2, 3, 4] as const;
export type EmptyStateTitleLevel = (typeof EMPTY_STATE_TITLE_LEVELS)[number];

export const EMPTY_STATE_TITLE_SIZES: Record<EmptyStateSize, string> = {
	sm: 'text-bs',
	md: 'text-xl',
	lg: 'text-2xl'
};

export const EMPTY_STATE_TEXT_SIZES: Record<EmptyStateSize, string> = {
	sm: 'text-sm',
	md: 'text-md',
	lg: 'text-bs'
};
