import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
import type { Tone } from '../../tokens.js';

export const GRAPHS_ORIENTATIONS = ['vertical', 'horizontal'] as const;
export type GraphsOrientation = (typeof GRAPHS_ORIENTATIONS)[number];

export const GRAPHS_SERIES_TONES = ['info', 'warning', 'success', 'danger', 'neutral'] as const;
export type GraphsSeriesTone = (typeof GRAPHS_SERIES_TONES)[number];

export const GRAPHS_TONE_CLASS: Record<Tone, string> = {
	neutral: 'tone-neutral',
	info: 'tone-info',
	success: 'tone-success',
	warning: 'tone-warning',
	danger: 'tone-danger'
};

export const GRAPHS_DOT_CLASS = TONE_TEXT_CLASS;

export const GRAPHS_BAR_HEIGHTS = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg'] as const;
export type GraphsBarHeight = (typeof GRAPHS_BAR_HEIGHTS)[number];
export const defaultGraphsBarHeight: GraphsBarHeight = 'h-md';

export const GRAPHS_RING_SIZES = ['sm', 'md', 'lg'] as const;
export type GraphsRingSize = (typeof GRAPHS_RING_SIZES)[number];
export const defaultGraphsRingSize: GraphsRingSize = 'md';

export const GRAPHS_RING_SIZE_VALUE: Record<GraphsRingSize, string> = {
	sm: '2.5em',
	md: '3.5em',
	lg: '5em'
};

export const GRAPHS_FULL_TURN = 360;

export interface GraphsDatum {
	label: string;
	value: number;
	tone?: Tone;
}

export interface GraphsStackSegment {
	label: string;
	value: number;
	tone?: Tone;
}

export interface GraphsStackRow {
	label: string;
	segments: GraphsStackSegment[];
}

export interface GraphsBulletRange {
	from: number;
	to: number;
	tone?: Tone;
}

export interface GraphsBulletDatum {
	label: string;
	value: number;
	target?: number;
	max?: number;
	tone?: Tone;
	ranges?: GraphsBulletRange[];
}

export interface GraphsGaugeDatum {
	label: string;
	value: number;
	max?: number;
	start?: number;
	sweep?: number;
	tone?: Tone;
}

export interface GraphsLegendItem {
	label: string;
	tone?: Tone;
}

export interface GraphsScaleEntry {
	id: string;
	high: () => number;
}

let graphsIdSeq = 0;

export function nextGraphsId(prefix: string): string {
	graphsIdSeq += 1;
	return `${prefix}-${graphsIdSeq}`;
}

export function clampNumber(value: number, low: number, high: number): number {
	if (Number.isNaN(value)) return low;
	return Math.max(low, Math.min(high, value));
}

export function fractionBetween(value: number, low: number, high: number): number {
	if (!(high > low)) return 0;
	return clampNumber((value - low) / (high - low), 0, 1);
}

export function seriesHigh(values: number[]): number {
	return values.reduce((acc, value) => Math.max(acc, value), 0);
}

export function seriesLow(values: number[]): number {
	if (values.length === 0) return 0;
	return values.reduce((acc, value) => Math.min(acc, value), Number.POSITIVE_INFINITY);
}

export function totalOf(values: number[]): number {
	return values.reduce((acc, value) => acc + (Number.isFinite(value) ? value : 0), 0);
}

export function seriesToneAt(index: number, cycle: readonly Tone[] = GRAPHS_SERIES_TONES): Tone {
	return cycle[index % cycle.length] ?? 'neutral';
}

export function defaultGraphsFormat(value: number): string {
	if (!Number.isFinite(value)) return '—';
	if (Number.isInteger(value)) return String(value);
	return value >= 100 || value <= -100 ? String(Math.round(value)) : value.toFixed(1);
}
