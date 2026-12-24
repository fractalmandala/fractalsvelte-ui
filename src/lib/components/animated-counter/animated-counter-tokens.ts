import type { Align } from '../../tokens.js';

export type AnimatedCounterAlign = Align;

export const ANIMATED_COUNTER_FORMATS = [
	'plain',
	'grouped',
	'percent',
	'currency',
	'compact'
] as const;
export type AnimatedCounterFormat = (typeof ANIMATED_COUNTER_FORMATS)[number];

export const ANIMATED_COUNTER_EASINGS = [
	'linear',
	'easeIn',
	'easeOut',
	'easeInOut',
	'gentle'
] as const;
export type AnimatedCounterEase = (typeof ANIMATED_COUNTER_EASINGS)[number];

export const ANIMATED_COUNTER_DIRECTIONS = ['auto', 'up', 'down'] as const;
export type AnimatedCounterDirection = (typeof ANIMATED_COUNTER_DIRECTIONS)[number];

export const ANIMATED_COUNTER_TRENDS = ['up', 'down', 'none'] as const;
export type AnimatedCounterTrend = (typeof ANIMATED_COUNTER_TRENDS)[number];

export const ANIMATED_COUNTER_MOTION_MODES = ['snap', 'animate'] as const;
export type AnimatedCounterMotionMode = (typeof ANIMATED_COUNTER_MOTION_MODES)[number];

export const ANIMATED_COUNTER_ENTER_MODES = ['reveal', 'plain'] as const;
export type AnimatedCounterEnterMode = (typeof ANIMATED_COUNTER_ENTER_MODES)[number];

export const ANIMATED_COUNTER_WEIGHTS = ['regular', 'medium', 'semibold', 'bold'] as const;
export type AnimatedCounterWeight = (typeof ANIMATED_COUNTER_WEIGHTS)[number];

export const ANIMATED_COUNTER_WEIGHT_CLASSES: Record<AnimatedCounterWeight, string> = {
	regular: 'weight-400',
	medium: 'weight-500',
	semibold: 'weight-600',
	bold: 'weight-700'
};

export const ANIMATED_COUNTER_DEFAULT_DURATION = 700;
export const ANIMATED_COUNTER_DEFAULT_STAGGER = 40;
export const ANIMATED_COUNTER_TOLERANCE = 0.000001;

export interface AnimatedCounterFormatOptions {
	format: AnimatedCounterFormat;
	decimals: number;
	separator: string;
	currency: string;
	showSign: boolean;
}

const COMPACT_UNITS: Array<{ limit: number; suffix: string }> = [
	{ limit: 1e12, suffix: 'T' },
	{ limit: 1e9, suffix: 'B' },
	{ limit: 1e6, suffix: 'M' },
	{ limit: 1e3, suffix: 'k' }
];

export function clampFraction(value: number): number {
	if (!Number.isFinite(value)) return 0;
	return Math.min(1, Math.max(0, value));
}

export function clampDecimals(value: number): number {
	if (!Number.isFinite(value)) return 0;
	return Math.min(12, Math.max(0, Math.round(value)));
}

export function counterEase(ease: AnimatedCounterEase, progress: number): number {
	const t = clampFraction(progress);
	if (ease === 'linear') return t;
	if (ease === 'easeIn') return t * t * t;
	if (ease === 'easeInOut') {
		return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
	}
	if (ease === 'gentle') return 1 - Math.pow(1 - t, 4);
	return 1 - Math.pow(1 - t, 3);
}

function fixedText(value: number, decimals: number): string {
	return value.toFixed(clampDecimals(decimals));
}

function groupInteger(text: string, separator: string): string {
	if (!separator) return text;
	return text.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

function groupedText(value: number, decimals: number, separator: string): string {
	const fixed = fixedText(value, decimals);
	const dot = fixed.indexOf('.');
	const head = dot < 0 ? fixed : fixed.slice(0, dot);
	const tail = dot < 0 ? '' : fixed.slice(dot);
	return `${groupInteger(head, separator)}${tail}`;
}

function compactText(value: number, decimals: number): string {
	for (const unit of COMPACT_UNITS) {
		if (value >= unit.limit) {
			return `${groupedText(value / unit.limit, decimals, '')}${unit.suffix}`;
		}
	}
	return groupedText(value, decimals, '');
}

export function formatCounterValue(
	value: number,
	options: AnimatedCounterFormatOptions
): string {
	const safe = Number.isFinite(value) ? value : 0;
	const magnitude = Math.abs(safe);
	const { format, decimals, separator, currency, showSign } = options;
	let body = '';
	if (format === 'percent') {
		body = `${groupedText(magnitude * 100, decimals, separator)}%`;
	} else if (format === 'currency') {
		body = `${currency}${groupedText(magnitude, decimals, separator)}`;
	} else if (format === 'compact') {
		body = compactText(magnitude, decimals);
	} else if (format === 'grouped') {
		body = groupedText(magnitude, decimals, separator);
	} else {
		body = groupedText(magnitude, decimals, '');
	}
	if (safe < 0) return `-${body}`;
	return showSign && safe > ANIMATED_COUNTER_TOLERANCE ? `+${body}` : body;
}

export function counterChars(text: string): string[] {
	return Array.from(text);
}

export function resolveCounterTrend(
	from: number,
	to: number,
	forced: AnimatedCounterDirection
): AnimatedCounterTrend {
	if (forced === 'up') return 'up';
	if (forced === 'down') return 'down';
	if (to - from > ANIMATED_COUNTER_TOLERANCE) return 'up';
	if (from - to > ANIMATED_COUNTER_TOLERANCE) return 'down';
	return 'none';
}

export function counterTrendLabel(trend: AnimatedCounterTrend): string {
	if (trend === 'up') return 'increasing';
	if (trend === 'down') return 'decreasing';
	return 'unchanged';
}

export function counterTrendClass(trend: AnimatedCounterTrend): string {
	if (trend === 'up') return 'text-theme-up';
	if (trend === 'down') return 'text-theme-down';
	return 'text-secondary';
}

export function counterAlignClass(align: AnimatedCounterAlign): string {
	if (align === 'center') return 'xcenter';
	if (align === 'end') return 'xright';
	return 'xleft';
}

export function prefersReducedMotion(): boolean {
	if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function counterNow(): number {
	return typeof performance !== 'undefined' && typeof performance.now === 'function'
		? performance.now()
		: Date.now();
}
