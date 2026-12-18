<script lang="ts">
	import { Toolbar as BitsToolbar } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface ToolbarGroupItem {
		value: string;
		label: string;
	}

	interface Props extends StylePropsFor<'toolbar-group'> {
		items: ToolbarGroupItem[];
		value?: string;
		label: string;
		class?: string;
	}

	let { items, value = $bindable(''), label, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toolbar-group', rest, {
			gap: 'gap-xs',
			variant: 'outline',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsToolbar.Group type="single" bind:value aria-label={label} class={['row', s.gap, className]}>
	{#each items as item (item.value)}
		<BitsToolbar.GroupItem
			value={item.value}
			data-variant={s.variant}
			data-size={s.size}
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
		>
			{item.label}
		</BitsToolbar.GroupItem>
	{/each}
</BitsToolbar.Group>
