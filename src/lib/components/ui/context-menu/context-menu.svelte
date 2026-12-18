<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ContextMenu as BitsContextMenu } from 'bits-ui';
	import type { MenuItem } from '../dropdown-menu/dropdown-menu.svelte';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'context-menu'> {
		items: MenuItem[];
		class?: string;
		children: Snippet;
	}

	let { items, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('context-menu', rest, {
			surface: 'overlayed',
			shape: 'mincurved',
			size: 'h-md',
			pad: 'pad-xs',
			gap: 'gap-xs',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsContextMenu.Root>
	<BitsContextMenu.Trigger
		data-shape={s.shape}
		data-text-size={s.textSize}
		class={['row xcenter ycenter wfull border pad-lg', s.textColor, className]}
	>
		{@render children()}
	</BitsContextMenu.Trigger>
	<BitsContextMenu.Portal>
		<BitsContextMenu.Content
			data-overlay="menu"
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['floating box', s.surface, s.pad, s.gap, s.textColor]}
		>
			{#each items as item (item.label)}
				<BitsContextMenu.Item
					disabled={item.disabled}
					onSelect={item.onSelect}
					data-size={s.size}
					data-destructive={item.destructive ? '' : undefined}
					class="item row ycenter px-sm"
				>
					{item.label}
				</BitsContextMenu.Item>
			{/each}
		</BitsContextMenu.Content>
	</BitsContextMenu.Portal>
</BitsContextMenu.Root>
