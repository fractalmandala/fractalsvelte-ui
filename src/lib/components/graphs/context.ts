import { createContext } from 'svelte';
import {
	GRAPHS_ORIENTATIONS,
	fractionBetween,
	type GraphsOrientation,
	type GraphsScaleEntry
} from './graphs-tokens.js';

export interface GraphsContextValue {
	enabled: () => boolean;
	orientation: () => GraphsOrientation;
	domainLow: () => number;
	domainHigh: () => number;
	fraction: (value: number) => number;
	format: (value: number) => string;
	highlight: () => number;
	setHighlight: (index: number) => void;
	registerScale: (entry: GraphsScaleEntry) => () => void;
}

export const [getGraphsContext, setGraphsContext, hasGraphsContext] =
	createContext<GraphsContextValue>();

const FALLBACK_CONTEXT: GraphsContextValue = {
	enabled: () => true,
	orientation: () => GRAPHS_ORIENTATIONS[0],
	domainLow: () => 0,
	domainHigh: () => 1,
	fraction: (value) => fractionBetween(value, 0, 1),
	format: (value) => String(value),
	highlight: () => -1,
	setHighlight: () => undefined,
	registerScale: () => () => undefined
};

export function useGraphsContext(): GraphsContextValue {
	return hasGraphsContext() ? getGraphsContext() : FALLBACK_CONTEXT;
}
