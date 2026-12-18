<script lang="ts">
	import { Combobox as BitsCombobox } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface ComboboxOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props extends StylePropsFor<'combobox'> {
		items: ComboboxOption[];
		value?: string;
		placeholder?: string;
		label?: string;
		emptyText?: string;
		class?: string;
	}

	let {
		items,
		value = $bindable(''),
		placeholder = 'Search…',
		label,
		emptyText = 'No results',
		class: className,
		...rest
	}: Props = $props();

	let query = $state('');
	let open = $state(false);
	let fieldEl: HTMLElement | undefined = $state();

	const resolved = $derived(
		resolveStyle('combobox', rest, {
			size: 'h-bs',
			shape: 'mincurved',
			surface: 'overlayed',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
	const selectedLabel = $derived(items.find((item) => item.value === value)?.label ?? '');
	const filtered = $derived(
		items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
	);
</script>

<BitsCombobox.Root type="single" bind:value={value as string} bind:open>
	<div
		bind:this={fieldEl}
		class={['field border bg-input px-xs row ycenter gap-xs', className]}
		data-size={s.size}
		data-shape={s.shape}
	>
		<BitsCombobox.Input
			class={['input wfull', s.textColor]}
			data-text-size={s.textSize}
			{placeholder}
			aria-label={label}
			defaultValue={selectedLabel}
			oninput={(event: Event) => {
				query = (event.currentTarget as HTMLInputElement).value;
				open = true;
			}}
			onclick={() => (open = true)}
		/>
		<Icon icon={luChevronDown} />
	</div>
	<BitsCombobox.Portal>
		<BitsCombobox.Content
			customAnchor={fieldEl}
			sideOffset={6}
			data-overlay="select"
			data-shape={s.shape}
			class={['floating pad-xs box gap-xs', s.surface]}
		>
			{#each filtered as item (item.value)}
				<BitsCombobox.Item
					value={item.value}
					label={item.label}
					disabled={item.disabled}
					data-size="h-md"
					data-text-size={s.textSize}
					class={['item row ycenter px-sm', s.textColor]}
				>
					{item.label}
				</BitsCombobox.Item>
			{:else}
				<p class="text-muted px-sm" data-text-size={s.textSize}>{emptyText}</p>
			{/each}
		</BitsCombobox.Content>
	</BitsCombobox.Portal>
</BitsCombobox.Root>
