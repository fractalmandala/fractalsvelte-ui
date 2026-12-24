import ImageRoot, { type ImageRootProps } from './ImageRoot.svelte';
import { IMAGE_FITS, IMAGE_FRAMES, IMAGE_STATES } from './image-tokens.js';
import type { ImageFit, ImageFrame, ImageState } from './image-tokens.js';

export const Image = {
	Root: ImageRoot
} as const;

export { IMAGE_FITS, IMAGE_FRAMES, IMAGE_STATES };
export type { ImageFit, ImageFrame, ImageRootProps, ImageState };
