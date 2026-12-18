<script lang="ts">
	import { Select as BitsSelect } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface SelectOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props extends StylePropsFor<'select'> {
		items: SelectOption[];
		value?: string;
		placeholder?: string;
		name?: string;
		label?: string;
		disabled?: boolean;
		class?: string;
	}

	let {
		items,
		value = $bindable(''),
		placeholder = 'Select…',
		name,
		label,
		disabled = false,
		class: className,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('select', rest, {
			size: 'h-bs',
			shape: 'mincurved',
			surface: 'overlayed',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
	const selected = $derived(items.find((item) => item.value === value));
</script>

<BitsSelect.Root type="single" bind:value {name} {disabled}>
	<BitsSelect.Trigger
		class={['field border bg-input px-xs row ycenter xbetween pointer focus-ring', s.textColor, className]}
		data-variant={s.variant}
		data-size={s.size}
		data-shape={s.shape}
		data-text-size={s.textSize}
		aria-label={label}
	>
		<span class={[!selected && 'text-muted']}>{selected?.label ?? placeholder}</span>
		<Icon icon={luChevronDown} />
	</BitsSelect.Trigger>
	<BitsSelect.Portal>
		<BitsSelect.Content
			sideOffset={4}
			data-overlay="select"
			data-shape={s.shape}
			class={['floating pad-xs', s.surface]}
		>
			<BitsSelect.Viewport class="box gap-xs">
				{#each items as item (item.value)}
					<BitsSelect.Item
						value={item.value}
						label={item.label}
						disabled={item.disabled}
						data-size="h-md"
						data-text-size={s.textSize}
						class={['item row ycenter px-sm', s.textColor]}
					>
						{item.label}
					</BitsSelect.Item>
				{/each}
			</BitsSelect.Viewport>
		</BitsSelect.Content>
	</BitsSelect.Portal>
</BitsSelect.Root>
