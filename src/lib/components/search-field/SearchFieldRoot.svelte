<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luLoaderCircle, luSearch, luX } from '@fractaldesign/icons/lucide';
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';

	export interface SearchFieldRootProps
		extends Omit<HTMLInputAttributes, 'size' | 'class' | 'value' | 'onsubmit'> {
		value?: string;
		placeholder?: string;
		invalid?: boolean;
		loading?: boolean;
		clearable?: boolean;
		shortcut?: string;
		icon?: boolean;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		disabled?: boolean;
		fieldClass?: ClassValue;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
		onsubmit?: (value: string) => void;
	}

	let {
		value = $bindable(''),
		placeholder = 'Search…',
		invalid = false,
		loading = false,
		clearable = true,
		shortcut,
		icon = true,
		size = 'h-lg',
		shape = 'modern',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		disabled = false,
		fieldClass,
		ref = $bindable(null),
		class: className,
		onsubmit,
		...restProps
	}: SearchFieldRootProps = $props();

	const canClear = $derived(clearable && !loading && !disabled && value.length > 0);

	function clear(): void {
		value = '';
		ref?.focus();
	}
</script>

<span
	data-slot="search-field"
	data-size={size}
	data-shape={shape}
	class={['field row ycenter gap-xs border bg-input px-sm wfull min0', surface, fieldClass]}
>
	{#if icon}
		<span class="row ycenter xcenter shrink-0 text-muted" aria-hidden="true">
			<Icon icon={luSearch} size={15} />
		</span>
	{/if}
	<input
		bind:this={ref}
		bind:value
		type="search"
		{placeholder}
		{disabled}
		data-text-size={textSize}
		aria-invalid={invalid ? 'true' : undefined}
		aria-busy={loading ? 'true' : undefined}
		onkeydown={(event) => {
			if (event.key === 'Enter') onsubmit?.(value);
		}
		}
		class={['input wfull hfull min0', textColor, className]}
		{...restProps}
	/>
	{#if loading}
		<span
			class="row ycenter xcenter shrink-0 text-muted anim-spin"
			role="status"
			aria-label="Searching"
		>
			<Icon icon={luLoaderCircle} size={15} />
		</span>
	{:else if canClear}
		<button
			type="button"
			class="bare row ycenter xcenter shrink-0 pointer text-muted focus-ring mincurved"
			aria-label="Clear search"
			onclick={clear}
		>
			<Icon icon={luX} size={14} />
		</button>
	{:else if shortcut}
		<span class="kbd shrink-0 text-xs text-muted" aria-hidden="true">{shortcut}</span>
	{/if}
</span>
