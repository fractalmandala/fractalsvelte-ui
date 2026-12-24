<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import { cssRect } from './cropper-box.js';
	import { useImageCropperContext } from './context.js';
	import { ROT_CLASSES } from './image-cropper-tokens.js';

	export interface ImageCropperImageProps {
		src?: string;
		alt?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		src,
		alt = '',
		ref = $bindable(null),
		class: className
	}: ImageCropperImageProps = $props();

	const cropper = useImageCropperContext();
</script>

<div
	bind:this={ref}
	data-slot="image-cropper-image"
	class={['indicator', className]}
	{@attach cssRect(cropper.imageBox())}
>
	{#if src}
		<img
			{src}
			{alt}
			draggable="false"
			class={[
				'indicator',
				'block',
				'select-none',
				ROT_CLASSES[cropper.rotate()]
			]}
			{@attach cssRect(cropper.imgBox())}
			onload={(event) => {
				const img = event.currentTarget as HTMLImageElement;
				if (img.naturalWidth > 0) cropper.setImageRatio(img.naturalWidth / img.naturalHeight);
			}}
		/>
	{/if}
</div>
