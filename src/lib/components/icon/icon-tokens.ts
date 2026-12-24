import type { IconData } from '@fractaldesign/icons';
import { SIZES } from '../../tokens.js';

export const ICON_SIZE_INHERIT = 'inherit';

export const ICON_SIZES = [...SIZES, ICON_SIZE_INHERIT] as const;
export type IconScale = (typeof ICON_SIZES)[number];

export const ICON_WEIGHTS = ['light', 'regular', 'bold'] as const;
export type IconWeight = (typeof ICON_WEIGHTS)[number];

export const ICON_WEIGHT_STROKE: Record<IconWeight, number> = {
	light: 1.5,
	regular: 2,
	bold: 2.75
};

export const ICON_MOTIONS = ['none', 'spin', 'pulse'] as const;
export type IconMotion = (typeof ICON_MOTIONS)[number];

export const ICON_MOTION_CLASS: Record<IconMotion, string> = {
	none: '',
	spin: 'anim-spin',
	pulse: 'anim-pulse'
};

export function withIconWeight(icon: IconData, weight: IconWeight): IconData {
	const stroke = String(ICON_WEIGHT_STROKE[weight]);
	const body = icon.body.replace(/stroke-width=(["'])[^"']*\1/g, `stroke-width=$1${stroke}$1`);
	return body === icon.body ? icon : { ...icon, body };
}
