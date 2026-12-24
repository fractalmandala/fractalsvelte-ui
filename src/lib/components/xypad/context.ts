import { createContext } from 'svelte';
import type { Tone } from '../../tokens.js';
import type { XYPadValue, XYPadYOrigin } from './xypad-tokens.js';

export interface XYPadContextValue {
	tone: () => Tone | undefined;
	label: () => string | undefined;
	value: () => XYPadValue;
	pixel: () => { x: number; y: number };
	bounds: () => { width: number; height: number };
	divisions: () => number;
	step: () => number;
	yOrigin: () => XYPadYOrigin;
	showValue: () => boolean;
	dragging: () => boolean;
	disabled: () => boolean;
	formatValue: (value: XYPadValue) => string;
}

export const [getXYPadContext, setXYPadContext, hasXYPadContext] =
	createContext<XYPadContextValue>();

const FALLBACK_CONTEXT: XYPadContextValue = {
	tone: () => undefined,
	label: () => undefined,
	value: () => ({ x: 0.5, y: 0.5 }),
	pixel: () => ({ x: 0, y: 0 }),
	bounds: () => ({ width: 0, height: 0 }),
	divisions: () => 0,
	step: () => 0.05,
	yOrigin: () => 'bottom',
	showValue: () => true,
	dragging: () => false,
	disabled: () => false,
	formatValue: (value: XYPadValue) => `${value.x}, ${value.y}`
};

export function useXYPadContext(): XYPadContextValue {
	return hasXYPadContext() ? getXYPadContext() : FALLBACK_CONTEXT;
}
