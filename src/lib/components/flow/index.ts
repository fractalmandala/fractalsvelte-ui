import FlowControls, { type FlowControlsProps } from './FlowControls.svelte';
import FlowEdge, { type FlowEdgeProps, type FlowMarker } from './FlowEdge.svelte';
import FlowHandle, { type FlowHandleProps } from './FlowHandle.svelte';
import FlowNode, { type FlowNodeProps, type FlowNodeState } from './FlowNode.svelte';
import FlowRoot, { type FlowRootProps } from './FlowRoot.svelte';
import {
	FLOW_COLUMNS,
	FLOW_EDGE_STYLES,
	FLOW_EDGE_TONES,
	FLOW_PLACES,
	FLOW_SIDES,
	type FlowColumn,
	type FlowEdgeStyle,
	type FlowEdgeTone,
	type FlowPlace,
	type FlowSide,
	type FlowBox,
	type FlowPoint
} from './flow-tokens.js';

export const Flow = {
	Root: FlowRoot,
	Node: FlowNode,
	Handle: FlowHandle,
	Edge: FlowEdge,
	Controls: FlowControls
} as const;

export type {
	FlowControlsProps,
	FlowEdgeProps,
	FlowHandleProps,
	FlowNodeProps,
	FlowNodeState,
	FlowRootProps,
	FlowMarker
};

export {
	FLOW_COLUMNS,
	FLOW_EDGE_STYLES,
	FLOW_EDGE_TONES,
	FLOW_PLACES,
	FLOW_SIDES,
	type FlowBox,
	type FlowColumn,
	type FlowEdgeStyle,
	type FlowEdgeTone,
	type FlowPlace,
	type FlowPoint,
	type FlowSide
};
