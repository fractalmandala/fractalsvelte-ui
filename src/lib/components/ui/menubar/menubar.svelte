<script lang="ts">
	import { Menubar as BitsMenubar } from 'bits-ui';
	import type { MenuItem } from '../dropdown-menu/dropdown-menu.svelte';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface MenubarMenu {
		label: string;
		items: MenuItem[];
	}

	interface Props extends StylePropsFor<'menubar'> {
		menus: MenubarMenu[];
		label?: string;
		class?: string;
	}

	let { menus, label = 'Application', class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('menubar', rest, {
			gap: 'gap-xs',
			pad: 'pad-xs',
			surface: 'paneled',
			variant: 'ghost',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsMenubar.Root aria-label={label} data-shape={s.shape} class={['row wrap', s.surface, s.gap, s.pad, className]}>
	{#each menus as menu (menu.label)}
		<BitsMenubar.Menu>
			<BitsMenubar.Trigger
				data-variant={s.variant}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
				class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
			>
				{menu.label}
			</BitsMenubar.Trigger>
			<BitsMenubar.Portal>
				<BitsMenubar.Content
					sideOffset={6}
					align="start"
					data-overlay="menu"
					data-shape={s.shape}
					data-text-size={s.textSize}
					class={['floating overlayed pad-xs box gap-xs', s.textColor]}
				>
					{#each menu.items as item (item.label)}
						<BitsMenubar.Item
							disabled={item.disabled}
							onSelect={item.onSelect}
							data-size={s.size}
							data-destructive={item.destructive ? '' : undefined}
							class="item row ycenter px-sm"
						>
							{item.label}
						</BitsMenubar.Item>
					{/each}
				</BitsMenubar.Content>
			</BitsMenubar.Portal>
		</BitsMenubar.Menu>
	{/each}
</BitsMenubar.Root>
