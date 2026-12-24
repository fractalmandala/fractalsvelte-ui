<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssRect } from './cropper-box.js';
	import { useImageCropperContext } from './context.js';

	export interface ImageCropperSelectionProps {
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		children,
		class: className
	}: ImageCropperSelectionProps = $props();

	const cropper = useImageCropperContext();
</script>

<div
	bind:this={ref}
	role="presentation"
	data-slot="image-cropper-selection"
	class={[
		'indicator',
		'pointer-auto',
		'cursor-move',
		'border-strong',
		className
	]}
	{@attach cssRect(cropper.selectionBox())}
	onpointerdown={(event) => cropper.beginDrag('move', null, event)}
>
	{#if cropper.scrim()}
		{#each cropper.bands() as band, index (index)}
			<div
				aria-hidden="true"
				class={['indicator', 'bg-scrim']}
				{@attach cssRect(band)}
			></div>
		{/each}
	{/if}
	{#if cropper.grid()}
		{#each cropper.lines() as line, index (index)}
			<div
				aria-hidden="true"
				class={['indicator', 'bg-white']}
				{@attach cssRect(line)}
			></div>
		{/each}
	{/if}
	{@render children?.()}
</div>
