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
		type Tone
	} from '../../tokens.js';

	export interface CardRootProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		tone?: Tone;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		surface = 'elevated',
		shape = defaultContainerShape,
		pad = 'pad-lg',
		gap = 'gap-md',
		tone,
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CardRootProps = $props();
</script>

<section
	bind:this={ref}
	data-slot="card"
	data-shape={shape}
	data-tone={tone}
	class={['box', surface, pad, gap, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</section>
