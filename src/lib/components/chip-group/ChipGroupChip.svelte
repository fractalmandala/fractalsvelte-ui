<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import { useChipGroupContext } from './context.js';

	export interface ChipGroupChipProps
		extends Omit<
			HTMLButtonAttributes,
			'class' | 'children' | 'value' | 'label' | 'disabled' | 'type' | 'onclick'
		> {
		value: string;
		label?: string;
		disabled?: boolean;
		onclick?: HTMLButtonAttributes['onclick'];
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value,
		label,
		disabled = false,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChipGroupChipProps = $props();

	const group = useChipGroupContext();
	const selected = $derived(group.selected(value));
	const isDisabled = $derived(disabled || group.disabled());
	const collapsed = $derived(group.collapsed(value));

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented || isDisabled) return;
		group.toggle(value);
	}

	function registerChip(node: HTMLElement) {
		return group.registerChip(value, node);
	}
</script>

<button
	bind:this={ref}
	type="button"
	data-chip={value}
	data-slot="chip-group-chip"
	data-variant={group.variant()}
	data-size={group.size()}
	data-shape={group.shape()}
	data-text-size={group.textSize()}
	data-selected={selected ? '' : undefined}
	aria-pressed={selected}
	aria-disabled={isDisabled ? 'true' : undefined}
	tabindex={group.tabStop() === value ? 0 : -1}
	hidden={collapsed}
	class={[
		'tag',
		'row',
		'ycenter',
		'gap-xs',
		'pointer',
		'focus-ring',
		'press',
		'weight-500',
		'select-none',
		'shrink-0',
		isDisabled ? 'disabled' : '',
		className
	]}
	{...restProps}
	onclick={handleClick}
	onfocus={() => group.setFocused(value)}
	{@attach registerChip}
>
	{#if selected}
		<Icon icon={luCheck} size={12} />
	{/if}
	{#if children}
		{@render children()}
	{:else}
		{label ?? value}
	{/if}
</button>
