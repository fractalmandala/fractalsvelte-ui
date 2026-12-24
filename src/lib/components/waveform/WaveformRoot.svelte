<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import { type ControlShape, type Gap, type Size, type Tone } from '../../tokens.js';
	import { setWaveformContext } from './context.js';
	import {
		ANIM_CLASS,
		DEFAULT_PEAKS,
		peakToRung,
		type BarRung,
		type WaveformAnim,
		type WaveformMode
	} from './waveform-tokens.js';
	import WaveformBars from './WaveformBars.svelte';

	export interface WaveformRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'value' | 'size' | 'role' | 'tabindex' | 'gap'
		> {
		peaks?: number[];
		progress?: number;
		duration?: number;
		mode?: WaveformMode;
		bars?: number;
		anim?: WaveformAnim;
		barWidth?: number;
		gap?: Gap;
		tone?: Tone;
		shape?: ControlShape;
		size?: Size;
		interactive?: boolean;
		onSeek?: (progress: number) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		peaks = [...DEFAULT_PEAKS],
		progress = $bindable(0),
		duration,
		mode = 'static',
		bars = 32,
		anim = 'stretch',
		barWidth = 4,
		gap = 'gap-xs',
		tone,
		shape = 'round',
		size = 'h-lg',
		interactive = true,
		onSeek,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WaveformRootProps = $props();

	const clampedProgress = $derived(Math.max(0, Math.min(100, progress || 0)));
	const barCount = $derived(mode === 'live' ? Math.max(1, Math.round(bars)) : peaks.length);
	const barRungs = $derived<BarRung[]>(
		mode === 'live' ? Array.from({ length: barCount }, () => 'h-3xl') : peaks.map(peakToRung)
	);
	const playedCount = $derived(Math.round((clampedProgress / 100) * barCount));
	const toneClass = $derived(tone ? TONE_BG_CLASS[tone] : 'bg-theme');
	const animClass = $derived(mode === 'live' ? ANIM_CLASS[anim] : undefined);
	const currentTime = $derived((clampedProgress / 100) * (duration ?? 0));

	setWaveformContext({
		mode: () => mode,
		barRungs: () => barRungs,
		barCount: () => barCount,
		playedCount: () => playedCount,
		animClass: () => animClass,
		toneClass: () => toneClass,
		trackClass: () => 'state-hover',
		shape: () => shape,
		barWidth: () => `${barWidth}px`,
		gapClass: () => gap,
		interactive: () => interactive,
		currentTime: () => currentTime,
		duration: () => duration ?? 0,
		seek: (fraction: number) => {
			if (!interactive) return;
			progress = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
			onSeek?.(progress);
		}
	});
</script>

<div
	bind:this={ref}
	data-slot="waveform"
	data-mode={mode}
	data-shape={shape}
	class={['box gap-xs wfull min0', className]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<WaveformBars {size} />
	{/if}
</div>
