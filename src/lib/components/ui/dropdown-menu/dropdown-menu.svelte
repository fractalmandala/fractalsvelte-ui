<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as BitsDropdownMenu } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface MenuItem {
		label: string;
		onSelect?: () => void;
		disabled?: boolean;
		destructive?: boolean;
	}

	interface Props extends StylePropsFor<'dropdown-menu'> {
		items: MenuItem[];
		menuLabel?: string;
		class?: string;
		trigger: Snippet<[Record<string, unknown>]>;
	}

	let { items, menuLabel, class: className, trigger, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('dropdown-menu', rest, {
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

<BitsDropdownMenu.Root>
	<BitsDropdownMenu.Trigger>
		{#snippet child({ props })}
			{@render trigger(props)}
		{/snippet}
	</BitsDropdownMenu.Trigger>
	<BitsDropdownMenu.Portal>
		<BitsDropdownMenu.Content
			sideOffset={6}
			align="start"
			data-overlay="menu"
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['floating box', s.surface, s.pad, s.gap, s.textColor, className]}
		>
			{#if menuLabel}<div class="text-muted text-xs px-sm">{menuLabel}</div>{/if}
			{#each items as item (item.label)}
				<BitsDropdownMenu.Item
					disabled={item.disabled}
					onSelect={item.onSelect}
					data-size={s.size}
					data-destructive={item.destructive ? '' : undefined}
					class="item row ycenter px-sm"
				>
					{item.label}
				</BitsDropdownMenu.Item>
			{/each}
		</BitsDropdownMenu.Content>
	</BitsDropdownMenu.Portal>
</BitsDropdownMenu.Root>
