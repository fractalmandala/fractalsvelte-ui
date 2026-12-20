import SliderRange, { type SliderRangeProps } from './SliderRange.svelte';
import SliderRoot, { type SliderRootProps } from './SliderRoot.svelte';
import SliderThumb, { type SliderThumbProps } from './SliderThumb.svelte';
import SliderThumbLabel, { type SliderThumbLabelProps } from './SliderThumbLabel.svelte';
import SliderTick, { type SliderTickProps } from './SliderTick.svelte';
import SliderTickLabel, { type SliderTickLabelProps } from './SliderTickLabel.svelte';

export const Slider = {
	Root: SliderRoot,
	Range: SliderRange,
	Thumb: SliderThumb,
	Tick: SliderTick,
	TickLabel: SliderTickLabel,
	ThumbLabel: SliderThumbLabel
} as const;

export type {
	SliderRangeProps,
	SliderRootProps,
	SliderThumbLabelProps,
	SliderThumbProps,
	SliderTickLabelProps,
	SliderTickProps
};
