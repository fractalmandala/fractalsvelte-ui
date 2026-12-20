<script lang="ts">
	import {
		Collapsible as BitsCollapsible,
		type CollapsibleContentProps as BitsCollapsibleContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Pad } from '../../tokens.js';

	export interface CollapsibleContentProps extends Omit<BitsCollapsibleContentProps, 'class'> {
		pad?: Pad;
		class?: ClassValue;
	}

	let {
		forceMount = true,
		hiddenUntilFound = false,
		pad = 'pad-md',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CollapsibleContentProps = $props();
</script>

{#if child || hiddenUntilFound}
	<BitsCollapsible.Content
		bind:ref
		{forceMount}
		{hiddenUntilFound}
		data-slot="collapsible-content"
		class={['box gap-sm mt-sm mincurved border bg-panel text-body-sm text-secondary', pad, className]}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsCollapsible.Content>
{:else}
	<BitsCollapsible.Content bind:ref {forceMount} {...restProps}>
		{#snippet child({ props, open })}
			{@const { 'data-starting-style': _start, 'data-ending-style': _end, ...collapseProps } = props}
			<div {...collapseProps} data-slot="collapsible-content" class="collapse">
				<div class="min0" inert={!open}>
					<div
						class={[
							'box gap-sm mt-sm mincurved border bg-panel text-body-sm text-secondary',
							pad,
							className
						]}
					>
						{@render children?.()}
					</div>
				</div>
			</div>
		{/snippet}
	</BitsCollapsible.Content>
{/if}
