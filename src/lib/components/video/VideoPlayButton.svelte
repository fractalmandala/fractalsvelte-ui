<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luPause, luPlay } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import { buildButtonAttrs, buildButtonClasses } from '../../internal/button-props.js';
	import {
		defaultSize,
		type ControlShape,
		type Size,
		type TextColor,
		type TextSize
	} from '../../tokens.js';
	import { useVideoContext } from './context.js';
	import { ICON_SIZES } from './video-tokens.js';

	export interface VideoPlayButtonProps
		extends Omit<
			HTMLButtonAttributes,
			'class' | 'children' | 'type' | 'onclick' | 'size' | 'value' | 'slot'
		> {
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet<[{ playing: boolean }]>;
	}

	let {
		size = 'h-sm',
		shape = 'round',
		textSize = 'text-md',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: VideoPlayButtonProps = $props();

	const ctx = useVideoContext();
	const playing = $derived(ctx.playing());

	const classes = $derived(
		buildButtonClasses({ iconOnly: true, textColor: textColor ?? 'text-white', class: className })
	);
</script>

<button
	type="button"
	bind:this={ref}
	data-slot="video-play"
	aria-label={playing ? 'Pause' : 'Play'}
	class={classes}
	{...buildButtonAttrs({ variant: 'neutral', size, shape, textSize })}
	onclick={() => ctx.toggle()}
	{...restProps}
>
	{#if children}
		{@render children({ playing })}
	{:else}
		<Icon icon={playing ? luPause : luPlay} size={ICON_SIZES[size] ?? 16} />
	{/if}
</button>
