<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luLoaderCircle } from '@fractaldesign/icons/lucide';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Size, TextColor } from '../../tokens.js';

	export interface SpinnerRootProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		label?: string;
		size?: Size;
		textColor?: TextColor;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		label = 'Loading',
		size = 'h-md',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		...restProps
	}: SpinnerRootProps = $props();
</script>

<span
	bind:this={ref}
	role="status"
	aria-label={label}
	data-slot="spinner"
	data-size={size}
	class={['inline-flex square anim-spin', textColor, className]}
	{...restProps}
>
	<Icon icon={luLoaderCircle} class="full" />
</span>
