<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { useWaveformContext } from './context.js';
	import type { WaveformTimeLayout } from './waveform-tokens.js';

	export interface WaveformTimeProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'size'> {
		layout?: WaveformTimeLayout;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		layout = 'both',
		textSize = 'text-xs',
		ref = $bindable(null),
		class: className,
		...restProps
	}: WaveformTimeProps = $props();

	const ctx = useWaveformContext();
	const current = $derived(ctx.currentTime());
	const total = $derived(ctx.duration());

	function formatTime(seconds: number): string {
		const clamped = Math.max(0, Math.floor(seconds || 0));
		const mins = Math.floor(clamped / 60);
		const secs = clamped % 60;
		return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
	}
	const elapsed = $derived(formatTime(current));
	const totalText = $derived(formatTime(total));
	const remainingText = $derived(formatTime(Math.max(0, total - current)));
	const text = $derived(
		layout === 'elapsed'
			? elapsed
			: layout === 'remaining'
				? `-${remainingText}`
				: layout === 'total'
					? totalText
					: `${elapsed} / ${totalText}`
	);
</script>

<div
	bind:this={ref}
	data-slot="waveform-time"
	data-layout={layout}
	class={['row xbetween wfull tabular-nums text-secondary', textSize, className]}
	{...restProps}
>
	<span>{text}</span>
</div>
