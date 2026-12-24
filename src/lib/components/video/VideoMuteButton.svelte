<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luVolume2, luVolumeX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import { buildButtonAttrs, buildButtonClasses } from '../../internal/button-props.js';
	import {
		type ControlShape,
		type Size,
		type TextColor,
		type TextSize
	} from '../../tokens.js';
	import { useVideoContext } from './context.js';
	import { ICON_SIZES } from './video-tokens.js';

	export interface VideoMuteButtonProps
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
		children?: Snippet<[{ muted: boolean }]>;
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
	}: VideoMuteButtonProps = $props();

	const ctx = useVideoContext();
	const muted = $derived(ctx.muted());

	const classes = $derived(
		buildButtonClasses({ iconOnly: true, textColor: textColor ?? 'text-white', class: className })
	);
</script>

<button
	type="button"
	bind:this={ref}
	data-slot="video-mute"
	aria-pressed={muted}
	aria-label={muted ? 'Unmute' : 'Mute'}
	class={classes}
	{...buildButtonAttrs({ variant: 'neutral', size, shape, textSize })}
	onclick={() => ctx.toggleMute()}
	{...restProps}
>
	{#if children}
		{@render children({ muted })}
	{:else}
		<Icon icon={muted ? luVolumeX : luVolume2} size={ICON_SIZES[size] ?? 16} />
	{/if}
</button>
