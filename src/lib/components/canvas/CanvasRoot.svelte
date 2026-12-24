<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setCanvasContext } from './context.js';
	import type { CanvasStroke, CanvasTool } from './canvas-tokens.js';
	import {
		downloadCanvas,
		renderCanvas,
		resolveColor
	} from './canvas-render.js';

	export interface CanvasRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		tool?: CanvasTool;
		strokeWidth?: number;
		color?: string;
		strokeCount?: number;
		disabled?: boolean;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		tool = $bindable('pen'),
		strokeWidth = 2,
		color = 'text-primary',
		strokeCount = $bindable(0),
		disabled = false,
		ref = $bindable(null),
		children,
		class: className,
		...restProps
	}: CanvasRootProps = $props();

	let strokes = $state<CanvasStroke[]>([]);
	let redoStack = $state<CanvasStroke[][]>([]);
	let active = $state<CanvasStroke | null>(null);
	let surfaceNode: HTMLCanvasElement | null = null;

	function render(): void {
		if (!surfaceNode) return;
		renderCanvas(surfaceNode, active ? [...strokes, active] : strokes);
	}

	function setTool(next: CanvasTool): void {
		if (disabled) return;
		tool = next;
	}

	function registerSurface(node: HTMLCanvasElement | null): void {
		surfaceNode = node;
	}

	function beginStroke(x: number, y: number): void {
		if (disabled || !surfaceNode || active) return;
		active = {
			tool,
			width: tool === 'eraser' ? strokeWidth * 4 : strokeWidth,
			color: resolveColor(surfaceNode),
			points: [{ x, y }]
		};
	}

	function addPoint(x: number, y: number): void {
		if (!active) return;
		const last = active.points[active.points.length - 1];
		if (last && Math.hypot(last.x - x, last.y - y) < 0.001) return;
		active.points.push({ x, y });
	}

	function endStroke(): void {
		if (!active) return;
		strokes = [...strokes, active];
		active = null;
		redoStack = [];
	}

	function undo(): void {
		if (!strokes.length) return;
		const last = strokes[strokes.length - 1];
		strokes = strokes.slice(0, -1);
		redoStack = [...redoStack, [last]];
	}

	function redo(): void {
		if (!redoStack.length) return;
		const group = redoStack[redoStack.length - 1];
		redoStack = redoStack.slice(0, -1);
		strokes = [...strokes, ...group];
	}

	function clear(): void {
		if (!strokes.length) return;
		redoStack = [...redoStack, strokes];
		strokes = [];
	}

	function download(fileName: string): void {
		if (surfaceNode) downloadCanvas(surfaceNode, fileName);
	}

	$effect(() => {
		if (!surfaceNode) return;
		renderCanvas(surfaceNode, active ? [...strokes, active] : strokes);
	});

	$effect(() => {
		strokeCount = strokes.length;
	});

	setCanvasContext({
		tool: () => tool,
		strokeWidth: () => strokeWidth,
		colorClass: () => color,
		disabled: () => disabled,
		strokeCount: () => strokes.length,
		canUndo: () => strokes.length > 0,
		canRedo: () => redoStack.length > 0,
		setTool,
		registerSurface,
		beginStroke,
		addPoint,
		endStroke,
		redraw: render,
		undo,
		redo,
		clear,
		download
	});
</script>

<div
	bind:this={ref}
	data-slot="canvas"
	class={['box', 'min0', className]}
	{...restProps}
>
	{@render children?.()}
</div>
