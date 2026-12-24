<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useListboxGroupContext } from './context.js';

	export interface ListboxGroupHeadingProps
		extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-xs',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxGroupHeadingProps = $props();

	const fallbackId = $props.id();
	const ownId = $derived(`${fallbackId}-heading`);
	const group = useListboxGroupContext();

	$effect(() => {
		group.claim(ownId);
		return () => group.release(ownId);
	});
</script>

<p
	bind:this={ref}
	id={ownId}
	data-slot="listbox-group-heading"
	class={['px-sm pt-xs pb-xs weight-600 select-none truncate', textSize, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</p>
