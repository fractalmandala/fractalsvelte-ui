import FrameRoot, { type FrameRootProps } from './FrameRoot.svelte';
import FrameMedia, { type FrameMediaProps } from './FrameMedia.svelte';
import FrameCaption, { type FrameCaptionProps } from './FrameCaption.svelte';

export const Frame = {
	Root: FrameRoot,
	Media: FrameMedia,
	Caption: FrameCaption
} as const;

export type { FrameRootProps, FrameMediaProps, FrameCaptionProps };

export {
	FRAME_RATIOS,
	FRAME_RATIO_CLASSES,
	FRAME_CAPTION_ALIGNS,
	type FrameRatio,
	type FrameCaptionAlign
} from './frame-tokens.js';
