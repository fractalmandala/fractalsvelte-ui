import { createContext } from 'svelte';
import type {
	CropperBox,
	CropperCorner,
	CropperRotate
} from './image-cropper-tokens.js';

export interface ImageCropperContextValue {
	disabled: () => boolean;
	grid: () => boolean;
	scrim: () => boolean;
	rotate: () => CropperRotate;
	zoom: () => number;
	imageBox: () => CropperBox;
	imgBox: () => CropperBox;
	selectionBox: () => CropperBox;
	bands: () => CropperBox[];
	lines: () => CropperBox[];
	panning: () => boolean;
	registerViewport: (node: HTMLDivElement | null) => void;
	setViewportSize: (width: number, height: number) => void;
	setImageRatio: (ratio: number) => void;
	beginDrag: (mode: 'pan' | 'move' | 'resize', corner: CropperCorner | null, event: PointerEvent) => void;
	moveDrag: (event: PointerEvent) => void;
	endDrag: () => void;
	nudge: (dx: number, dy: number) => void;
	resizeBy: (corner: CropperCorner, dx: number, dy: number) => void;
}

export const [getImageCropperContext, setImageCropperContext, hasImageCropperContext] =
	createContext<ImageCropperContextValue>();

const EMPTY_BOX: CropperBox = { x: 0, y: 0, width: 0, height: 0 };
const EMPTY_BOXES: CropperBox[] = [EMPTY_BOX, EMPTY_BOX, EMPTY_BOX, EMPTY_BOX];

const FALLBACK_CONTEXT: ImageCropperContextValue = {
	disabled: () => false,
	grid: () => false,
	scrim: () => true,
	rotate: () => 0,
	zoom: () => 1,
	imageBox: () => EMPTY_BOX,
	imgBox: () => EMPTY_BOX,
	selectionBox: () => EMPTY_BOX,
	bands: () => EMPTY_BOXES,
	lines: () => EMPTY_BOXES,
	panning: () => false,
	registerViewport: () => undefined,
	setViewportSize: () => undefined,
	setImageRatio: () => undefined,
	beginDrag: () => undefined,
	moveDrag: () => undefined,
	endDrag: () => undefined,
	nudge: () => undefined,
	resizeBy: () => undefined
};

export function useImageCropperContext(): ImageCropperContextValue {
	return hasImageCropperContext() ? getImageCropperContext() : FALLBACK_CONTEXT;
}
