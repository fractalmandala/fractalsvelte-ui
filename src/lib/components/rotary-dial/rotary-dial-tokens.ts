import type { TextSize, Tone } from '../../tokens.js';

export const ROTARY_DIAL_SIZES = ['xs', 'sm', 'md', 'bs', 'lg', 'xl'] as const;
export type RotaryDialSize = (typeof ROTARY_DIAL_SIZES)[number];

export const ROTARY_DIAL_DRAGS = ['angle', 'vertical'] as const;
export type RotaryDialDrag = (typeof ROTARY_DIAL_DRAGS)[number];

export const ROTARY_DIAL_SIZE_PX: Record<RotaryDialSize, number> = {
	xs: 56,
	sm: 72,
	md: 96,
	bs: 128,
	lg: 168,
	xl: 216
};

export const ROTARY_DIAL_SIZE_TEXT: Record<RotaryDialSize, TextSize> = {
	xs: 'text-xs',
	sm: 'text-sm',
	md: 'text-md',
	bs: 'text-lg',
	lg: 'text-xl',
	xl: 'text-2xl'
};

export const ROTARY_DIAL_TONE_CLASS: Record<Tone, string> = {
	neutral: 'tone-neutral',
	info: 'tone-info',
	success: 'tone-success',
	warning: 'tone-warning',
	danger: 'tone-danger'
};

export const ROTARY_DIAL_DEFAULT_SWEEP = 270;
export const ROTARY_DIAL_DEFAULT_START_ANGLE = 135;
export const ROTARY_DIAL_VERTICAL_PIXELS = 240;
