import { createContext } from 'svelte';
import type { TextSize, Tone } from '../../tokens.js';
import type { RotaryDialDrag } from './rotary-dial-tokens.js';

export interface RotaryDialContextValue {
	tone: () => Tone | undefined;
	textSize: () => TextSize | undefined;
	diameter: () => number;
	sweep: () => number;
	startAngle: () => number;
	fraction: () => number;
	ringFraction: () => number;
	angle: () => number;
	value: () => number;
	min: () => number;
	max: () => number;
	step: () => number;
	label: () => string | undefined;
	showValue: () => boolean;
	drag: () => RotaryDialDrag;
	dragging: () => boolean;
	disabled: () => boolean;
	formatValue: (value: number) => string;
}

export const [getRotaryDialContext, setRotaryDialContext, hasRotaryDialContext] =
	createContext<RotaryDialContextValue>();

const FALLBACK_CONTEXT: RotaryDialContextValue = {
	tone: () => undefined,
	textSize: () => undefined,
	diameter: () => 96,
	sweep: () => 270,
	startAngle: () => 135,
	fraction: () => 0,
	ringFraction: () => 0,
	angle: () => 135,
	value: () => 0,
	min: () => 0,
	max: () => 100,
	step: () => 1,
	label: () => undefined,
	showValue: () => true,
	drag: () => 'angle',
	dragging: () => false,
	disabled: () => false,
	formatValue: (value: number) => String(value)
};

export function useRotaryDialContext(): RotaryDialContextValue {
	return hasRotaryDialContext() ? getRotaryDialContext() : FALLBACK_CONTEXT;
}
