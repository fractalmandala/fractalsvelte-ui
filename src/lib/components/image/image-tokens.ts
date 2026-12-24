export const IMAGE_FITS = ['cover', 'contain', 'fill', 'scale-down'] as const;
export type ImageFit = (typeof IMAGE_FITS)[number];

export const IMAGE_FRAMES = ['1-1', '16-9', '9-16', '4-3', '3-4', '3-2', '2-3'] as const;
export type ImageFrame = (typeof IMAGE_FRAMES)[number];

export const IMAGE_STATES = ['idle', 'loading', 'loaded', 'error'] as const;
export type ImageState = (typeof IMAGE_STATES)[number];

export const FITS: Record<ImageFit, string> = {
	cover: 'fit-cover',
	contain: 'fit-contain',
	fill: 'fit-fill',
	'scale-down': 'fit-scale-down'
};

export const FRAMES: Record<ImageFrame, string> = {
	'1-1': 'frame-1-1',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};
