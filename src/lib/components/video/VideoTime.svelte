<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { useVideoContext } from './context.js';

	export interface VideoTimeProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'size'> {
		layout?: 'both' | 'elapsed' | 'remaining' | 'total';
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
	}: VideoTimeProps = $props();

	const ctx = useVideoContext();

	const elapsed = $derived(formatTime(ctx.currentTime()));
	const total = $derived(formatTime(ctx.duration()));
	const remaining = $derived(formatTime(Math.max(0, ctx.duration() - ctx.currentTime())));
	const label = $derived(
		layout === 'elapsed'
			? elapsed
			: layout === 'remaining'
				? `-${remaining}`
				: layout === 'total'
					? total
					: `${elapsed} / ${total}`
	);

	function formatTime(seconds: number): string {
		const clamped = Math.max(0, Math.floor(seconds || 0));
		const mins = Math.floor(clamped / 60);
		const secs = clamped % 60;
		return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
	}
</script>

<div
	bind:this={ref}
	data-slot="video-time"
	data-layout={layout}
	class={['tabular-nums wmax text-white weight-500', textSize, className]}
	{...restProps}
>
	<span>{label}</span>
</div>
