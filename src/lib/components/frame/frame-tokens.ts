export const FRAME_RATIOS = ['1-1', '4-3', '3-4', '16-9', '9-16', '3-2', '2-3'] as const;
export type FrameRatio = (typeof FRAME_RATIOS)[number];

export const FRAME_RATIO_CLASSES: Record<FrameRatio, string> = {
	'1-1': 'frame-1-1',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};

export const FRAME_CAPTION_ALIGNS = ['xleft', 'xcenter', 'xright'] as const;
export type FrameCaptionAlign = (typeof FRAME_CAPTION_ALIGNS)[number];
