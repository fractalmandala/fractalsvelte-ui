<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luLoaderCircle, luSearch, luX } from '@fractaldesign/icons/lucide';
	import { Combobox as BitsCombobox, type ComboboxInputProps as BitsComboboxInputProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size } from '../../tokens.js';
	import { useAutocompleteContext } from './context.js';

	export interface AutocompleteInputProps
		extends Omit<BitsComboboxInputProps, 'class' | 'size' | 'shape' | 'child' | 'children'> {
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		icon?: boolean;
		clearable?: boolean;
		loading?: boolean;
		invalid?: boolean;
		fieldClass?: ClassValue;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		shape = 'modern',
		surface,
		icon = true,
		clearable = true,
		loading = false,
		invalid = false,
		defaultValue,
		clearOnDeselect = false,
		fieldClass,
		oninput,
		ref = $bindable(null),
		class: className,
		...restProps
	}: AutocompleteInputProps = $props();

	const autocomplete = useAutocompleteContext();

	const canClear = $derived(clearable && !loading && autocomplete.hasText());

	function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }) {
		autocomplete.setQuery(event.currentTarget.value);
		oninput?.(event);
	}
</script>

<span
	data-slot="autocomplete-field"
	data-size={size}
	data-shape={shape}
	class={['field row ycenter gap-xs border bg-input px-sm wfull min0', surface, fieldClass]}
>
	{#if icon}
		<span class="row ycenter xcenter shrink-0 text-muted" aria-hidden="true">
			<Icon icon={luSearch} size={15} />
		</span>
	{/if}
	<BitsCombobox.Input
		{defaultValue}
		{clearOnDeselect}
		oninput={handleInput}
		bind:ref
		aria-invalid={invalid ? 'true' : undefined}
		class={['input wfull hfull min0 text-sm text-primary', className]}
		{...restProps}
	/>
	{#if loading}
		<span
			class="row ycenter xcenter shrink-0 text-muted anim-spin"
			role="status"
			aria-label="Loading suggestions"
		>
			<Icon icon={luLoaderCircle} size={15} />
		</span>
	{:else if canClear}
		<button
			type="button"
			class="bare row ycenter xcenter shrink-0 pointer text-muted focus-ring mincurved"
			aria-label="Clear text"
			onclick={() => autocomplete.clear()}
		>
			<Icon icon={luX} size={14} />
		</button>
	{/if}
</span>
