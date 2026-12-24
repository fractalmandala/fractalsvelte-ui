import ImageCropperHandle, { type ImageCropperHandleProps } from './ImageCropperHandle.svelte';
import ImageCropperImage, { type ImageCropperImageProps } from './ImageCropperImage.svelte';
import ImageCropperRoot, { type ImageCropperRootProps } from './ImageCropperRoot.svelte';
import ImageCropperSelection, { type ImageCropperSelectionProps } from './ImageCropperSelection.svelte';
import ImageCropperViewport, { type ImageCropperViewportProps } from './ImageCropperViewport.svelte';
import {
	ASPECT_RATIOS,
	CORNER_CURSORS,
	CORNER_PINS,
	CROPPER_ASPECTS,
	CROPPER_CORNERS,
	CROPPER_FRAMES,
	CROPPER_ROTATES,
	FRAMES,
	ROT_CLASSES
} from './image-cropper-tokens.js';
import type {
	CropperAspect,
	CropperBox,
	CropperCorner,
	CropperCrop,
	CropperFrame,
	CropperRotate
} from './image-cropper-tokens.js';

export const ImageCropper = {
	Root: ImageCropperRoot,
	Viewport: ImageCropperViewport,
	Image: ImageCropperImage,
	Selection: ImageCropperSelection,
	Handle: ImageCropperHandle
} as const;

export {
	ASPECT_RATIOS,
	CORNER_CURSORS,
	CORNER_PINS,
	CROPPER_ASPECTS,
	CROPPER_CORNERS,
	CROPPER_FRAMES,
	CROPPER_ROTATES,
	FRAMES,
	ROT_CLASSES
};
export type {
	CropperAspect,
	CropperBox,
	CropperCorner,
	CropperCrop,
	CropperFrame,
	CropperRotate
};

export type {
	ImageCropperHandleProps,
	ImageCropperImageProps,
	ImageCropperRootProps,
	ImageCropperSelectionProps,
	ImageCropperViewportProps
};
