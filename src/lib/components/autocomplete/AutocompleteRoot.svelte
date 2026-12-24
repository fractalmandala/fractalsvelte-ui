<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ComboboxRootProps } from '../combobox/index.js';
	import { Combobox } from '../combobox/index.js';
	import { setAutocompleteContext } from './context.js';

	export interface AutocompleteItemOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	export interface AutocompleteRootProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'value' | 'items' | 'open'> {
		type?: 'single' | 'multiple';
		value?: string | string[];
		open?: boolean;
		inputValue?: string;
		items?: AutocompleteItemOption[];
		disabled?: boolean;
		required?: boolean;
		name?: string;
		loop?: boolean;
		allowDeselect?: boolean;
		onValueChange?: (value: string | string[]) => void;
		onInputValueChange?: (inputValue: string) => void;
		onOpenChange?: (open: boolean) => void;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		type = 'single',
		value = $bindable(''),
		open = $bindable(false),
		inputValue = $bindable(''),
		items,
		disabled = false,
		required = false,
		name,
		loop = false,
		allowDeselect = false,
		onValueChange,
		onInputValueChange,
		onOpenChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AutocompleteRootProps = $props();

	setAutocompleteContext({
		type: () => type,
		hasText: () => inputValue.length > 0,
		setQuery: (next) => {
			inputValue = next;
			onInputValueChange?.(next);
		},
		clear: () => {
			inputValue = '';
			value = type === 'multiple' ? [] : '';
		}
	});

	function handleValueChange(next: string | string[]) {
		value = next;
		onValueChange?.(next);
	}

	function handleOpenChange(next: boolean) {
		open = next;
		onOpenChange?.(next);
	}

	const rootArgs = $derived({
		type,
		open,
		value,
		inputValue,
		items,
		disabled,
		required,
		name,
		loop,
		allowDeselect,
		onValueChange: handleValueChange,
		onOpenChange: handleOpenChange
	} as ComboboxRootProps);
</script>

<span
	bind:this={ref}
	data-slot="autocomplete"
	class={['box gap-xs wfull min0', className]}
	{...restProps}
>
	<Combobox.Root {...rootArgs}>
		{@render children?.()}
	</Combobox.Root>
</span>
