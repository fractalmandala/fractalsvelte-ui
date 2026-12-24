<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { type Size } from '../../tokens.js';
	import { useWaveformContext } from './context.js';
	import { cssIndex } from './index-var.svelte.js';

	export interface WaveformBarsProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'size' | 'role' | 'tabindex'> {
		size?: Size;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		ref = $bindable(null),
		class: className,
		...restProps
	}: WaveformBarsProps = $props();

	const ctx = useWaveformContext();
	const isLive = $derived(ctx.mode() === 'live');
	const align = $derived(isLive ? 'xcenter' : 'xright');
	const pct = $derived(ctx.barCount() > 0 ? Math.round((ctx.playedCount() / ctx.barCount()) * 100) : 0);
	const rungList = $derived(ctx.barRungs());
	const indices = $derived(rungList.map((_, index) => index));
	const baseClass = $derived(['row wfull min0 overflow-hidden', align, size, ctx.gapClass(), className]);

	let trackEl = $state<HTMLDivElement | null>(null);
	let dragging = $state(false);

	function fractionFromX(clientX: number): number {
		if (!trackEl) return 0;
		const rect = trackEl.getBoundingClientRect();
		if (rect.width <= 0) return 0;
		return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
	}
</script>

{#snippet bars()}
	{#each indices as i (i)}
		<div
			data-slot="waveform-bar"
			class={[
				'sized shrink-0',
				isLive ? 'hfull' : rungList[i],
				ctx.shape(),
				i < ctx.playedCount() ? ctx.toneClass() : ctx.trackClass(),
				isLive && ctx.animClass()
			]}
			{@attach cssSize(ctx.barWidth())}
			{@attach cssIndex(String(i))}
		></div>
	{/each}
{/snippet}

{#if ctx.interactive()}
	<div
		bind:this={ref}
		bind:this={trackEl}
		data-slot="waveform-bars"
		role="slider"
		tabindex="0"
		aria-label="Audio waveform"
		aria-valuemin={0}
		aria-valuemax={100}
		aria-valuenow={pct}
		aria-valuetext="{pct}%"
		class={[...baseClass, 'pointer']}
		onpointerdown={(event) => {
			dragging = true;
			event.currentTarget.setPointerCapture(event.pointerId);
			ctx.seek(fractionFromX(event.clientX));
		}}
		onpointermove={(event) => {
			if (dragging) ctx.seek(fractionFromX(event.clientX));
		}}
		onpointerup={() => {
			dragging = false;
		}}
		onpointercancel={() => {
			dragging = false;
		}}
		onkeydown={(event) => {
			const step = 100 / Math.max(1, ctx.barCount());
			if (event.key === 'ArrowRight') {
				ctx.seek((pct + step) / 100);
				event.preventDefault();
			} else if (event.key === 'ArrowLeft') {
				ctx.seek((pct - step) / 100);
				event.preventDefault();
			}
		}}
		{...restProps}
	>
		{@render bars()}
	</div>
{:else}
	<div
		bind:this={ref}
		bind:this={trackEl}
		data-slot="waveform-bars"
		role="img"
		aria-label="Audio waveform"
		class={baseClass}
		{...restProps}
	>
		{@render bars()}
	</div>
{/if}
