<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize, Variant } from '../../tokens.js';

	export interface StatusDotProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		variant?: Variant;
		label?: string;
		animated?: boolean;
		textSize?: TextSize;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	const INK: Record<Variant, string> = {
		primary: 'text-primary',
		secondary: 'text-secondary',
		themed: 'text-theme',
		outline: 'text-primary',
		ghost: 'text-muted',
		link: 'text-info',
		info: 'text-info',
		success: 'text-success',
		warning: 'text-warning',
		danger: 'text-danger',
		neutral: 'text-neutral'
	};

	let {
		variant,
		label,
		animated = false,
		textSize = 'text-lg',
		ref = $bindable(null),
		class: className,
		...restProps
	}: StatusDotProps = $props();
</script>

<span
	bind:this={ref}
	data-slot="status-dot"
	data-text-size={textSize}
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	class={['dot', 'shrink-0', animated && 'anim-pulse', variant ? INK[variant] : undefined, className]}
	{...restProps}
></span>
