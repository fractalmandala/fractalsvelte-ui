<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Measure, Pad } from '../../tokens.js';

	export interface ContainerRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		size?: Measure;
		gap?: Gap;
		pad?: Pad;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		size = 'measure-xl',
		gap = 'gap-bs',
		pad,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ContainerRootProps = $props();

	const CLAMPS: Record<Measure, string> = {
		'measure-xs': 'clamp-xs',
		'measure-sm': 'clamp-sm',
		'measure-md': 'clamp-md',
		'measure-bs': 'clamp-bs',
		'measure-lg': 'clamp-lg',
		'measure-xl': 'clamp-xl',
		'measure-2xl': 'clamp-2xl',
		'measure-3xl': 'clamp-3xl',
		'measure-4xl': 'clamp-4xl',
		'measure-full': 'wfull'
	};

	const sizeClass = $derived(CLAMPS[size]);
</script>

<div
	bind:this={ref}
	data-slot="container"
	data-size={size}
	class={['box', 'wfull', 'min0', sizeClass, gap, pad, className]}
	{...restProps}
>
	{@render children?.()}
</div>
