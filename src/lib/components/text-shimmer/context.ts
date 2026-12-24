import { createContext } from 'svelte';
import type { TextShimmerLayer } from './text-shimmer-tokens.js';

export interface TextShimmerContextValue {
	active: () => boolean;
	layer: () => TextShimmerLayer;
}

export const [getTextShimmerContext, setTextShimmerContext, hasTextShimmerContext] =
	createContext<TextShimmerContextValue>();

const FALLBACK_CONTEXT: TextShimmerContextValue = {
	active: () => true,
	layer: () => 'above'
};

export function useTextShimmerContext(): TextShimmerContextValue {
	return hasTextShimmerContext() ? getTextShimmerContext() : FALLBACK_CONTEXT;
}
