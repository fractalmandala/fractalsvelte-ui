<script lang="ts">
	import { Icon, type IconData } from '@fractaldesign/icons';
	import { luCircleCheck, luInfo, luOctagonAlert, luTriangleAlert } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { BannerTone } from './banner-tokens.js';
	import { useBannerContext } from './context.js';

	export interface BannerMediaProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		icon?: IconData;
		tone?: BannerTone;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		icon,
		tone,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BannerMediaProps = $props();

	const context = useBannerContext();

	const toneGlyphs: Record<BannerTone, IconData> = {
		neutral: luInfo,
		info: luInfo,
		success: luCircleCheck,
		warning: luTriangleAlert,
		danger: luOctagonAlert
	};

	const effectiveTone = $derived(tone ?? context.tone());
	const glyph = $derived(icon ?? toneGlyphs[effectiveTone]);
</script>

<div
	bind:this={ref}
	data-slot="banner-media"
	data-tone={effectiveTone}
	class={['row ycenter shrink-0', className]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={glyph} size={context.iconSize()} />
	{/if}
</div>
