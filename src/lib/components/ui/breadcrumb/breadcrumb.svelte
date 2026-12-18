<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface Crumb {
		label: string;
		href?: string;
	}

	interface Props extends HTMLAttributes<HTMLElement>, StylePropsFor<'breadcrumb'> {
		items: Crumb[];
	}

	let { items, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('breadcrumb', rest, {
			gap: 'gap-xs',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<nav {...resolved.attrs} aria-label="Breadcrumb" data-text-size={s.textSize} class={[s.textColor, className]}>
	<ol class={['row wrap ycenter', s.gap]}>
		{#each items as item, index (index)}
			{@const last = index === items.length - 1}
			<li class={['row ycenter', s.gap]}>
				{#if last || !item.href}
					<span aria-current={last ? 'page' : undefined} class={last ? 'weight-600' : 'text-muted'}>
						{item.label}
					</span>
				{:else}
					<a href={item.href} class="text-secondary">{item.label}</a>
				{/if}
				{#if !last}<span class="text-muted"><Icon icon={luChevronRight} /></span>{/if}
			</li>
		{/each}
	</ol>
</nav>
