export const CANVAS_TOOLS = ['pen', 'eraser'] as const;
export type CanvasTool = (typeof CANVAS_TOOLS)[number];

export const CANVAS_ACTIONS = ['undo', 'redo', 'clear', 'download'] as const;
export type CanvasAction = (typeof CANVAS_ACTIONS)[number];

export const CANVAS_FRAMES = [
	'1-1',
	'16-9',
	'9-16',
	'4-3',
	'3-4',
	'3-2',
	'2-3'
] as const;
export type CanvasFrame = (typeof CANVAS_FRAMES)[number];

export const FRAMES: Record<CanvasFrame, string> = {
	'1-1': 'frame-1-1',
	'16-9': 'frame-16-9',
	'9-16': 'frame-9-16',
	'4-3': 'frame-4-3',
	'3-4': 'frame-3-4',
	'3-2': 'frame-3-2',
	'2-3': 'frame-2-3'
};

export const CANVAS_CURSORS = ['crosshair', 'move', 'default'] as const;
export type CanvasCursor = (typeof CANVAS_CURSORS)[number];

export const CURSORS: Record<CanvasCursor, string> = {
	crosshair: 'cursor-crosshair',
	move: 'cursor-move',
	default: 'cursor-default'
};

export const CANVAS_ALIGNS = ['start', 'center', 'end'] as const;
export type CanvasAlign = (typeof CANVAS_ALIGNS)[number];

export const ALIGNS: Record<CanvasAlign, string> = {
	start: 'xleft',
	center: 'xcenter',
	end: 'xright'
};

export const CANVAS_COLORS = [
	'text-primary',
	'text-secondary',
	'text-danger',
	'text-warning',
	'text-success'
] as const;
export type CanvasColorClass = (typeof CANVAS_COLORS)[number];

export interface CanvasStroke {
	tool: CanvasTool;
	width: number;
	color: string;
	points: { x: number; y: number }[];
}
