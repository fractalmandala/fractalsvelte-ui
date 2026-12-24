import FaderFill, { type FaderFillProps } from './FaderFill.svelte';
import FaderRoot, { type FaderRootProps } from './FaderRoot.svelte';
import FaderScale, { type FaderScaleProps } from './FaderScale.svelte';
import FaderThumb, { type FaderThumbProps } from './FaderThumb.svelte';
import FaderTrack, { type FaderTrackProps } from './FaderTrack.svelte';
import {
	FADER_CAP_PX,
	FADER_CAP_SIZES,
	FADER_CHANNEL_SIZES,
	FADER_POSITIONINGS,
	FADER_TONE_CLASS
} from './fader-tokens.js';
import type { FaderCapSize, FaderChannelSize, FaderPositioning } from './fader-tokens.js';

export const Fader = {
	Root: FaderRoot,
	Track: FaderTrack,
	Fill: FaderFill,
	Thumb: FaderThumb,
	Scale: FaderScale
} as const;

export { FADER_CAP_PX, FADER_CAP_SIZES, FADER_CHANNEL_SIZES, FADER_POSITIONINGS, FADER_TONE_CLASS };
export type { FaderCapSize, FaderChannelSize, FaderPositioning };

export type {
	FaderFillProps,
	FaderRootProps,
	FaderScaleProps,
	FaderThumbProps,
	FaderTrackProps
};
