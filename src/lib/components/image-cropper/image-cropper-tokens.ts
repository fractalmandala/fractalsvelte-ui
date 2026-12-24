export const CROPPER_FRAMES = ['1-1', '16-9', '9-16', '4-3', '3-4', '3-2', '2-3'] as const;
export type CropperFrame = (typeof CROPPER_FRAMES)[number];

export const CROPPER_ASPECTS = ['free', ...CROPPER_FRAMES] as const;
export type CropperAspect = (typeof CROPPER_ASPECTS)[number];

export const CROPPER_ROTATES = [0, 90, 180, 270] as const;
export type CropperRotate = (typeof CROPPER_ROTATES)[number];

export const CROPPER_CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
export type CropperCorner = (typeof CROPPER_CORNERS)[number];

export interface CropperBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface CropperCrop {
	x: number;
	y: number;
	width: number;
	height: number;
}

export const FRAMES: Record<CropperFrame, string> = {
	'1-1': 'frame-1-1',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};

export const ASPECT_RATIOS: Record<CropperAspect, number | undefined> = {
	free: undefined,
	'1-1': 1,
	'16-9': 16 / 9,
	'9-16': 9 / 16,
	'4-3': 4 / 3,
	'3-4': 3 / 4,
	'3-2': 3 / 2,
	'2-3': 2 / 3
};

export const ROT_CLASSES: Record<CropperRotate, string | undefined> = {
	0: undefined,
	90: 'rot-90',
	180: 'rot-180',
	270: 'rot-270'
};

export const CORNER_PINS: Record<CropperCorner, string> = {
	'top-left': 'pin-tl',
	'top-right': 'pin-tr',
	'bottom-left': 'pin-bl',
	'bottom-right': 'pin-br'
};

export const CORNER_CURSORS: Record<CropperCorner, string> = {
	'top-left': 'cursor-nwse-resize',
	'top-right': 'cursor-nesw-resize',
	'bottom-left': 'cursor-nesw-resize',
	'bottom-right': 'cursor-nwse-resize'
};
