import type { IconData } from '@fractaldesign/icons';
import { luBell, luCircleCheck, luCircleX, luInfo, luTriangleAlert } from '@fractaldesign/icons/lucide';
import type { Tone, Align } from '../../tokens.js';

export const TOAST_SIDES = ['top', 'bottom'] as const;
export type ToastSide = (typeof TOAST_SIDES)[number];
export const defaultToastSide: ToastSide = 'bottom';

export const TOAST_ALIGNS: readonly Align[] = ['start', 'center', 'end'];
export type ToastAlign = Align;
export const defaultToastAlign: ToastAlign = 'end';

export const TOAST_DISMISS_REASONS = [
	'timer',
	'close',
	'action',
	'escape',
	'swipe',
	'imperative'
] as const;
export type ToastDismissReason = (typeof TOAST_DISMISS_REASONS)[number];

export const DEFAULT_TOAST_DURATION = 5000;
export const DEFAULT_TOAST_LIMIT = 5;
export const TOAST_TICK_MS = 100;
export const TOAST_EXIT_MS = 240;
export const TOAST_SWIPE_THRESHOLD = 64;

export const TOAST_TONE_ICON: Record<Tone, IconData> = {
	neutral: luBell,
	info: luInfo,
	success: luCircleCheck,
	warning: luTriangleAlert,
	danger: luCircleX
};

export function toastIsSticky(duration: number): boolean {
	return !Number.isFinite(duration) || duration <= 0;
}
