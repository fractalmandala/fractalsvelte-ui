<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { setSwipeActionsContext } from './context.js';

	export interface SwipeActionsRootProps
		extends Omit<HTMLAttributes<HTMLUListElement>, 'class' | 'children'> {
		label?: string;
		gap?: Gap;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SwipeActionsRootProps = $props();

	let openId = $state<string | null>(null);

	setSwipeActionsContext({
		openId: () => openId,
		claim: (id) => {
			openId = id;
			return true;
		},
		release: (id) => {
			if (openId === id) openId = null;
		},
		isClaimed: (id) => openId === null || openId === id
	});
</script>

<ul
	bind:this={ref}
	role="list"
	aria-label={label}
	data-slot="swipe-actions-root"
	class={['box', gap, 'wfull', 'min0', className]}
	{...restProps}
>
	{@render children?.()}
</ul>
