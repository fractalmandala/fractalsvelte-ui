import TextShimmerLabel, { type TextShimmerLabelProps } from './TextShimmerLabel.svelte';
import TextShimmerRoot, { type TextShimmerRootProps } from './TextShimmerRoot.svelte';
import TextShimmerSweep, { type TextShimmerSweepProps } from './TextShimmerSweep.svelte';
import {
	TEXT_SHIMMER_LABEL_STACK,
	TEXT_SHIMMER_SWEEP_STACK,
	TEXT_SHIMMER_LAYERS,
	TEXT_SHIMMER_TAGS,
	TEXT_SHIMMER_TEXTS
} from './text-shimmer-tokens.js';
import type { TextShimmerLayer, TextShimmerTag } from './text-shimmer-tokens.js';

export const TextShimmer = {
	Root: TextShimmerRoot,
	Label: TextShimmerLabel,
	Sweep: TextShimmerSweep
} as const;

export {
	TEXT_SHIMMER_LABEL_STACK,
	TEXT_SHIMMER_SWEEP_STACK,
	TEXT_SHIMMER_LAYERS,
	TEXT_SHIMMER_TAGS,
	TEXT_SHIMMER_TEXTS
};
export type {
	TextShimmerLabelProps,
	TextShimmerLayer,
	TextShimmerRootProps,
	TextShimmerSweepProps,
	TextShimmerTag
};
