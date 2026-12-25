<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck } from '@fractaldesign/icons/lucide';
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useListboxContext, type ListboxItemEntry } from './context.js';

	export interface ListboxItemState {
		selected: boolean;
		highlighted: boolean;
	}

	export interface ListboxItemProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'value' | 'onblur'> {
		value: string;
		label?: string;
		disabled?: boolean;
		indicator?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		leading?: Snippet<[ListboxItemState]>;
		trailing?: Snippet<[ListboxItemState]>;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[ListboxItemState]>;
	}

	let {
		value,
		label,
		disabled = false,
		indicator = true,
		textSize = 'text-sm',
		textColor = 'text-primary',
		leading,
		trailing,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxItemProps = $props();

	const listbox = useListboxContext();
	const entryId = $derived(listbox.uid(value));

	const entry = $derived<ListboxItemEntry>({
		id: entryId,
		value,
		label: () => label ?? value,
		disabled: () => disabled,
		node: () => ref
	});

	$effect(() => {
		const unregister = untrack(() => listbox.register(entry));
		return () => untrack(unregister);
	});

	const selected = $derived(listbox.isSelected(value));
	const highlighted = $derived(listbox.isHighlighted(entryId));
	const state = $derived<ListboxItemState>({ selected, highlighted });
</script>

<div
	bind:this={ref}
	id={entryId}
	role="option"
	tabindex={-1}
	aria-selected={selected}
	aria-disabled={disabled || undefined}
	data-slot="listbox-item"
	data-highlighted={highlighted || undefined}
	data-selected={selected || undefined}
	class={[
		'row ycenter xbetween gap-sm wfull px-sm py-xs mincurved select-none pointer focus-none',
		textSize,
		disabled ? 'text-muted' : selected ? 'text-theme weight-500' : textColor,
		highlighted ? 'bg-panel' : '',
		className
	]}
	onpointermove={(event: PointerEvent & { currentTarget: HTMLDivElement }) => {
		if (event.pointerType === 'mouse' && !disabled) listbox.hover(entryId);
	}}
	onpointerdown={(event: PointerEvent) => event.preventDefault()}
	onclick={(event: MouseEvent & { currentTarget: HTMLDivElement }) => {
		if (disabled) return;
		listbox.activate(entryId, event.ctrlKey || event.metaKey);
	}}
	{...restProps}
>
	{#if leading}
		<span class="row ycenter xcenter shrink-0" aria-hidden="true">{@render leading(state)}</span>
	{/if}
	<span class="grow min0 truncate">
		{#if children}
			{@render children(state)}
		{:else}
			{label ?? value}
		{/if}
	</span>
	{#if trailing}
		<span class="row ycenter gap-xs shrink-0 text-xs text-muted">{@render trailing(state)}</span>
	{/if}
	{#if indicator}
		<span class="row xcenter ycenter shrink-0 square h-sm text-theme" aria-hidden="true">
			{#if selected}
				<Icon icon={luCheck} size={14} />
			{/if}
		</span>
	{/if}
</div>
