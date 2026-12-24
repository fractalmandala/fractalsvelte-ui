import { createContext } from 'svelte';
import type { ControlShape, Orientation, Tone } from '../../tokens.js';
import type { FaderCapSize, FaderChannelSize, FaderPositioning } from './fader-tokens.js';

export interface FaderContextValue {
	orientation: () => Orientation;
	tone: () => Tone | undefined;
	capSize: () => FaderCapSize;
	channelSize: () => FaderChannelSize;
	shape: () => ControlShape;
	marks: () => number;
	divisions: () => number;
	fraction: () => number;
	thumbFraction: () => number;
	dragging: () => boolean;
	disabled: () => boolean;
	positioning: () => FaderPositioning;
	min: () => number;
	max: () => number;
	step: () => number;
	registerChannel: (node: HTMLElement | null) => void;
}

export const [getFaderContext, setFaderContext, hasFaderContext] =
	createContext<FaderContextValue>();

const FALLBACK_CONTEXT: FaderContextValue = {
	orientation: () => 'vertical',
	tone: () => undefined,
	capSize: () => 'h-lg',
	channelSize: () => 'h-xs',
	shape: () => 'curved',
	marks: () => 3,
	divisions: () => 0,
	fraction: () => 0,
	thumbFraction: () => 0,
	dragging: () => false,
	disabled: () => false,
	positioning: () => 'contain',
	min: () => 0,
	max: () => 100,
	step: () => 1,
	registerChannel: () => undefined
};

export function useFaderContext(): FaderContextValue {
	return hasFaderContext() ? getFaderContext() : FALLBACK_CONTEXT;
}
