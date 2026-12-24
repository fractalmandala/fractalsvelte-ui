import CanvasActionButton, {
	type CanvasActionButtonProps
} from './CanvasActionButton.svelte';
import CanvasRoot, { type CanvasRootProps } from './CanvasRoot.svelte';
import CanvasSurface, { type CanvasSurfaceProps } from './CanvasSurface.svelte';
import CanvasToolButton, {
	type CanvasToolButtonProps
} from './CanvasToolButton.svelte';
import CanvasToolbar, { type CanvasToolbarProps } from './CanvasToolbar.svelte';
import {
	CANVAS_ACTIONS,
	CANVAS_ALIGNS,
	CANVAS_COLORS,
	CANVAS_CURSORS,
	CANVAS_FRAMES,
	CANVAS_TOOLS
} from './canvas-tokens.js';
import type {
	CanvasAction,
	CanvasAlign,
	CanvasColorClass,
	CanvasCursor,
	CanvasFrame,
	CanvasStroke,
	CanvasTool
} from './canvas-tokens.js';

export const Canvas = {
	Root: CanvasRoot,
	Surface: CanvasSurface,
	Toolbar: CanvasToolbar,
	ToolButton: CanvasToolButton,
	ActionButton: CanvasActionButton
} as const;

export {
	CANVAS_ACTIONS,
	CANVAS_ALIGNS,
	CANVAS_COLORS,
	CANVAS_CURSORS,
	CANVAS_FRAMES,
	CANVAS_TOOLS
};

export type {
	CanvasAction,
	CanvasAlign,
	CanvasColorClass,
	CanvasCursor,
	CanvasFrame,
	CanvasStroke,
	CanvasTool
};

export type {
	CanvasActionButtonProps,
	CanvasRootProps,
	CanvasSurfaceProps,
	CanvasToolButtonProps,
	CanvasToolbarProps
};
