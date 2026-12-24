import { createContext } from 'svelte';
import type { FlowBox, FlowPoint, FlowSide } from './flow-tokens.js';

export interface FlowNodeEntry {
	id: string;
	label: () => string;
	node: () => HTMLElement | null;
	origin: () => FlowPoint;
	draggable: () => boolean;
	disabled: () => boolean;
}

export interface FlowHandleEntry {
	id: string;
	nodeId: () => string;
	side: () => FlowSide;
	node: () => HTMLElement | null;
}

export interface FlowContextValue {
	enabled: () => boolean;
	multiple: () => boolean;
	draggable: () => boolean;
	zoom: () => number;
	pan: () => FlowPoint;
	viewport: () => { width: number; height: number };
	boxes: () => Record<string, FlowBox>;
	boxOf: (id: string) => FlowBox | null;
	pointOf: (id: string) => FlowPoint | null;
	nodeLabel: (id: string) => string;
	nodeIds: () => string[];
	isSelected: (id: string) => boolean;
	isFocused: (id: string) => boolean;
	focusOf: () => string;
	setFocused: (id: string) => void;
	select: (id: string, additive: boolean) => void;
	clearSelection: () => void;
	announce: (text: string) => void;
	registerNode: (entry: FlowNodeEntry) => () => void;
	registerHandle: (entry: FlowHandleEntry) => () => void;
	offsetOf: (id: string) => FlowPoint;
	nudge: (id: string, dx: number, dy: number) => void;
	beginNodeDrag: (id: string, event: PointerEvent) => void;
	moveDrag: (event: PointerEvent) => void;
	endDrag: () => void;
	panBy: (dx: number, dy: number) => void;
	stepZoom: (direction: number) => void;
	fitView: () => void;
	resetView: () => void;
	invalidate: () => void;
}

export interface FlowNodeContextValue {
	nodeId: () => string;
	enabled: () => boolean;
}

export const [getFlowContext, setFlowContext, hasFlowContext] = createContext<FlowContextValue>();

export const [getFlowNodeContext, setFlowNodeContext, hasFlowNodeContext] =
	createContext<FlowNodeContextValue>();

const EMPTY_POINT: FlowPoint = { x: 0, y: 0 };
const EMPTY_SIZE = { width: 0, height: 0 };

const FALLBACK_CONTEXT: FlowContextValue = {
	enabled: () => false,
	multiple: () => false,
	draggable: () => false,
	zoom: () => 1,
	pan: () => EMPTY_POINT,
	viewport: () => EMPTY_SIZE,
	boxes: () => ({}),
	boxOf: () => null,
	pointOf: () => null,
	nodeLabel: () => '',
	nodeIds: () => [],
	isSelected: () => false,
	isFocused: () => false,
	focusOf: () => '',
	setFocused: () => undefined,
	select: () => undefined,
	clearSelection: () => undefined,
	announce: () => undefined,
	registerNode: () => () => undefined,
	registerHandle: () => () => undefined,
	offsetOf: () => EMPTY_POINT,
	nudge: () => undefined,
	beginNodeDrag: () => undefined,
	moveDrag: () => undefined,
	endDrag: () => undefined,
	panBy: () => undefined,
	stepZoom: () => undefined,
	fitView: () => undefined,
	resetView: () => undefined,
	invalidate: () => undefined
};

const FALLBACK_NODE_CONTEXT: FlowNodeContextValue = {
	nodeId: () => '',
	enabled: () => false
};

export function useFlowContext(): FlowContextValue {
	return hasFlowContext() ? getFlowContext() : FALLBACK_CONTEXT;
}

export function useFlowNodeContext(): FlowNodeContextValue {
	return hasFlowNodeContext() ? getFlowNodeContext() : FALLBACK_NODE_CONTEXT;
}
