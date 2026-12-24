import type { Tone } from '../../tokens.js';

export const STAMP_POSITIONS = [
	'inline',
	'top-start',
	'top-end',
	'bottom-start',
	'bottom-end'
] as const;
export type StampPosition = (typeof STAMP_POSITIONS)[number];

export const STAMP_POSITION_CLASS: Record<StampPosition, string> = {
	inline: '',
	'top-start': 'pin-tl',
	'top-end': 'pin-tr',
	'bottom-start': 'pin-bl',
	'bottom-end': 'pin-br'
};

export const STAMP_VARIANTS = ['solid', 'soft', 'plain'] as const;
export type StampVariant = (typeof STAMP_VARIANTS)[number];

export const STAMP_SOLID_BG_CLASS: Record<Tone, string> = {
	neutral: 'bg-button-secondary',
	info: 'bg-info',
	success: 'bg-success',
	warning: 'bg-warning',
	danger: 'bg-danger'
};

export const STAMP_SOLID_TEXT_CLASS: Record<Tone, string> = {
	neutral: 'text-primary',
	info: 'text-inverse',
	success: 'text-inverse',
	warning: 'text-inverse',
	danger: 'text-inverse'
};

export const STAMP_VARIANT_FILL: Record<StampVariant, string> = {
	solid: '',
	soft: 'bg-surface',
	plain: 'vacant'
};

export const STAMP_VARIANT_BORDER: Record<StampVariant, string> = {
	solid: '',
	soft: 'border-subtle',
	plain: ''
};

export const STAMP_SURFACES = ['main', 'panel', 'surface', 'vacant'] as const;
export type StampSurface = (typeof STAMP_SURFACES)[number];

export const STAMP_SURFACE_CLASS: Record<StampSurface, string> = {
	main: 'bg-main',
	panel: 'bg-panel',
	surface: 'bg-surface',
	vacant: 'vacant'
};

export const STAMP_RATIOS = [
	'none',
	'1-1',
	'3-2',
	'2-3',
	'4-3',
	'3-4',
	'16-9',
	'9-16'
] as const;
export type StampRatio = (typeof STAMP_RATIOS)[number];

export const STAMP_RATIO_CLASS: Record<StampRatio, string> = {
	none: '',
	'1-1': 'frame-1-1',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16'
};
