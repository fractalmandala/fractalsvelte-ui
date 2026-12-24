export const WMIN_CLASSES = [
	'wmin-xs',
	'wmin-sm',
	'wmin-md',
	'wmin-bs',
	'wmin-lg',
	'wmin-xl'
] as const;
export type WminClass = (typeof WMIN_CLASSES)[number];

export const SPLIT_PX = 12;
export const KEY_STEP = 5;
export const KEY_STEP_BIG = 20;
