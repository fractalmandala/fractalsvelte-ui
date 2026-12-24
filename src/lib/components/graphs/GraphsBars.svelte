<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { Gap, Tone } from '../../tokens.js';
	import { useGraphsContext } from './context.js';
	import {
		GRAPHS_TONE_CLASS,
		defaultGraphsBarHeight,
		nextGraphsId,
		seriesHigh,
		type GraphsBarHeight,
		type GraphsDatum
	} from './graphs-tokens.js';

	export interface GraphsBarsProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'height'> {
		data?: GraphsDatum[];
		tone?: Tone;
		selectable?: boolean;
		showValues?: boolean;
		showLabels?: boolean;
		barHeight?: GraphsBarHeight;
		gap?: Gap;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		data = [],
		tone,
		selectable = false,
		showValues = false,
		showLabels = true,
		barHeight = defaultGraphsBarHeight,
		gap = 'gap-xs',
		label = 'Bar series',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsBarsProps = $props();

	const ctx = useGraphsContext();
	const seriesId = nextGraphsId('graphs-bars');
	const vertical = $derived(ctx.orientation() === 'vertical');
	const enabled = $derived(ctx.enabled());
	const highlight = $derived(ctx.highlight());

	const top = $derived(seriesHigh(data.map((datum) => datum.value)));

	$effect(() => {
		return ctx.registerScale({ id: seriesId, high: () => top });
	});

	function barTone(datum: GraphsDatum): string {
		const picked = datum.tone ?? tone;
		return picked ? GRAPHS_TONE_CLASS[picked] : '';
	}

	function isDimmed(index: number): boolean {
		return highlight >= 0 && highlight !== index;
	}
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={label}
	data-slot="graphs-bars"
	data-orientation={vertical ? 'vertical' : 'horizontal'}
	class={[vertical ? 'row' : 'box', 'grow', 'min0', 'wfull', gap, className]}
	{...restProps}
>
	{#each data as datum, index (`${datum.label}:${index}`)}
		<button
			type="button"
			class={[
				'bare',
				vertical ? 'box' : 'row',
				vertical ? 'grow' : 'wfull',
				'min0',
				vertical ? 'xcenter' : 'ycenter',
				gap,
				vertical ? 'hfull' : '',
				selectable && enabled ? 'pointer' : 'cursor-default',
				isDimmed(index) && 'dim',
				!enabled && 'dim'
			]}
			aria-label="{datum.label}: {ctx.format(datum.value)}"
			aria-pressed={selectable ? highlight === index : undefined}
			disabled={!enabled || !selectable}
			onclick={() => ctx.setHighlight(index)}
		>
			{#if showLabels && !vertical}
				<span class="text-xs text-muted shrink-0">{datum.label}</span>
			{/if}
			{#if showValues && vertical}
				<span class="text-xs tabular-nums text-secondary shrink-0">{ctx.format(datum.value)}</span>
			{/if}
			<span
				class={[
					'track',
					vertical ? 'vertical' : '',
					vertical ? 'grow wfull' : 'grow min0',
					vertical ? '' : barHeight,
					barTone(datum)
				]}
				{@attach cssVars(() => ({ '--value': ctx.fraction(datum.value) }))}
			>
				<span class="fill"></span>
			</span>
			{#if showLabels && vertical}
				<span class="text-xs text-muted truncate wfull xcenter">{datum.label}</span>
			{/if}
			{#if showValues && !vertical}
				<span class="text-xs tabular-nums text-secondary shrink-0">{ctx.format(datum.value)}</span>
			{/if}
		</button>
	{/each}
</div>
