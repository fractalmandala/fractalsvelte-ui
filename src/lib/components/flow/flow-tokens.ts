import { TONE_BG_CLASS } from '../../internal/tone-classes.js';

export const FLOW_SIDES = ['left', 'right', 'top', 'bottom'] as const;
export type FlowSide = (typeof FLOW_SIDES)[number];

export const FLOW_HANDLE_PIN: Record<FlowSide, string> = {
	left: 'pin-lm',
	right: 'pin-rm',
	top: 'pin-tm',
	bottom: 'pin-bm'
};

export const FLOW_HANDLE_SIZE = 'var(--space-md)';

export const FLOW_OPPOSITE_SIDE: Record<FlowSide, FlowSide> = {
	left: 'right',
	right: 'left',
	top: 'bottom',
	bottom: 'top'
};

export const FLOW_COLUMNS = [1, 2, 3, 4, 5, 6] as const;
export type FlowColumn = (typeof FLOW_COLUMNS)[number];

export const FLOW_COLUMN_CLASS: Record<FlowColumn, string> = {
	1: 'grid-1',
	2: 'grid-2',
	3: 'grid-3',
	4: 'grid-4',
	5: 'grid-5',
	6: 'grid-6'
};

export const FLOW_EDGE_STYLES = ['solid', 'dashed'] as const;
export type FlowEdgeStyle = (typeof FLOW_EDGE_STYLES)[number];

export const FLOW_EDGE_TONES = ['muted', 'neutral', 'info', 'success', 'warning', 'danger'] as const;
export type FlowEdgeTone = (typeof FLOW_EDGE_TONES)[number];

export const FLOW_EDGE_CLASS: Record<FlowEdgeTone, string> = {
	muted: 'state-selected',
	...TONE_BG_CLASS
};

export const FLOW_PLACES = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
export type FlowPlace = (typeof FLOW_PLACES)[number];

export const FLOW_PLACE_PIN: Record<FlowPlace, string> = {
	'top-left': 'pin-tl',
	'top-right': 'pin-tr',
	'bottom-left': 'pin-bl',
	'bottom-right': 'pin-br'
};

export interface FlowBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface FlowPoint {
	x: number;
	y: number;
}

export const FLOW_NUDGE_PX = 16;

export function clampNumber(value: number, low: number, high: number): number {
	if (Number.isNaN(value)) return low;
	return Math.max(low, Math.min(high, value));
}

export function boxCentre(box: FlowBox): FlowPoint {
	return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

export function anchorOf(box: FlowBox, side: FlowSide): FlowPoint {
	if (side === 'left') return { x: box.x, y: box.y + box.height / 2 };
	if (side === 'right') return { x: box.x + box.width, y: box.y + box.height / 2 };
	if (side === 'top') return { x: box.x + box.width / 2, y: box.y };
	return { x: box.x + box.width / 2, y: box.y + box.height };
}

export function autoSide(from: FlowPoint, to: FlowPoint): FlowSide {
	const dx = to.x - from.x;
	const dy = to.y - from.y;
	if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left';
	return dy >= 0 ? 'bottom' : 'top';
}

export function distanceOf(from: FlowPoint, to: FlowPoint): number {
	return Math.hypot(to.x - from.x, to.y - from.y);
}

export function angleOf(from: FlowPoint, to: FlowPoint): number {
	return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}

export function midpointOf(from: FlowPoint, to: FlowPoint): FlowPoint {
	return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
}
