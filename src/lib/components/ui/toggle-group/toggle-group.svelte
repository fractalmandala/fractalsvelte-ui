<script lang="ts">
	import { ToggleGroup as BitsToggleGroup } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface ToggleOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props extends StylePropsFor<'toggle-group'> {
		items: ToggleOption[];
		value?: string | string[];
		multiple?: boolean;
		label: string;
		class?: string;
	}

	let { items, value = $bindable(), multiple = false, label, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toggle-group', rest, {
			gap: 'gap-xs',
			variant: 'outline',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

{#snippet groupItems()}
	{#each items as item (item.value)}
		<BitsToggleGroup.Item
			value={item.value}
			disabled={item.disabled}
			data-variant={s.variant}
			data-size={s.size}
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['row xcenter ycenter px-md pointer focus-ring', s.textColor]}
		>
			{item.label}
		</BitsToggleGroup.Item>
	{/each}
{/snippet}

{#if multiple}
	<BitsToggleGroup.Root
		type="multiple"
		bind:value={value as string[]}
		aria-label={label}
		class={['row', s.gap, className]}
	>
		{@render groupItems()}
	</BitsToggleGroup.Root>
{:else}
	<BitsToggleGroup.Root
		type="single"
		bind:value={value as string}
		aria-label={label}
		class={['row', s.gap, className]}
	>
		{@render groupItems()}
	</BitsToggleGroup.Root>
{/if}
