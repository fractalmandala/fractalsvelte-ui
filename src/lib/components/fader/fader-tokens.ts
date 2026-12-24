import type { Size, Tone } from '../../tokens.js';

export const FADER_CAP_SIZES = ['h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl'] as const;
export type FaderCapSize = (typeof FADER_CAP_SIZES)[number] & Size;

export const FADER_CHANNEL_SIZES = ['h-xs', 'h-sm', 'h-md'] as const;
export type FaderChannelSize = (typeof FADER_CHANNEL_SIZES)[number] & Size;

export const FADER_CAP_PX: Record<FaderCapSize, number> = {
	'h-sm': 16,
	'h-md': 20,
	'h-bs': 27,
	'h-lg': 32,
	'h-xl': 40
};

export const FADER_POSITIONINGS = ['contain', 'exact'] as const;
export type FaderPositioning = (typeof FADER_POSITIONINGS)[number];

export const FADER_TONE_CLASS: Record<Tone, string> = {
	neutral: 'tone-neutral',
	info: 'tone-info',
	success: 'tone-success',
	warning: 'tone-warning',
	danger: 'tone-danger'
};
