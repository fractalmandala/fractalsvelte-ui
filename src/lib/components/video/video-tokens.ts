export const VIDEO_FRAMES = ['1-1', '16-9', '9-16', '4-3', '3-4', '3-2', '2-3'] as const;
export type VideoFrame = (typeof VIDEO_FRAMES)[number];

export const VIDEO_FITS = ['cover', 'contain', 'fill', 'scale-down'] as const;
export type VideoFit = (typeof VIDEO_FITS)[number];

export const VIDEO_PRELOADS = ['auto', 'metadata', 'none'] as const;
export type VideoPreload = (typeof VIDEO_PRELOADS)[number];

export const VIDEO_TIME_LAYOUTS = ['both', 'elapsed', 'remaining', 'total'] as const;
export type VideoTimeLayout = (typeof VIDEO_TIME_LAYOUTS)[number];

export const FRAMES: Record<VideoFrame, string> = {
	'1-1': 'frame-1-1',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};

export const FITS: Record<VideoFit, string> = {
	cover: 'fit-cover',
	contain: 'fit-contain',
	fill: 'fit-fill',
	'scale-down': 'fit-scale-down'
};

export const ICON_SIZES: Record<string, number> = {
	'h-xs': 10,
	'h-sm': 12,
	'h-md': 14,
	'h-bs': 16,
	'h-lg': 18,
	'h-xl': 20,
	'h-2xl': 24,
	'h-3xl': 28
};
