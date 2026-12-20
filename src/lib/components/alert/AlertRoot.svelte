<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type Gap,
		type InlineSurface,
		type Pad,
		type TextColor,
		type TextSize,
		type Tone
	} from '../../tokens.js';

	export interface AlertRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		tone?: Tone;
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		tone = 'neutral',
		surface = 'outlined',
		shape = defaultContainerShape,
		pad = 'pad-md',
		gap = 'gap-xs',
		textSize = 'text-sm',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AlertRootProps = $props();
</script>

<div
	bind:this={ref}
	role="alert"
	data-slot="alert"
	data-tone={tone}
	data-shape={shape}
	data-text-size={textSize}
	class={['box', surface, pad, gap, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</div>
