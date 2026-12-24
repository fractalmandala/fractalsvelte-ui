import { createContext } from 'svelte';
import { type ControlShape } from '../../tokens.js';
import type { WaterfallLevelSide } from './waterfall-tokens.js';

export interface WaterfallContextValue {
	maxVolume: () => number;
	animate: () => boolean;
	reveal: () => boolean;
	shape: () => ControlShape;
	barHeight: () => string;
	decimals: () => number;
	sideOf: (levelSide?: WaterfallLevelSide) => WaterfallLevelSide;
}

export const [getWaterfallContext, setWaterfallContext, hasWaterfallContext] =
	createContext<WaterfallContextValue>();

const FALLBACK_CONTEXT: WaterfallContextValue = {
	maxVolume: () => 1,
	animate: () => false,
	reveal: () => false,
	shape: () => 'rect',
	barHeight: () => 'h-sm',
	decimals: () => 2,
	sideOf: (levelSide) => levelSide ?? 'buy'
};

export function useWaterfallContext(): WaterfallContextValue {
	return hasWaterfallContext() ? getWaterfallContext() : FALLBACK_CONTEXT;
}
