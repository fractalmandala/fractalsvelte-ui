<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs as BitsTabs } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface TabItem {
		value: string;
		label: string;
	}

	interface Props extends StylePropsFor<'tabs'> {
		items: TabItem[];
		value?: string;
		label?: string;
		class?: string;
		children?: Snippet<[string]>;
	}

	let { items, value = $bindable(items[0]?.value ?? ''), label, class: className, children, ...rest }: Props =
		$props();

	const resolved = $derived(
		resolveStyle('tabs', rest, {
			gap: 'gap-md',
			surface: 'paneled',
			variant: 'ghost',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsTabs.Root bind:value class={['box', s.gap, className]}>
	<BitsTabs.List class={['row wrap gap-xs pad-xs', s.surface]} data-shape={s.shape} aria-label={label}>
		{#each items as item (item.value)}
			<BitsTabs.Trigger
				value={item.value}
				data-variant={s.variant}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
				class={['row xcenter ycenter px-md pointer focus-ring', s.textColor]}
			>
				{item.label}
			</BitsTabs.Trigger>
		{/each}
	</BitsTabs.List>
	{#each items as item (item.value)}
		<BitsTabs.Content value={item.value} class={['box', s.textColor]} data-text-size={s.textSize}>
			{@render children?.(item.value)}
		</BitsTabs.Content>
	{/each}
</BitsTabs.Root>
