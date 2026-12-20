<script lang="ts">
	import {
		Accordion as BitsAccordion,
		type AccordionHeaderProps as BitsAccordionHeaderProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface AccordionHeaderProps extends Omit<BitsAccordionHeaderProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AccordionHeaderProps = $props();
</script>

<BitsAccordion.Header
	bind:ref
	data-slot="accordion-header"
	class={['block wfull', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAccordion.Header>
