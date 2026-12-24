<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import VideoMuteButton from './VideoMuteButton.svelte';
	import VideoPlayButton from './VideoPlayButton.svelte';
	import VideoSeekBar from './VideoSeekBar.svelte';
	import VideoTime from './VideoTime.svelte';

	export interface VideoControlsProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'slot'> {
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: VideoControlsProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="video-controls"
	class={['cover column ybot pad-sm pointer-none', className]}
	{...restProps}
>
	<div
		class={[
			'row xcenter wfull pointer-auto rim round pad-xs bg-scrim backdrop-blur',
			gap
		]}
	>
		{#if children}
			{@render children()}
		{:else}
			<VideoPlayButton />
			<VideoTime />
			<VideoSeekBar class="grow" />
			<VideoMuteButton />
		{/if}
	</div>
</div>
