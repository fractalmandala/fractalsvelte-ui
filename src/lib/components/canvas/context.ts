import { createContext } from 'svelte';
import type { CanvasTool } from './canvas-tokens.js';

export interface CanvasContextValue {
	tool: () => CanvasTool;
	strokeWidth: () => number;
	colorClass: () => string;
	disabled: () => boolean;
	strokeCount: () => number;
	canUndo: () => boolean;
	canRedo: () => boolean;
	setTool: (tool: CanvasTool) => void;
	registerSurface: (node: HTMLCanvasElement | null) => void;
	beginStroke: (x: number, y: number) => void;
	addPoint: (x: number, y: number) => void;
	endStroke: () => void;
	redraw: () => void;
	undo: () => void;
	redo: () => void;
	clear: () => void;
	download: (fileName: string) => void;
}

export const [getCanvasContext, setCanvasContext, hasCanvasContext] =
	createContext<CanvasContextValue>();

const FALLBACK_CONTEXT: CanvasContextValue = {
	tool: () => 'pen',
	strokeWidth: () => 2,
	colorClass: () => 'text-primary',
	disabled: () => false,
	strokeCount: () => 0,
	canUndo: () => false,
	canRedo: () => false,
	setTool: () => undefined,
	registerSurface: () => undefined,
	beginStroke: () => undefined,
	addPoint: () => undefined,
	endStroke: () => undefined,
	redraw: () => undefined,
	undo: () => undefined,
	redo: () => undefined,
	clear: () => undefined,
	download: () => undefined
};

export function useCanvasContext(): CanvasContextValue {
	return hasCanvasContext() ? getCanvasContext() : FALLBACK_CONTEXT;
}
