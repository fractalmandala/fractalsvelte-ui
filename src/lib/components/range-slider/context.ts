import { createContext } from 'svelte';
import type { ControlShape, Orientation, Tone } from '../../tokens.js';
import type { RangeChannelSize, RangePositioning, RangeThumbSize } from './range-slider-tokens.js';

export type RangeSliderIndex = 0 | 1;

export interface RangeSliderRange {
	low: number;
	high: number;
}

export interface RangeSliderContextValue {
	orientation: () => Orientation;
	tone: () => Tone | undefined;
	thumbSize: () => RangeThumbSize;
	channelSize: () => RangeChannelSize;
	shape: () => ControlShape;
	divisions: () => number;
	min: () => number;
	max: () => number;
	step: () => number;
	positioning: () => RangePositioning;
	span: () => [number, number];
	thumbFraction: (index: RangeSliderIndex) => number;
	valueOf: (index: RangeSliderIndex) => number;
	activeIndex: () => RangeSliderIndex | null;
	dragging: () => boolean;
	disabled: () => boolean;
	registerChannel: (node: HTMLElement | null) => void;
	applyValue: (index: RangeSliderIndex, raw: number, commit: boolean) => void;
	beginDrag: (index: RangeSliderIndex) => void;
	endDrag: () => void;
}

export const [getRangeSliderContext, setRangeSliderContext, hasRangeSliderContext] =
	createContext<RangeSliderContextValue>();

const FALLBACK_CONTEXT: RangeSliderContextValue = {
	orientation: () => 'horizontal',
	tone: () => undefined,
	thumbSize: () => 'h-md',
	channelSize: () => 'h-xs',
	shape: () => 'curved',
	divisions: () => 0,
	min: () => 0,
	max: () => 100,
	step: () => 1,
	positioning: () => 'contain',
	span: () => [0, 0],
	thumbFraction: () => 0,
	valueOf: () => 0,
	activeIndex: () => null,
	dragging: () => false,
	disabled: () => false,
	registerChannel: () => undefined,
	applyValue: () => undefined,
	beginDrag: () => undefined,
	endDrag: () => undefined
};

export function useRangeSliderContext(): RangeSliderContextValue {
	return hasRangeSliderContext() ? getRangeSliderContext() : FALLBACK_CONTEXT;
}
