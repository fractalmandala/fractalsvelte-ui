<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luGripHorizontal, luGripVertical } from '@fractaldesign/icons/lucide';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { useResizableContext } from './context.js';
	import { cssBoxVars } from './resizable.svelte.js';
	import { KEY_STEP, KEY_STEP_BIG } from './resizable-tokens.js';

	export interface ResizableHandleProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role' | 'tabindex'> {
		label?: string;
		withGrip?: boolean;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		label = 'Resize panels',
		withGrip = true,
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		...restProps
	}: ResizableHandleProps = $props();

	const group = useResizableContext();
	let el: HTMLElement | undefined = $state(undefined);
	let active = $state(false);

	const horizontal = $derived(group.orientation() === 'horizontal');
	const index = $derived.by(() => {
		if (!el) return 0;
		let before = 0;
		for (const pane of group.panes()) {
			if (pane.el && pane.el.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
				before++;
		}
		return Math.max(0, before - 1);
	});
	const info = $derived(group.handleInfo(index));
	const box = $derived(horizontal ? undefined : group.handleBox(index));
	const span = $derived(group.dragSpan());

	let drag: { last: number } | null = null;

	function mount(node: HTMLElement): () => void {
		el = node;
		ref = node;
		return () => {
			el = undefined;
			ref = null;
		};
	}

	function down(event: PointerEvent): void {
		if (event.button !== 0 || !el) return;
		event.preventDefault();
		el.setPointerCapture(event.pointerId);
		el.focus();
		drag = { last: horizontal ? event.clientX : event.clientY };
		active = true;
	}

	function move(event: PointerEvent): void {
		if (!drag) return;
		const coord = horizontal ? event.clientX : event.clientY;
		const delta = ((coord - drag.last) / span) * 100;
		drag.last = coord;
		group.resizeBy(index, delta);
	}

	function up(event: PointerEvent): void {
		if (!drag) return;
		if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
		drag = null;
		active = false;
	}

	function key(event: KeyboardEvent): void {
		const back = horizontal ? 'ArrowLeft' : 'ArrowUp';
		const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
		const step = event.shiftKey ? KEY_STEP_BIG : KEY_STEP;
		if (event.key === back) group.resizeBy(index, -step);
		else if (event.key === forward) group.resizeBy(index, step);
		else if (event.key === 'Home') group.jump(index, 'min');
		else if (event.key === 'End') group.jump(index, 'max');
		else return;
		event.preventDefault();
	}
</script>

<div
	{...restProps}
	data-slot="resizable-handle"
	role="slider"
	tabindex="0"
	aria-label={label}
	aria-orientation={horizontal ? 'vertical' : 'horizontal'}
	aria-controls={info.id}
	aria-valuenow={Math.round(info.now)}
	aria-valuemin={Math.round(info.min)}
	aria-valuemax={Math.round(info.max)}
	data-dragging={active || undefined}
	class={[
		horizontal
			? 'row shrink-0 bl pad-xs cursor-col-resize'
			: 'indicator pointer-auto row bt-sub cursor-row-resize',
		'xcenter ycenter touch-none select-none focus-ring z-raised bg-surface',
		active && 'bg-panel',
		className
	]}
	{@attach mount}
	{@attach cssBoxVars(box)}
	onpointerdown={down}
	onpointermove={move}
	onpointerup={up}
	onpointercancel={up}
	onkeydown={key}
	ondblclick={() => group.reset(index)}
>
	{#if withGrip}
		<Icon icon={horizontal ? luGripVertical : luGripHorizontal} size={horizontal ? 12 : 10} class={textColor} />
	{/if}
</div>
