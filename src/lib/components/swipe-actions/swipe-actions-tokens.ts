import type { Snippet } from 'svelte';

export const SWIPE_ACTION_TONES = [
	'neutral',
	'accent',
	'info',
	'success',
	'warning',
	'danger'
] as const;
export type SwipeActionTone = (typeof SWIPE_ACTION_TONES)[number];

export const SWIPE_ACTION_SIDES = ['leading', 'trailing'] as const;
export type SwipeActionSide = (typeof SWIPE_ACTION_SIDES)[number];

export type SwipeReveal = SwipeActionSide | null;

export interface SwipeAction {
	label: string;
	onSelect: () => void;
	tone?: SwipeActionTone;
	icon?: Snippet;
	disabled?: boolean;
	keepRow?: boolean;
}

export const SWIPE_VARIANT: Record<SwipeActionTone, 'secondary' | 'themed' | 'info' | 'success' | 'warning' | 'danger'> = {
	neutral: 'secondary',
	accent: 'themed',
	info: 'info',
	success: 'success',
	warning: 'warning',
	danger: 'danger'
};

export const SWIPE_DEFAULT_THRESHOLD = 48;
export const SWIPE_RUBBER_FACTOR = 0.3;
export const SWIPE_RUBBER_LIMIT = 56;
export const SWIPE_FULL_RATIO = 0.85;

export function swipeOpposite(side: SwipeActionSide): SwipeActionSide {
	return side === 'leading' ? 'trailing' : 'leading';
}

export function swipeClamp(value: number, min: number, max: number): number {
	return Math.min(Math.max(value, min), max);
}

export function swipeRubber(overshoot: number): number {
	const damped = Math.abs(overshoot) * SWIPE_RUBBER_FACTOR;
	return Math.min(damped, SWIPE_RUBBER_LIMIT);
}
