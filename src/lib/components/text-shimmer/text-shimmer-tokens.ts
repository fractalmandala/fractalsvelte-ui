export const TEXT_SHIMMER_TAGS = ['span', 'p', 'div', 'h2', 'h3', 'h4'] as const;
export type TextShimmerTag = (typeof TEXT_SHIMMER_TAGS)[number];

export const TEXT_SHIMMER_LAYERS = ['above', 'behind'] as const;
export type TextShimmerLayer = (typeof TEXT_SHIMMER_LAYERS)[number];

export const TEXT_SHIMMER_SWEEP_STACK: Record<TextShimmerLayer, string | undefined> = {
	above: 'z-raised',
	behind: undefined
};

export const TEXT_SHIMMER_LABEL_STACK: Record<TextShimmerLayer, string | undefined> = {
	above: undefined,
	behind: 'z-raised'
};

export const TEXT_SHIMMER_TEXTS = [
	'Reading the workspace',
	'Thinking it through',
	'Writing the answer'
] as const;
