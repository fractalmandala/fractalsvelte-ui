import RangeSliderFill, { type RangeSliderFillProps } from './RangeSliderFill.svelte';
import RangeSliderRoot, { type RangeSliderRootProps } from './RangeSliderRoot.svelte';
import RangeSliderScale, { type RangeSliderScaleProps } from './RangeSliderScale.svelte';
import RangeSliderThumb, { type RangeSliderThumbProps } from './RangeSliderThumb.svelte';
import RangeSliderTrack, { type RangeSliderTrackProps } from './RangeSliderTrack.svelte';
import type { RangeSliderIndex, RangeSliderRange } from './context.js';
import {
	RANGE_CHANNEL_SIZES,
	RANGE_POSITIONINGS,
	RANGE_THUMB_PX,
	RANGE_THUMB_SIZES,
	RANGE_TONE_CLASS
} from './range-slider-tokens.js';
import type { RangeChannelSize, RangePositioning, RangeThumbSize } from './range-slider-tokens.js';

export const RangeSlider = {
	Root: RangeSliderRoot,
	Track: RangeSliderTrack,
	Fill: RangeSliderFill,
	Thumb: RangeSliderThumb,
	Scale: RangeSliderScale
} as const;

export {
	RANGE_CHANNEL_SIZES,
	RANGE_POSITIONINGS,
	RANGE_THUMB_PX,
	RANGE_THUMB_SIZES,
	RANGE_TONE_CLASS
};
export type { RangeChannelSize, RangePositioning, RangeThumbSize };
export type { RangeSliderIndex, RangeSliderRange };

export type {
	RangeSliderFillProps,
	RangeSliderRootProps,
	RangeSliderScaleProps,
	RangeSliderThumbProps,
	RangeSliderTrackProps
};
