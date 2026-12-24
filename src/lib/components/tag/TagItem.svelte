<script lang="ts">
	import { Icon, type IconData } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { hasTagContext, useTagContext } from './context.js';
	import type { TagShape, TagSize, TagTextSize, TagTone, TagVariant } from './tag-tokens.js';

	export interface TagItemProps
		extends Omit<
			HTMLAttributes<HTMLSpanElement>,
			'class' | 'children' | 'role' | 'value' | 'onclick' | 'disabled'
		> {
		value?: string;
		label?: string;
		icon?: IconData;
		leading?: Snippet;
		trailing?: Snippet;
		variant?: TagVariant;
		tone?: TagTone;
		size?: TagSize;
		shape?: TagShape;
		textSize?: TagTextSize;
		selectable?: boolean;
		selected?: boolean;
		removable?: boolean;
		removeLabel?: string;
		disabled?: boolean;
		onSelectedChange?: (selected: boolean) => void;
		onRemove?: (value: string) => void;
		onclick?: (event: MouseEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = '',
		label,
		icon,
		leading,
		trailing,
		variant,
		tone,
		size,
		shape,
		textSize,
		selectable = false,
		selected = $bindable(false),
		removable = false,
		removeLabel,
		disabled = false,
		onSelectedChange,
		onRemove,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TagItemProps = $props();

	const group = useTagContext();
	const inList = hasTagContext();

	const text = $derived(label ?? value);
	const resolvedVariant = $derived(variant ?? group.variant());
	const resolvedTone = $derived(tone ?? group.tone());
	const resolvedSize = $derived(size ?? group.size());
	const resolvedShape = $derived(shape ?? group.shape());
	const resolvedTextSize = $derived(textSize ?? group.textSize());
	const isDisabled = $derived(disabled || group.disabled());

	function handleSelect(event: MouseEvent) {
		onclick?.(event);
		if (event.defaultPrevented || isDisabled) return;
		selected = !selected;
		onSelectedChange?.(selected);
	}

	function handleRemove(event: MouseEvent) {
		event.stopPropagation();
		if (isDisabled) return;
		onRemove?.(value || text);
	}
</script>

<span
	bind:this={ref}
	data-slot="tag-item"
	role={inList ? 'listitem' : undefined}
	data-variant={resolvedTone ? undefined : resolvedVariant}
	data-tone={resolvedTone}
	data-size={resolvedSize}
	data-shape={resolvedShape}
	data-text-size={resolvedTextSize}
	data-selected={selected ? '' : undefined}
	data-disabled={isDisabled ? '' : undefined}
	class={[
		'tag',
		'row',
		'ycenter',
		'gap-xs',
		'shrink-0',
		'min0',
		isDisabled ? 'dim' : '',
		className
	]}
	{...restProps}
>
	{#if leading || icon}
		<span class="row ycenter xcenter shrink-0" aria-hidden="true">
			{#if leading}
				{@render leading()}
			{:else if icon}
				<Icon {icon} size={13} />
			{/if}
		</span>
	{/if}

	{#if selectable}
		<button
			type="button"
			disabled={isDisabled}
			aria-pressed={selected}
			class={['bare', 'row', 'ycenter', 'min0', 'mincurved', 'focus-ring', 'press', 'pointer']}
			onclick={handleSelect}
		>
			{#if children}
				{@render children()}
			{:else}
				<span class="min0 truncate">{text}</span>
			{/if}
		</button>
	{:else}
		<span class="min0 truncate">
			{#if children}
				{@render children()}
			{:else}
				{text}
			{/if}
		</span>
	{/if}

	{#if trailing}
		<span class="row ycenter shrink-0 text-muted" aria-hidden="true">{@render trailing()}</span>
	{/if}

	{#if removable}
		<button
			type="button"
			disabled={isDisabled}
			aria-label={removeLabel ?? `Remove ${text || 'tag'}`}
			class={['tag-remove', 'bare', 'row', 'xcenter', 'ycenter', 'mincurved', 'focus-ring', 'pointer']}
			onclick={handleRemove}
		>
			<Icon icon={luX} size={11} />
		</button>
	{/if}
</span>
