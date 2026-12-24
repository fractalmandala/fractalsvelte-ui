export const BEFORE_AFTER_FRAMES = ['1-1', '16-9', '9-16', '4-3', '3-4', '3-2', '2-3'] as const;
export type BeforeAfterFrame = (typeof BEFORE_AFTER_FRAMES)[number];

export const FRAMES: Record<BeforeAfterFrame, string> = {
	'1-1': 'frame-1-1',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};
