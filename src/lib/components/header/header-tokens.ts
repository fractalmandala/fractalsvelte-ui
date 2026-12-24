import type { Align } from '../../tokens.js';

export const HEADER_SURFACES = ['main', 'panel', 'surface', 'vacant'] as const;
export type HeaderSurface = (typeof HEADER_SURFACES)[number];

export const HEADER_SURFACE_CLASS: Record<HeaderSurface, string> = {
	main: 'bg-main',
	panel: 'bg-panel',
	surface: 'bg-surface',
	vacant: 'vacant'
};

export const HEADER_PADS = [
	'pad-none',
	'px-xs',
	'px-sm',
	'px-md',
	'px-bs',
	'px-lg',
	'px-xl',
	'px-2xl'
] as const;
export type HeaderPad = (typeof HEADER_PADS)[number];

export const HEADER_WEIGHTS = ['normal', 'medium', 'semibold', 'bold'] as const;
export type HeaderWeight = (typeof HEADER_WEIGHTS)[number];

export const HEADER_WEIGHT_CLASS: Record<HeaderWeight, string> = {
	normal: 'weight-400',
	medium: 'weight-500',
	semibold: 'weight-600',
	bold: 'weight-700'
};

export type HeaderLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeaderTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export const HEADER_TAGS: Record<HeaderLevel, HeaderTag> = {
	1: 'h1',
	2: 'h2',
	3: 'h3',
	4: 'h4',
	5: 'h5',
	6: 'h6'
};

export const HEADER_ROW_ALIGN_CLASS: Record<Align, string> = {
	start: 'ytop',
	center: 'ycenter',
	end: 'ybot'
};

export const HEADER_TEXT_ALIGN_CLASS: Record<Align, string> = {
	start: 'ta-l',
	center: 'ta-c',
	end: 'ta-r'
};
