<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { defaultTagGap, type TagGap, type TagOrientation } from './tag-tokens.js';

	export interface TagGroupProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'> {
		label: string;
		heading?: boolean;
		orientation?: TagOrientation;
		count?: number;
		gap?: TagGap;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		heading = true,
		orientation = 'vertical',
		count,
		gap = defaultTagGap,
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TagGroupProps = $props();

	const fallbackId = $props.id();
	const headingId = $derived(`${fallbackId}-heading`);
</script>

<div
	bind:this={ref}
	data-slot="tag-group"
	role="group"
	aria-label={heading ? undefined : label}
	aria-labelledby={heading ? headingId : undefined}
	class={[
		orientation === 'vertical' ? 'box' : 'row',
		orientation === 'vertical' ? '' : 'ytop',
		gap,
		'min0',
		'ta-l',
		className
	]}
	{...restProps}
>
	{#if heading}
		<span id={headingId} class={['row', 'ycenter', 'gap-xs', 'text-xs', 'weight-500', 'tt-u', textColor]}>
			{label}
			{#if count !== undefined}
				<span class="text-muted tabular-nums">{count}</span>
			{/if}
		</span>
	{/if}
	{@render children?.()}
</div>
