import StampFrame, { type StampFrameProps } from './StampFrame.svelte';
import StampRoot, { type StampRootProps } from './StampRoot.svelte';

export const Stamp = {
	Root: StampRoot,
	Frame: StampFrame
} as const;

export type { StampFrameProps, StampRootProps };

export {
	STAMP_POSITIONS,
	STAMP_RATIOS,
	STAMP_SURFACES,
	STAMP_VARIANTS,
	type StampPosition,
	type StampRatio,
	type StampSurface,
	type StampVariant
} from './stamp-tokens.js';
