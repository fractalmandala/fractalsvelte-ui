<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import { type Size, type Tone } from '../../tokens.js';
	import { useVideoContext } from './context.js';

	export interface VideoSeekBarProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'role' | 'size' | 'tabindex' | 'ondurationchange'
		> {
		size?: Size;
		tone?: Tone;
		step?: number;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-xs',
		tone,
		step = 0.02,
		ref = $bindable(null),
		class: className,
		...restProps
	}: VideoSeekBarProps = $props();

	const ctx = useVideoContext();
	const fraction = $derived(ctx.fraction());
	const pct = $derived(Math.round(fraction * 100));
	const fillBg = $derived(tone ? TONE_BG_CLASS[tone] : 'bg-theme');
	let trackEl = $state<HTMLDivElement | null>(null);
	let dragging = $state(false);

	function fractionFromX(clientX: number): number {
		if (!trackEl) return 0;
		const rect = trackEl.getBoundingClientRect();
		if (rect.width <= 0) return 0;
		return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
	}
</script>

<div
	bind:this={ref}
	data-slot="video-seek"
	role="slider"
	tabindex="0"
	aria-label="Seek"
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={pct}
	class={[
		'relative overflow-hidden round bg-scrim pointer grow wmin-bs',
		size,
		className
	]}
	onpointerdown={(event) => {
		dragging = true;
		trackEl = event.currentTarget;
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
		if (event.key === 'ArrowRight') {
			ctx.seek(fraction + step);
			event.preventDefault();
		} else if (event.key === 'ArrowLeft') {
			ctx.seek(fraction - step);
			event.preventDefault();
		} else if (event.key === 'Home') {
			ctx.seek(0);
			event.preventDefault();
		} else if (event.key === 'End') {
			ctx.seek(1);
			event.preventDefault();
		}
	}}
	{...restProps}
>
	<div
		bind:this={trackEl}
		data-slot="video-seek-track"
		class={['hfull sized round spring', fillBg]}
		{@attach cssSize(`${pct}%`)}
	></div>
</div>
