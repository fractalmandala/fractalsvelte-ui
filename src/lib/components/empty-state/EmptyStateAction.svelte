<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { type Gap } from '../../tokens.js';
	import { useEmptyStateContext } from './context.js';
	import { EMPTY_STATE_INNER_GAPS } from './empty-state-tokens.js';

	export interface EmptyStateActionProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: EmptyStateActionProps = $props();

	const emptyState = useEmptyStateContext();
	const vertical = $derived(emptyState.orientation() === 'vertical');
</script>

<div
	bind:this={ref}
	role="group"
	aria-label="Suggested actions"
	data-slot="empty-state-action"
	class={[
		'row wrap ycenter shrink-0',
		gap ?? EMPTY_STATE_INNER_GAPS[emptyState.size()],
		vertical ? 'xcenter' : 'push-left',
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
