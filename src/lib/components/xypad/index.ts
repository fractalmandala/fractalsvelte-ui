import XYPadCrosshair, { type XYPadCrosshairProps } from './XYPadCrosshair.svelte';
import XYPadGrid, { type XYPadGridProps } from './XYPadGrid.svelte';
import XYPadReadout, { type XYPadReadoutProps } from './XYPadReadout.svelte';
import XYPadRoot, { type XYPadRootProps } from './XYPadRoot.svelte';
import XYPadThumb, { type XYPadThumbProps } from './XYPadThumb.svelte';
import {
	clampUnit,
	snapTo,
	XYPAD_DEFAULT_STEP,
	XYPAD_DEFAULT_THUMB_PX,
	XYPAD_SIZE_PX,
	XYPAD_SIZES,
	XYPAD_TONE_CLASS,
	XYPAD_Y_ORIGINS,
	type XYPadSize,
	type XYPadValue,
	type XYPadYOrigin
} from './xypad-tokens.js';

export const XYPad = {
	Root: XYPadRoot,
	Grid: XYPadGrid,
	Crosshair: XYPadCrosshair,
	Thumb: XYPadThumb,
	Readout: XYPadReadout
} as const;

export {
	clampUnit,
	snapTo,
	XYPAD_DEFAULT_STEP,
	XYPAD_DEFAULT_THUMB_PX,
	XYPAD_SIZE_PX,
	XYPAD_SIZES,
	XYPAD_TONE_CLASS,
	XYPAD_Y_ORIGINS
};

export type { XYPadSize, XYPadValue, XYPadYOrigin };

export type {
	XYPadCrosshairProps,
	XYPadGridProps,
	XYPadReadoutProps,
	XYPadRootProps,
	XYPadThumbProps
};
