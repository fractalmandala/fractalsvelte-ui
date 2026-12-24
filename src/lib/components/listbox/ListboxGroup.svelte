<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setListboxGroupContext } from './context.js';

	export interface ListboxGroupProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		label?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxGroupProps = $props();

	const fallbackId = $props.id();
	const ownHeadingId = $derived(`${fallbackId}-heading`);

	let headingId = $state<string | null>(null);

	setListboxGroupContext({
		headingId: () => headingId,
		claim: (id) => {
			headingId = id;
		},
		release: (id) => {
			if (headingId === id) headingId = null;
		}
	});
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={headingId || children ? (label ?? undefined) : undefined}
	aria-labelledby={headingId ?? (label && !children ? ownHeadingId : undefined)}
	data-slot="listbox-group"
	data-heading={headingId ? 'yes' : undefined}
	class={['box wfull min0', className]}
	{...restProps}
>
	{#if !children && label}
		<p id={ownHeadingId} class="px-sm pt-xs pb-xs text-xs weight-600 text-muted select-none truncate">
			{label}
		</p>
	{/if}
	{@render children?.()}
</div>
