<script lang="ts">
	import {
		Accordion as BitsAccordion,
		type AccordionContentProps as BitsAccordionContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Pad } from '../../tokens.js';

	export interface AccordionContentProps extends Omit<BitsAccordionContentProps, 'class'> {
		pad?: Pad;
		class?: ClassValue;
	}

	let {
		forceMount = true,
		hiddenUntilFound = false,
		pad,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AccordionContentProps = $props();
</script>

{#if child || hiddenUntilFound}
	<BitsAccordion.Content
		bind:ref
		{forceMount}
		{hiddenUntilFound}
		data-slot="accordion-content"
		class={['box gap-sm text-body-sm text-secondary', pad ?? 'px-md pb-md', className]}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsAccordion.Content>
{:else}
	<BitsAccordion.Content bind:ref {forceMount} {...restProps}>
		{#snippet child({ props, open })}
			{@const { 'data-starting-style': _start, 'data-ending-style': _end, ...collapseProps } = props}
			<div {...collapseProps} data-slot="accordion-content" class={['collapse', className]}>
				<div class="min0" inert={!open}>
					<div class={['box gap-sm text-body-sm text-secondary', pad ?? 'px-md pb-md']}>
						{@render children?.()}
					</div>
				</div>
			</div>
		{/snippet}
	</BitsAccordion.Content>
{/if}
