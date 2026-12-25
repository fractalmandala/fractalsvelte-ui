<script lang="ts">
	import { onDestroy, untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { ContainerShape, Gap, Pad, Size, Surface, TextSize } from '../../tokens.js';
	import { setFlowContext, type FlowHandleEntry, type FlowNodeEntry } from './context.js';
	import {
		FLOW_COLUMN_CLASS,
		FLOW_NUDGE_PX,
		clampNumber,
		type FlowBox,
		type FlowColumn,
		type FlowPoint
	} from './flow-tokens.js';

	export interface FlowRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'gap' | 'height' | 'width' | 'role' | 'type' | 'onwheel'
		> {
		type?: 'single' | 'multiple';
		selected?: string | string[];
		zoom?: number;
		minZoom?: number;
		maxZoom?: number;
		zoomStep?: number;
		columns?: FlowColumn;
		gap?: Gap;
		height?: Size;
		shape?: ContainerShape;
		surface?: Surface;
		pad?: Pad;
		textSize?: TextSize;
		pannable?: boolean;
		zoomable?: boolean;
		draggable?: boolean;
		disabled?: boolean;
		label?: string;
		labelledBy?: string;
		onZoomChange?: (zoom: number) => void;
		onSelectedChange?: (selected: string | string[]) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
		controls?: Snippet;
	}

	let {
		type = 'single',
		selected = $bindable(''),
		zoom = $bindable(1),
		minZoom = 0.4,
		maxZoom = 2.5,
		zoomStep = 0.2,
		columns = 2,
		gap = 'gap-lg',
		height = 'h-3xl',
		shape = 'modern',
		surface = 'paneled',
		pad = 'pad-md',
		textSize = 'text-sm',
		pannable = true,
		zoomable = true,
		draggable = true,
		disabled = false,
		label = 'Flow diagram',
		labelledBy,
		onZoomChange,
		onSelectedChange,
		ref = $bindable(null),
		class: className,
		children,
		controls,
		...restProps
	}: FlowRootProps = $props();

	const zoomLow = $derived(Math.min(minZoom, maxZoom));
	const zoomHigh = $derived(Math.max(minZoom, maxZoom));
	const zoomValue = $derived(clampNumber(zoom, zoomLow, zoomHigh));
	const multiple = $derived(type === 'multiple');
	const enabled = $derived(!disabled);

	let pan = $state<FlowPoint>({ x: 0, y: 0 });
	let nodes = $state<FlowNodeEntry[]>([]);
	let handles = $state<FlowHandleEntry[]>([]);
	let nodeBoxes = $state<Record<string, FlowBox>>({});
	let handlePoints = $state<Record<string, FlowPoint>>({});
	let offsets = $state<Record<string, FlowPoint>>({});
	let geom = $state({ ax: 0, ay: 0, ux: 0, uy: 0, vw: 0, vh: 0 });
	let focused = $state('');
	let message = $state('');
	let sizeTick = $state(0);
	let dragging = $state<{ kind: 'pan' | 'node'; id: string; sx: number; sy: number; from: FlowPoint } | null>(
		null
	);
	let planeEl: HTMLDivElement | null = $state(null);
	let observer: ResizeObserver | null = null;

	const selection = $derived.by(() => {
		if (multiple) return Array.isArray(selected) ? selected : selected ? [String(selected)] : [];
		return typeof selected === 'string' && selected ? [selected] : [];
	});
	const rovingId = $derived(focused || nodes[0]?.id || '');

	$effect(() => {
		zoom;
		zoomValue;
		if (zoom !== zoomValue) zoom = zoomValue;
	});

	$effect(() => {
		onZoomChange?.(zoomValue);
	});

	function writeSelection(next: string[]) {
		const resolved = multiple ? next : next[0] ?? '';
		selected = resolved;
		onSelectedChange?.(resolved);
	}

	function registerNode(entry: FlowNodeEntry) {
		if (nodes.some((candidate) => candidate.id === entry.id)) return () => undefined;
		nodes.push(entry);
		return () => {
			const index = nodes.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) nodes.splice(index, 1);
			if (focused === entry.id) focused = '';
			const next = { ...offsets };
			delete next[entry.id];
			offsets = next;
		};
	}

	function registerHandle(entry: FlowHandleEntry) {
		if (handles.some((candidate) => candidate.id === entry.id)) return () => undefined;
		handles.push(entry);
		return () => {
			const index = handles.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) handles.splice(index, 1);
		};
	}

	function isSelected(id: string) {
		return id !== '' && selection.includes(id);
	}

	function isFocused(id: string) {
		return id !== '' && id === rovingId;
	}

	function setFocused(id: string) {
		focused = id;
	}

	function focusIndex(step: number) {
		const usable = nodes.filter((entry) => !entry.disabled());
		if (usable.length === 0) return;
		const at = usable.findIndex((entry) => entry.id === rovingId);
		const next = Math.min(usable.length - 1, Math.max(0, (at < 0 ? 0 : at) + step));
		const picked = usable[next];
		if (picked) moveFocusTo(picked);
	}

	function moveFocusTo(entry: FlowNodeEntry) {
		focused = entry.id;
		entry.node()?.focus();
	}

	function focusStep(direction: 'left' | 'right' | 'up' | 'down') {
		const from = nodeBoxes[rovingId];
		const usable = nodes.filter((entry) => !entry.disabled() && entry.id !== rovingId);
		if (!from || usable.length === 0) {
			focusIndex(direction === 'right' || direction === 'down' ? 1 : -1);
			return;
		}
		const here = { x: from.x + from.width / 2, y: from.y + from.height / 2 };
		let best: FlowNodeEntry | null = null;
		let bestScore = Number.POSITIVE_INFINITY;
		for (const entry of usable) {
			const box = nodeBoxes[entry.id];
			if (!box) continue;
			const there = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
			const dx = there.x - here.x;
			const dy = there.y - here.y;
			const along = direction === 'left' ? -dx : direction === 'right' ? dx : direction === 'up' ? -dy : dy;
			const across = direction === 'left' || direction === 'right' ? Math.abs(dy) : Math.abs(dx);
			if (along <= 1) continue;
			const score = along + across * 2.5;
			if (score < bestScore) {
				bestScore = score;
				best = entry;
			}
		}
		if (best) moveFocusTo(best);
	}

	function select(id: string, additive: boolean) {
		if (!enabled) return;
		const entry = nodes.find((candidate) => candidate.id === id);
		if (!entry || entry.disabled()) return;
		focused = id;
		const picked = selection.includes(id);
		if (multiple && additive) {
			writeSelection(picked ? selection.filter((candidate) => candidate !== id) : [...selection, id]);
			announce(`${entry.label()}, ${picked ? 'deselected' : 'selected'}`);
			return;
		}
		writeSelection([id]);
		announce(`${entry.label()}, selected`);
	}

	function clearSelection() {
		if (!enabled || selection.length === 0) return;
		writeSelection([]);
		announce('Selection cleared');
	}

	function announce(text: string) {
		message = text;
	}

	function offsetOf(id: string): FlowPoint {
		return offsets[id] ?? { x: 0, y: 0 };
	}

	function nudge(id: string, dx: number, dy: number) {
		if (!enabled || !draggable) return;
		const base = offsetOf(id);
		offsets = { ...offsets, [id]: { x: base.x + dx, y: base.y + dy } };
		invalidate();
	}

	function beginNodeDrag(id: string, event: PointerEvent) {
		if (!enabled || !draggable) return;
		const entry = nodes.find((candidate) => candidate.id === id);
		if (!entry || !entry.draggable()) return;
		event.stopPropagation();
		event.preventDefault();
		focused = id;
		entry.node()?.focus();
		ref?.setPointerCapture(event.pointerId);
		dragging = { kind: 'node', id, sx: event.clientX, sy: event.clientY, from: offsetOf(id) };
	}

	function beginPan(event: PointerEvent) {
		if (!enabled || !pannable || dragging) return;
		const target = event.target;
		if (target instanceof Element && target.closest('[data-node],[data-handle],[data-control]')) return;
		ref?.setPointerCapture(event.pointerId);
		dragging = { kind: 'pan', id: '', sx: event.clientX, sy: event.clientY, from: pan };
	}

	function moveDrag(event: PointerEvent) {
		if (!dragging) return;
		const dx = event.clientX - dragging.sx;
		const dy = event.clientY - dragging.sy;
		if (dragging.kind === 'pan') {
			pan = { x: dragging.from.x + dx, y: dragging.from.y + dy };
			return;
		}
		offsets = { ...offsets, [dragging.id]: { x: dragging.from.x + dx / zoomValue, y: dragging.from.y + dy / zoomValue } };
	}

	function endDrag() {
		if (!dragging) return;
		dragging = null;
		invalidate();
	}

	function stepZoom(direction: number) {
		if (!enabled || !zoomable) return;
		const centre = contentCentre();
		const next = clampNumber(zoomValue + direction * zoomStep, zoomLow, zoomHigh);
		if (next === zoomValue) return;
		zoom = next;
		pan = keepCentre(centre, next);
	}

	function contentCentre(): FlowPoint | null {
		const bounds = unionOf(Object.values(nodeBoxes));
		if (!bounds) return null;
		return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
	}

	function keepCentre(point: FlowPoint | null, next: number): FlowPoint {
		if (!point) return pan;
		const cx = geom.vw / 2;
		const cy = geom.vh / 2;
		return {
			x: cx - geom.ax + -next * (point.x - geom.ux),
			y: cy - geom.ay + -next * (point.y - geom.uy)
		};
	}

	function fitView() {
		const bounds = unionOf(Object.values(nodeBoxes));
		if (!bounds || !geom.vw || !geom.vh) return;
		const inset = 24;
		const next = clampNumber(
			Math.min(
				(geom.vw - inset) / Math.max(bounds.width, 1),
				(geom.vh - inset) / Math.max(bounds.height, 1),
				1
			),
			zoomLow,
			zoomHigh
		);
		zoom = next;
		pan = keepCentre({ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }, next);
		announce(`Diagram fitted at ${Math.round(next * 100)} percent`);
	}

	function resetView() {
		zoom = 1;
		pan = { x: 0, y: 0 };
		announce('View reset');
	}

	function invalidate() {
		sizeTick += 1;
	}

	function unionOf(boxes: FlowBox[]): FlowBox | null {
		const filled = boxes.filter((box) => box.width > 0 && box.height > 0);
		if (filled.length === 0) return null;
		let minX = Number.POSITIVE_INFINITY;
		let minY = Number.POSITIVE_INFINITY;
		let maxX = Number.NEGATIVE_INFINITY;
		let maxY = Number.NEGATIVE_INFINITY;
		for (const box of filled) {
			minX = Math.min(minX, box.x);
			minY = Math.min(minY, box.y);
			maxX = Math.max(maxX, box.x + box.width);
			maxY = Math.max(maxY, box.y + box.height);
		}
		return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
	}

	function measure() {
		const plane = planeEl;
		const frame = ref;
		if (!plane || !frame) return;
		const pr = plane.getBoundingClientRect();
		const vr = frame.getBoundingClientRect();
		if (!pr.width || !vr.width) return;
		const scale = zoomValue || 1;
		const pw = pr.width / scale;
		const ph = pr.height / scale;
		geom = {
			ax: pr.left - vr.left - pan.x + pw / 2,
			ay: pr.top - vr.top - pan.y + ph / 2,
			ux: pw / 2,
			uy: ph / 2,
			vw: vr.width,
			vh: vr.height
		};
		const nextBoxes: Record<string, FlowBox> = {};
		for (const entry of nodes) {
			const el = entry.node();
			if (!el) continue;
			const r = el.getBoundingClientRect();
			nextBoxes[entry.id] = {
				x: (r.left - pr.left) / scale,
				y: (r.top - pr.top) / scale,
				width: r.width / scale,
				height: r.height / scale
			};
		}
		const nextPoints: Record<string, FlowPoint> = {};
		for (const entry of handles) {
			const el = entry.node();
			if (!el) continue;
			const r = el.getBoundingClientRect();
			nextPoints[entry.id] = {
				x: (r.left + r.width / 2 - pr.left) / scale,
				y: (r.top + r.height / 2 - pr.top) / scale
			};
		}
		nodeBoxes = nextBoxes;
		handlePoints = nextPoints;
	}

	$effect(() => {
		sizeTick;
		zoomValue;
		nodes.length;
		handles.length;
		pan.x;
		pan.y;
		const frame = requestAnimationFrame(measure);
		return () => cancelAnimationFrame(frame);
	});

	$effect(() => {
		const frame = ref;
		if (!frame) return;
		const report = (): void => {
			untrack(invalidate);
		};
		observer = new ResizeObserver(report);
		observer.observe(frame);
		report();
		return () => {
			observer?.disconnect();
			observer = null;
		};
	});

	onDestroy(() => {
		observer?.disconnect();
		observer = null;
	});

	function onKeyDown(event: KeyboardEvent) {
		if (!enabled) return;
		const key = event.key;
		if (key === 'Tab') return;
		if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowUp' || key === 'ArrowDown') {
			event.preventDefault();
			if (event.shiftKey && focused) {
				const step = FLOW_NUDGE_PX;
				nudge(
					focused,
					key === 'ArrowLeft' ? -step : key === 'ArrowRight' ? step : 0,
					key === 'ArrowUp' ? -step : key === 'ArrowDown' ? step : 0
				);
				return;
			}
			const direction =
				key === 'ArrowLeft' ? 'left' : key === 'ArrowRight' ? 'right' : key === 'ArrowUp' ? 'up' : 'down';
			focusStep(direction);
			return;
		}
		if (key === 'Home' || key === 'End') {
			event.preventDefault();
			focusIndex(key === 'Home' ? -nodes.length : nodes.length);
			return;
		}
		if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
			if (!focused) return;
			event.preventDefault();
			select(focused, multiple);
			return;
		}
		if (key === 'Escape') {
			event.preventDefault();
			clearSelection();
			return;
		}
		if (key === '+' || key === '=') {
			event.preventDefault();
			stepZoom(1);
			return;
		}
		if (key === '-' || key === '_') {
			event.preventDefault();
			stepZoom(-1);
			return;
		}
		if (key === '0') {
			event.preventDefault();
			resetView();
			return;
		}
		if (key === 'f' || key === 'F') {
			event.preventDefault();
			fitView();
			return;
		}
		if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'a' && multiple) {
			event.preventDefault();
			writeSelection(nodes.filter((entry) => !entry.disabled()).map((entry) => entry.id));
			announce(`${selection.length} nodes selected`);
		}
	}

	function onWheel(event: WheelEvent) {
		if (!enabled || !zoomable) return;
		if (!event.ctrlKey && !event.metaKey) return;
		event.preventDefault();
		stepZoom(event.deltaY < 0 ? 1 : -1);
	}

	setFlowContext({
		enabled: () => enabled,
		multiple: () => multiple,
		draggable: () => draggable,
		zoom: () => zoomValue,
		pan: () => pan,
		viewport: () => ({ width: geom.vw, height: geom.vh }),
		boxes: () => nodeBoxes,
		boxOf: (id) => nodeBoxes[id] ?? null,
		pointOf: (id) => handlePoints[id] ?? null,
		nodeLabel: (id) => nodes.find((candidate) => candidate.id === id)?.label() ?? id,
		nodeIds: () => nodes.map((entry) => entry.id),
		isSelected,
		isFocused,
		focusOf: () => rovingId,
		setFocused,
		select,
		clearSelection,
		announce,
		registerNode,
		registerHandle,
		offsetOf,
		nudge,
		beginNodeDrag,
		moveDrag,
		endDrag,
		panBy: (dx, dy) => {
			if (!enabled || !pannable) return;
			pan = { x: pan.x + dx, y: pan.y + dy };
		},
		stepZoom,
		fitView,
		resetView,
		invalidate
	});
