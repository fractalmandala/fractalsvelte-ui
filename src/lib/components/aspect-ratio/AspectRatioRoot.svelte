<script lang="ts">
	import {
		AspectRatio as BitsAspectRatio,
		type AspectRatioRootProps as BitsAspectRatioRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape } from '../../tokens.js';

	export interface AspectRatioRootProps extends Omit<BitsAspectRatioRootProps, 'class'> {
		shape?: ContainerShape;
		class?: ClassValue;
	}

	let {
		ratio = 1,
		shape = 'modern',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AspectRatioRootProps = $props();
</script>

<BitsAspectRatio.Root
	{ratio}
	bind:ref
	data-slot="aspect-ratio"
	data-shape={shape}
	class={['overflow-hidden bg-panel border-subtle', shape, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAspectRatio.Root>
