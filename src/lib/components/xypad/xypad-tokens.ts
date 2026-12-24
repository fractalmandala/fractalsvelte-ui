import type { Tone } from '../../tokens.js';

export interface XYPadValue {
	x: number;
	y: number;
}

export const XYPAD_SIZES = ['xs', 'sm', 'md', 'bs', 'lg', 'xl'] as const;
export type XYPadSize = (typeof XYPAD_SIZES)[number];

export const XYPAD_Y_ORIGINS = ['bottom', 'top'] as const;
export type XYPadYOrigin = (typeof XYPAD_Y_ORIGINS)[number];

export const XYPAD_SIZE_PX: Record<XYPadSize, number> = {
	xs: 96,
	sm: 128,
	md: 168,
	bs: 208,
	lg: 256,
	xl: 320
};

export const XYPAD_TONE_CLASS: Record<Tone, string> = {
	neutral: 'tone-neutral',
	info: 'tone-info',
	success: 'tone-success',
	warning: 'tone-warning',
	danger: 'tone-danger'
};

export const XYPAD_DEFAULT_STEP = 0.05;
export const XYPAD_DEFAULT_THUMB_PX = 18;

export function clampUnit(amount: number): number {
	return Math.min(1, Math.max(0, amount));
}

export function snapTo(amount: number, step: number): number {
	if (!(step > 0)) return clampUnit(amount);
	const landed = Math.round(amount / step) * step;
	return Number(clampUnit(landed).toFixed(6));
}
