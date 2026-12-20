<script lang="ts">
	import { Accordion as BitsAccordion, type AccordionRootProps as BitsAccordionRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	type SingleRootProps = Extract<BitsAccordionRootProps, { type: 'single' }>;
	type MultipleRootProps = Extract<BitsAccordionRootProps, { type: 'multiple' }>;

	export type AccordionRootProps = (Omit<SingleRootProps, 'class'> | Omit<MultipleRootProps, 'class'>) & {
		gap?: Gap;
		class?: ClassValue;
	};

	let {
		value = $bindable(),
		orientation = 'vertical',
		gap = '',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AccordionRootProps = $props();
</script>

{#if restProps.type === 'single'}
	<BitsAccordion.Root
		{...(restProps as Omit<SingleRootProps, 'class' | 'value'>)}
		type="single"
		bind:value={
			() => (typeof value === 'string' ? value : ''),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="accordion"
		class={[orientation === 'horizontal' ? 'row' : 'box', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsAccordion.Root>
{:else}
	<BitsAccordion.Root
		{...(restProps as Omit<MultipleRootProps, 'class' | 'value'>)}
		type="multiple"
		bind:value={
			() => (Array.isArray(value) ? value : []),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="accordion"
		class={[orientation === 'horizontal' ? 'row' : 'box', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsAccordion.Root>
{/if}
