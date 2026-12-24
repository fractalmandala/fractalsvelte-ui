<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import type { IconData } from '@fractaldesign/icons';
	import { luMaximize, luMinus, luPlus, luRefreshCcw } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useFlowContext } from './context.js';
	import { FLOW_PLACE_PIN, type FlowPlace } from './flow-tokens.js';

	export interface FlowControlsProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		place?: FlowPlace;
		orientation?: 'row' | 'column';
		zoomIn?: boolean;
		zoomOut?: boolean;
		fit?: boolean;
		reset?: boolean;
		showZoom?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		place = 'bottom-right',
		orientation = 'row',
		zoomIn = true,
		zoomOut = true,
		fit = true,
		reset = true,
		showZoom = true,
		variant = 'secondary',
		size = 'h-sm',
		shape = 'mincurved',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FlowControlsProps = $props();

	const flow = useFlowContext();

	interface FlowAction {
		id: string;
		icon: IconData;
		label: string;
		run: () => void;
	}

	const actions = $derived.by(() => {
		const list: FlowAction[] = [];
		if (zoomOut) list.push({ id: 'zoom-out', icon: luMinus, label: 'Zoom out', run: () => flow.stepZoom(-1) });
		if (zoomIn) list.push({ id: 'zoom-in', icon: luPlus, label: 'Zoom in', run: () => flow.stepZoom(1) });
		if (fit) list.push({ id: 'fit', icon: luMaximize, label: 'Fit diagram', run: () => flow.fitView() });
		if (reset) list.push({ id: 'reset', icon: luRefreshCcw, label: 'Reset view', run: () => flow.resetView() });
		return list;
	});

	const percent = $derived(Math.round(flow.zoom() * 100));
	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor }));
</script>

<div
	bind:this={ref}
	data-slot="flow-controls"
	data-control=""
	data-place={place}
	class={[
		FLOW_PLACE_PIN[place],
		orientation === 'row' ? 'row' : 'box',
		'ycenter',
		'gap-xs',
		'pad-xs',
		'modern',
		'border-subtle',
		'bg-overlay',
		'z-raised',
		className
	]}
	{...restProps}
>
	{#each actions as action (action.id)}
		<button
			type="button"
			aria-label={action.label}
			data-slot="flow-control"
			data-action={action.id}
			class={[classes, 'press', 'focus-ring']}
			{...buildButtonAttrs({ variant, size, shape, tone, textSize })}
			onclick={() => action.run()}
		>
			<Icon icon={action.icon} size={14} />
		</button>
	{/each}

	{#if showZoom}
		<span class="px-xs text-xs text-secondary tabular-nums wmax">{percent}%</span>
	{/if}

	{@render children?.()}
</div>
