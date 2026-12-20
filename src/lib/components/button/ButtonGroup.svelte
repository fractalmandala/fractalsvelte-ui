<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Orientation } from '../../tokens.js';

	export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		orientation?: Orientation;
		gap?: Gap;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = 'horizontal',
		gap = 'gap-sm',
		class: className,
		children,
		...restProps
	}: ButtonGroupProps = $props();
</script>

<div
	role="group"
	data-slot="button-group"
	data-orientation={orientation}
	class={[orientation === 'vertical' ? 'box xleft wmax' : 'row ycenter wmax', gap, className]}
	{...restProps}
>
	{@render children?.()}
</div>
