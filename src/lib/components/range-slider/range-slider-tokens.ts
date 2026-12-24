import type { Size, Tone } from '../../tokens.js';

export const RANGE_THUMB_SIZES = ['h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl'] as const;
export type RangeThumbSize = (typeof RANGE_THUMB_SIZES)[number] & Size;

export const RANGE_CHANNEL_SIZES = ['h-xs', 'h-sm', 'h-md'] as const;
export type RangeChannelSize = (typeof RANGE_CHANNEL_SIZES)[number] & Size;

export const RANGE_THUMB_PX: Record<RangeThumbSize, number> = {
	'h-sm': 16,
	'h-md': 20,
	'h-bs': 27,
	'h-lg': 32,
	'h-xl': 40
};

export const RANGE_POSITIONINGS = ['contain', 'exact'] as const;
export type RangePositioning = (typeof RANGE_POSITIONINGS)[number];

export const RANGE_TONE_CLASS: Record<Tone, string> = {
	neutral: 'tone-neutral',
	info: 'tone-info',
	success: 'tone-success',
	warning: 'tone-warning',
	danger: 'tone-danger'
};
