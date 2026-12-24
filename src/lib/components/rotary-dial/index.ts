import RotaryDialPointer, { type RotaryDialPointerProps } from './RotaryDialPointer.svelte';
import RotaryDialReadout, { type RotaryDialReadoutProps } from './RotaryDialReadout.svelte';
import RotaryDialRing, { type RotaryDialRingProps } from './RotaryDialRing.svelte';
import RotaryDialRoot, { type RotaryDialRootProps } from './RotaryDialRoot.svelte';
import {
	ROTARY_DIAL_DEFAULT_START_ANGLE,
	ROTARY_DIAL_DEFAULT_SWEEP,
	ROTARY_DIAL_DRAGS,
	ROTARY_DIAL_SIZE_PX,
	ROTARY_DIAL_SIZE_TEXT,
	ROTARY_DIAL_SIZES,
	ROTARY_DIAL_TONE_CLASS,
	ROTARY_DIAL_VERTICAL_PIXELS,
	type RotaryDialDrag,
	type RotaryDialSize
} from './rotary-dial-tokens.js';

export const RotaryDial = {
	Root: RotaryDialRoot,
	Ring: RotaryDialRing,
	Pointer: RotaryDialPointer,
	Readout: RotaryDialReadout
} as const;

export {
	ROTARY_DIAL_DEFAULT_START_ANGLE,
	ROTARY_DIAL_DEFAULT_SWEEP,
	ROTARY_DIAL_DRAGS,
	ROTARY_DIAL_SIZE_PX,
	ROTARY_DIAL_SIZE_TEXT,
	ROTARY_DIAL_SIZES,
	ROTARY_DIAL_TONE_CLASS,
	ROTARY_DIAL_VERTICAL_PIXELS
};

export type { RotaryDialDrag, RotaryDialSize };

export type {
	RotaryDialPointerProps,
	RotaryDialReadoutProps,
	RotaryDialRingProps,
	RotaryDialRootProps
};
