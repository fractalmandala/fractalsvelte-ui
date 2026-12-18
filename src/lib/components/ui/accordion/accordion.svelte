<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Accordion as BitsAccordion } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface AccordionEntry {
		value: string;
		title: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>, StylePropsFor<'accordion'> {
		items: AccordionEntry[];
		value?: string | string[];
		multiple?: boolean;
		children?: Snippet<[string]>;
	}

	let {
		items,
		value = $bindable(),
		multiple = false,
		class: className,
		children,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('accordion', rest, {
			surface: 'outlined',
			variant: 'ghost',
			size: 'h-lg',
			shape: 'modern',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

{#snippet entries()}
	{#each items as item (item.value)}
		<BitsAccordion.Item value={item.value} data-accordion-item class="box">
			<BitsAccordion.Header>
				<BitsAccordion.Trigger
					data-variant={s.variant}
					data-size={s.size}
					data-text-size={s.textSize}
					class="row xbetween ycenter wfull px-md weight-600 pointer focus-ring"
				>
					{item.title}
					<span class="caret"><Icon icon={luChevronDown} /></span>
				</BitsAccordion.Trigger>
			</BitsAccordion.Header>
			<BitsAccordion.Content class="collapse">
				<div class={['px-md pb-md', s.textColor]} data-text-size={s.textSize}>
					{@render children?.(item.value)}
				</div>
			</BitsAccordion.Content>
		</BitsAccordion.Item>
	{/each}
{/snippet}

<div {...resolved.attrs} data-shape={s.shape} class={['box', s.surface, s.pad, s.gap, className]}>
	{#if multiple}
		<BitsAccordion.Root type="multiple" bind:value={value as string[]}>{@render entries()}</BitsAccordion.Root>
	{:else}
		<BitsAccordion.Root type="single" bind:value={value as string}>{@render entries()}</BitsAccordion.Root>
	{/if}
</div>
