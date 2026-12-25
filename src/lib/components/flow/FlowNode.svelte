<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import type { Tone } from '../../tokens.js';
	import { setFlowNodeContext, useFlowContext } from './context.js';
	import type { FlowPoint } from './flow-tokens.js';

	export interface FlowNodeState {
		selected: boolean;
		focused: boolean;
		dragging: boolean;
		placed: boolean;
	}

	export interface FlowNodeProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role' | 'tabindex'> {
		id: string;
		label?: string;
		description?: string;
		x?: number;
		y?: number;
		status?: Tone;
		disabled?: boolean;
		draggable?: boolean;
		onclick?: (event: MouseEvent & { currentTarget: HTMLDivElement }) => void;
		leading?: Snippet<[FlowNodeState]>;
		trailing?: Snippet<[FlowNodeState]>;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		id,
		label,
		description,
		x,
		y,
		status,
		disabled = false,
		draggable,
		onclick,
		leading,
		trailing,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FlowNodeProps = $props();

	const flow = useFlowContext();

	const text = $derived(label ?? id);
	const placed = $derived(x !== undefined || y !== undefined);
	const canDrag = $derived(draggable ?? flow.draggable());
	const picked = $derived(flow.isSelected(id));
	const focused = $derived(flow.isFocused(id));
	const offset = $derived(flow.offsetOf(id));
	const move = $derived<FlowPoint>({
		x: (placed ? (x ?? 0) : 0) + offset.x,
		y: (placed ? (y ?? 0) : 0) + offset.y
	});
	const state = $derived<FlowNodeState>({
		selected: picked,
		focused,
		dragging: false,
		placed
	});

	let downX = 0;
	let downY = 0;

	$effect(() => {
		return flow.registerNode({
			id,
			label: () => text,
			node: () => ref,
			origin: () => (placed ? { x: x ?? 0, y: y ?? 0 } : { x: 0, y: 0 }),
			draggable: () => canDrag,
			disabled: () => disabled
		});
	});

	$effect(() => {
		setFlowNodeContext({ nodeId: () => id, enabled: () => !disabled });
	});

	$effect(() => {
		const node = ref;
		if (!node) return;
		untrack(() => flow.invalidate());
		const observer = new ResizeObserver(() => flow.invalidate());
		observer.observe(node);
		return () => observer.disconnect();
	});

	function onActivated(event: MouseEvent & { currentTarget: HTMLDivElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		if (Math.hypot(event.clientX - downX, event.clientY - downY) > 3) return;
		flow.select(id, event.metaKey || event.ctrlKey || event.shiftKey);
	}

	function onOwnKey(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
			event.preventDefault();
			event.stopPropagation();
			flow.select(id, event.metaKey || event.ctrlKey || event.shiftKey);
		}
	}
</script>

<div
	bind:this={ref}
	role="option"
	aria-roledescription="flow node"
	aria-selected={picked}
	aria-disabled={disabled || undefined}
	data-slot="flow-node"
	data-node={id}
	data-selected={picked || undefined}
	data-focused={focused || undefined}
	data-placed={placed || undefined}
	tabindex={disabled ? -1 : focused ? 0 : -1}
	class={[
		'box',
		'gap-xs',
		'motion',
		'modern',
		'border',
		'bg-surface',
		'shad-sm',
		'pad-sm',
		'focus-ring',
		placed ? 'absolute' : 'relative',
		canDrag ? 'cursor-grab' : undefined,
		picked && 'border-strong z-raised',
		disabled && 'dim pointer-none',
		className
	]}
	{@attach cssVars(() => ({ '--mx': move.x, '--my': move.y }))}
	onpointerdown={(event) => {
		downX = event.clientX;
		downY = event.clientY;
		flow.beginNodeDrag(id, event);
	}}
	onfocus={() => flow.setFocused(id)}
	onclick={onActivated}
	onkeydown={onOwnKey}
	{...restProps}
>
	<div class="row ycenter gap-sm wfull min0">
		{#if leading}
			{@render leading(state)}
		{:else if status}
			<span class={['dot', TONE_TEXT_CLASS[status]]} aria-hidden="true"></span>
		{/if}
		<span class="weight-500 truncate grow min0">{text}</span>
		{#if trailing}
			{@render trailing(state)}
		{/if}
	</div>

	{#if description}
		<span class="text-xs text-secondary min0">{description}</span>
	{/if}

	{@render children?.()}
</div>
