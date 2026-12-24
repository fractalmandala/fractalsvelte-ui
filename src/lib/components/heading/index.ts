import HeadingRoot, {
	type HeadingLevel,
	type HeadingRootProps,
	type HeadingTag,
	type HeadingTextSize,
	type HeadingTracking,
	type HeadingWeight
} from './HeadingRoot.svelte';

export const Heading = {
	Root: HeadingRoot
} as const;

export type {
	HeadingLevel,
	HeadingRootProps,
	HeadingTag,
	HeadingTextSize,
	HeadingTracking,
	HeadingWeight
};
