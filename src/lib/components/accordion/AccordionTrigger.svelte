<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import {
		Accordion as BitsAccordion,
		type AccordionTriggerProps as BitsAccordionTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface AccordionTriggerProps extends Omit<BitsAccordionTriggerProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AccordionTriggerProps = $props();
</script>

{#if child}
	<BitsAccordion.Trigger
		bind:ref
		data-slot="accordion-trigger"
		data-variant="ghost"
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsAccordion.Trigger>
{:else}
	<BitsAccordion.Trigger bind:ref {...restProps}>
		{#snippet child({ props })}
			{@const isOpen = props['data-state'] === 'open'}
			<button
				type="button"
				{...props}
				data-slot="accordion-trigger"
				data-variant="ghost"
				class={[
					'bare row xbetween ycenter gap-md wfull pad-md border-none weight-500 text-md text-primary ta-l pointer focus-ring select-none',
					className
				]}
			>
				<span class="min0">{@render children?.()}</span>
				<span
					class={['caret row xcenter ycenter text-muted shrink-0', isOpen && 'open']}
					aria-hidden="true"
				>
					<Icon icon={luChevronDown} size={16} />
				</span>
			</button>
		{/snippet}
	</BitsAccordion.Trigger>
{/if}
