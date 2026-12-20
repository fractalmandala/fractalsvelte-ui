<script lang="ts">
	import {
		Accordion as BitsAccordion,
		type AccordionItemProps as BitsAccordionItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface AccordionItemProps extends Omit<BitsAccordionItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AccordionItemProps = $props();
</script>

<BitsAccordion.Item
	bind:ref
	data-slot="accordion-item"
	class={['box bb-sub', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAccordion.Item>
