<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import { useFlowContext } from './context.js';
	import {
		FLOW_EDGE_CLASS,
		anchorOf,
		angleOf,
		autoSide,
		distanceOf,
		midpointOf,
		type FlowEdgeStyle,
		type FlowEdgeTone,
		type FlowPoint,
		type FlowSide
	} from './flow-tokens.js';

	export type FlowMarker = 'none' | 'start' | 'end' | 'both';

	export interface FlowEdgeProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role' | 'style'> {
		source: string;
		target: string;
		sourceSide?: FlowSide;
		targetSide?: FlowSide;
		label?: string;
		stroke?: FlowEdgeStyle;
		tone?: FlowEdgeTone;
		thickness?: number;
		marker?: FlowMarker;
		markerSize?: number;
		pulse?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		source,
		target,
		sourceSide,
		targetSide,
		label,
		stroke = 'solid',
		tone = 'muted',
		thickness = 2,
		marker = 'none',
		markerSize = 7,
		pulse = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FlowEdgeProps = $props();

	const flow = useFlowContext();

	const dash = $derived(stroke === 'dashed');
	const paint = $derived(dash ? 'bt-dash' : FLOW_EDGE_CLASS[tone]);
	const bar = $derived(thickness < 1 ? 1 : Math.min(6, thickness));
	const knob = $derived(markerSize < 3 ? 3 : Math.min(14, markerSize));

	function anchorOfEnd(id: string, side: FlowSide | undefined, towards: FlowPoint | null): FlowPoint | null {
		const handle = flow.pointOf(id);
		if (handle) return handle;
		const box = flow.boxOf(id);
		if (!box) return null;
		const self = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
		const other = towards ?? self;
		return anchorOf(box, side ?? autoSide(self, other));
	}

	const ends = $derived.by(() => {
		const sourceBox = flow.boxOf(source);
		const targetBox = flow.boxOf(target);
		const guessSource = flow.pointOf(source) ?? (sourceBox ? anchorOf(sourceBox, 'right') : null);
		const guessTarget = flow.pointOf(target) ?? (targetBox ? anchorOf(targetBox, 'left') : null);
		if (!guessSource || !guessTarget) return null;
		const from = anchorOfEnd(source, sourceSide, guessTarget);
		const to = anchorOfEnd(target, targetSide, guessSource);
		if (!from || !to) return null;
		return { from, to };
	});

	const line = $derived.by(() => {
		const endsValue = ends;
		if (!endsValue) return null;
		const length = distanceOf(endsValue.from, endsValue.to);
		if (length < 0.5) return null;
		const mid = midpointOf(endsValue.from, endsValue.to);
		return {
			from: endsValue.from,
			to: endsValue.to,
			mid,
			length,
			angle: angleOf(endsValue.from, endsValue.to)
		};
	});

	const barVars = $derived.by(() => {
		const value = line;
		if (!value) return { '--iw': 0, '--ih': 0 };
		return {
			'--ix': value.mid.x - value.length / 2,
			'--iy': value.mid.y - (dash ? 0 : bar / 2),
			'--iw': value.length,
			'--ih': dash ? 0 : bar,
			'--rot': value.angle
		};
	});

	function knobVars(point: FlowPoint): Record<string, number> {
		return { '--ix': point.x - knob / 2, '--iy': point.y - knob / 2, '--iw': knob, '--ih': knob };
	}

	const spoken = $derived(
		`${flow.nodeLabel(source)} to ${flow.nodeLabel(target)}${label ? `, ${label}` : ''}`
	);
</script>

{#if line}
	<div
		bind:this={ref}
		role="img"
		aria-label={spoken}
		data-slot="flow-edge"
		data-stroke={stroke}
		class={[
			'indicator',
			'rot',
			paint,
			pulse && 'anim-pulse',
			stroke === 'solid' ? 'round' : undefined,
			className
		]}
		{@attach cssVars(() => barVars)}
		{...restProps}
	>
		{#if label || children}
			<div class="cover box xcenter ycenter" aria-hidden="true">
				<span
					class="rot wmax hmax px-xs py-xs round text-xs bg-overlay text-secondary"
					{@attach cssVars(() => ({ '--rot': line ? -line.angle : 0 }))}
				>
					{#if children}
						{@render children()}
					{:else}
						{label}
					{/if}
				</span>
			</div>
		{/if}
	</div>

	{#if marker === 'end' || marker === 'both'}
		<div
			role="presentation"
			aria-hidden="true"
			data-slot="flow-edge-marker"
			class={['indicator', 'round', dash ? 'bt-dash' : FLOW_EDGE_CLASS[tone]]}
			{@attach cssVars(() => (line ? knobVars(line.to) : { '--iw': 0, '--ih': 0 }))}
		></div>
	{/if}

	{#if marker === 'start' || marker === 'both'}
		<div
			role="presentation"
			aria-hidden="true"
			data-slot="flow-edge-marker"
			class={['indicator', 'round', dash ? 'bt-dash' : FLOW_EDGE_CLASS[tone]]}
			{@attach cssVars(() => (line ? knobVars(line.from) : { '--iw': 0, '--ih': 0 }))}
		></div>
	{/if}
{/if}
