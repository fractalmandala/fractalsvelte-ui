export const SKELETON_MOTIONS = ['pulse', 'shimmer', 'none'] as const;
export type SkeletonMotion = (typeof SKELETON_MOTIONS)[number];

export const SKELETON_FILLS = ['panel', 'input', 'surface', 'button'] as const;
export type SkeletonFill = (typeof SKELETON_FILLS)[number];

const FILL_CLASSES: Record<SkeletonFill, string> = {
	panel: 'bg-panel',
	input: 'bg-input',
	surface: 'bg-surface',
	button: 'bg-button'
};

const MOTION_CLASSES: Record<SkeletonMotion, string> = {
	pulse: 'anim-pulse',
	shimmer: 'anim-shimmer',
	none: ''
};

export function skeletonFillClass(fill: SkeletonFill): string {
	return FILL_CLASSES[fill];
}

export function skeletonMotionClass(motion: SkeletonMotion): string {
	return MOTION_CLASSES[motion];
}

export const SKELETON_MAX_LINES = 12;

export function skeletonLineCount(lines: number): number {
	if (!Number.isFinite(lines)) return 1;
	return Math.max(1, Math.min(SKELETON_MAX_LINES, Math.round(lines)));
}
