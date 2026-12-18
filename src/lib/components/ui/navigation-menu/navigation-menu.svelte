<script lang="ts">
	import { NavigationMenu as BitsNavigationMenu } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface NavSection {
		label: string;
		href?: string;
		links?: { label: string; href: string; description?: string }[];
	}

	interface Props extends StylePropsFor<'navigation-menu'> {
		sections: NavSection[];
		label?: string;
		class?: string;
	}

	let { sections, label = 'Main', class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('navigation-menu', rest, {
			gap: 'gap-xs',
			surface: 'overlayed',
			variant: 'ghost',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsNavigationMenu.Root aria-label={label} class={['relative', className]}>
	<BitsNavigationMenu.List class={['row wrap', s.gap]}>
		{#each sections as section (section.label)}
			<BitsNavigationMenu.Item>
				{#if section.links}
					<BitsNavigationMenu.Trigger
						data-variant={s.variant}
						data-size={s.size}
						data-shape={s.shape}
						data-text-size={s.textSize}
						class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
					>
						{section.label}
					</BitsNavigationMenu.Trigger>
					<BitsNavigationMenu.Content
						data-shape={s.shape}
						data-text-size={s.textSize}
						class={['absolute floating pad-xs box gap-xs', s.surface, s.textColor]}
					>
						{#each section.links as link (link.href)}
							<BitsNavigationMenu.Link href={link.href} class="item box gap-xs px-sm py-xs">
								<span>{link.label}</span>
								{#if link.description}<span class="text-muted text-xs">{link.description}</span>{/if}
							</BitsNavigationMenu.Link>
						{/each}
					</BitsNavigationMenu.Content>
				{:else}
					<BitsNavigationMenu.Link
						href={section.href}
						data-variant={s.variant}
						data-size={s.size}
						data-shape={s.shape}
						data-text-size={s.textSize}
						class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
					>
						{section.label}
					</BitsNavigationMenu.Link>
				{/if}
			</BitsNavigationMenu.Item>
		{/each}
	</BitsNavigationMenu.List>
</BitsNavigationMenu.Root>
