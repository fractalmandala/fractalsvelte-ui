import { createContext } from 'svelte';
import type { Orientation } from '../../tokens.js';

export interface ResizablePaneRecord {
	readonly id: string;
	readonly defaultSize: number | undefined;
	readonly minSize: number;
	readonly maxSize: number;
	el: HTMLElement | undefined;
}

export interface ResizableBox {
	ix: number;
	iy: number;
	iw: number;
	ih: number;
}

export interface ResizableHandleInfo {
	id: string | undefined;
	now: number;
	min: number;
	max: number;
}

export interface ResizableApi {
	orientation: () => Orientation;
	panes: () => ResizablePaneRecord[];
	sizes: () => number[];
	count: () => number;
	touched: () => boolean;
	register: (pane: ResizablePaneRecord) => () => void;
	sort: () => void;
	setRoot: (el: HTMLElement | undefined) => void;
	measure: () => void;
	indexOf: (id: string) => number;
	sizeOf: (id: string) => number | undefined;
	handleInfo: (index: number) => ResizableHandleInfo;
	dragSpan: () => number;
	resizeBy: (index: number, delta: number) => void;
	jump: (index: number, to: 'min' | 'max') => void;
	reset: (index: number) => void;
	seed: (next: number[]) => void;
	paneBox: (index: number) => ResizableBox | undefined;
	handleBox: (index: number) => ResizableBox | undefined;
}

export const [getResizableContext, setResizableContext, hasResizableContext] =
	createContext<ResizableApi>();

const FALLBACK_CONTEXT: ResizableApi = {
	orientation: () => 'horizontal',
	panes: () => [],
	sizes: () => [],
	count: () => 0,
	touched: () => false,
	register: () => () => undefined,
	sort: () => undefined,
	setRoot: () => undefined,
	measure: () => undefined,
	indexOf: () => -1,
	sizeOf: () => undefined,
	handleInfo: () => ({ id: undefined, now: 0, min: 0, max: 100 }),
	dragSpan: () => 1,
	resizeBy: () => undefined,
	jump: () => undefined,
	reset: () => undefined,
	seed: () => undefined,
	paneBox: () => undefined,
	handleBox: () => undefined
};

export function useResizableContext(): ResizableApi {
	return hasResizableContext() ? getResizableContext() : FALLBACK_CONTEXT;
}