</script>

<div
	bind:this={ref}
	role="listbox"
	aria-label={label}
	aria-labelledby={labelledBy}
	aria-multiselectable={multiple || undefined}
	aria-disabled={disabled || undefined}
	data-slot="flow"
	data-zoom={Math.round(zoomValue * 100)}
	data-selected-count={selection.length}
	tabindex={-1}
	class={[
		'box',
		'relative',
		'min0',
		'wfull',
		'overflow-hidden',
		'select-none',
		surface,
		shape,
		height,
		pad,
		textSize,
		pannable ? (dragging?.kind === 'pan' ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default',
		disabled && 'dim pointer-none',
		className
	]}
	onkeydown={onKeyDown}
	onwheel={onWheel}
	onpointerdown={(event) => beginPan(event)}
	onpointermove={(event) => moveDrag(event)}
	onpointerup={() => endDrag()}
	onpointercancel={() => endDrag()}
	{...restProps}
>
	<div
		bind:this={planeEl}
		role="group"
		data-slot="flow-plane"
		class={['grid', 'relative', 'wfull', 'hmax', 'motion', FLOW_COLUMN_CLASS[columns], gap]}
		{@attach cssVars(() => ({ '--mx': pan.x, '--my': pan.y, '--ms': zoomValue }))}
	>
		{@render children?.()}
	</div>

	{#if controls}
		{@render controls()}
	{/if}
</div>

<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
