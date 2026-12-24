import WaterfallHeader, { type WaterfallHeaderProps } from './WaterfallHeader.svelte';
import WaterfallLevel, { type WaterfallLevelProps } from './WaterfallLevel.svelte';
import WaterfallRoot, { type WaterfallRootProps } from './WaterfallRoot.svelte';
import {
	SIDE_BAR_CLASS,
	SIDE_TEXT_CLASS,
	WATERFALL_LEVEL_SIDES,
	WATERFALL_SIDES
} from './waterfall-tokens.js';
import type { WaterfallLevelData, WaterfallSide } from './waterfall-tokens.js';

export const Waterfall = {
	Root: WaterfallRoot,
	Level: WaterfallLevel,
	Header: WaterfallHeader
} as const;

export { SIDE_BAR_CLASS, SIDE_TEXT_CLASS, WATERFALL_LEVEL_SIDES, WATERFALL_SIDES };
export type { WaterfallLevelData, WaterfallSide };
export type { WaterfallHeaderProps, WaterfallLevelProps, WaterfallRootProps };
