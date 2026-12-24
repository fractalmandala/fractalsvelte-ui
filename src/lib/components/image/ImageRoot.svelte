<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { resolveWidthClass, type Shape, type Size, type TextSize, type Width } from '../../tokens.js';
	import { FITS, FRAMES, type ImageFit, type ImageFrame, type ImageState } from './image-tokens.js';

	export interface ImageRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		src?: string;
		alt?: string;
		fit?: ImageFit;
		frame?: ImageFrame;
		shape?: Shape;
		width?: Width;
		height?: Size;
		lazy?: boolean;
		textSize?: TextSize;
		fallback?: Snippet;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		src,
		alt = '',
		fit = 'cover',
		frame,
		shape = 'modern',
		width = 'width-full',
		height,
		lazy = true,
		textSize = 'text-md',
		fallback,
		ref = $bindable(null),
		class: className,
		...restProps
	}: ImageRootProps = $props();

	let failed = $state(false);
	let loaded = $state(false);

	const showImage = $derived(src !== undefined && src !== '' && !failed);
	const imageState = $derived<ImageState>(
		!showImage ? (failed ? 'error' : 'idle') : loaded ? 'loaded' : 'loading'
	);

	$effect(() => {
		src;
		failed = false;
		loaded = false;
	});
</script>

<div
	bind:this={ref}
	data-slot="image"
	data-state={imageState}
	data-shape={shape}
	class={[
		'box',
		'relative',
		'overflow-hidden',
		'min0',
		resolveWidthClass(width),
		frame ? FRAMES[frame] : undefined,
		height,
		className
	]}
	{...restProps}
>
	{#key src}
		{#if showImage}
			<img
				{src}
				{alt}
				loading={lazy ? 'lazy' : 'eager'}
				decoding="async"
				class={['wfull', (frame !== undefined || height !== undefined) && 'hfull', FITS[fit]]}
				onload={() => (loaded = true)}
				onerror={() => (failed = true)}
			/>
		{:else}
			<div
				class={[
					'cover',
					'box',
					'row',
					'xcenter',
					'ycenter',
					'bg-panel',
					'text-muted',
					'select-none'
				]}
				data-text-size={textSize}
				role="img"
				aria-label={alt || 'no image'}
			>
				{#if fallback}
					{@render fallback()}
				{:else}
					<span>{alt || 'no image'}</span>
				{/if}
			</div>
		{/if}
	{/key}
</div>
