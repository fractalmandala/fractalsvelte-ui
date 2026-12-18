<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface SidebarLink {
		label: string;
		href: string;
	}

	export interface SidebarGroup {
		label: string;
		links: SidebarLink[];
	}

	interface Props extends HTMLAttributes<HTMLElement>, StylePropsFor<'sidebar'> {
		groups: SidebarGroup[];
		current?: string;
		title?: string;
	}

	let { groups, current, title = 'Menu', class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('sidebar', rest, {
			gap: 'gap-md',
			pad: 'pad-md',
			surface: 'paneled',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<aside
	{...resolved.attrs}
	aria-label={title}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['box', s.surface, s.gap, s.pad, s.textColor, className]}
>
	{#each groups as group (group.label)}
		<nav class="nav-section" aria-label={group.label}>
			<span class="nav-header text-muted">{group.label}</span>
			<div class="box gap-xs">
				{#each group.links as link (link.href)}
					<a href={link.href} class="nav-link" aria-current={current === link.href ? 'page' : undefined}>
						{link.label}
					</a>
				{/each}
			</div>
		</nav>
	{/each}
</aside>
