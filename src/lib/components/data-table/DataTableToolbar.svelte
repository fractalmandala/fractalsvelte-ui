<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useDataTableContext } from './context.js';

	export type DataTableToolbarMove = 'prev' | 'next' | 'first' | 'last';

	export interface DataTableToolbarProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'> {
		label?: string;
		loop?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Table controls',
		loop = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: DataTableToolbarProps = $props();

	const table = useDataTableContext();

	const SELECTOR =
		'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

	function focusables(): HTMLElement[] {
		if (!ref) return [];
		const nodes = Array.from(ref.querySelectorAll<HTMLElement>(SELECTOR));
		return nodes.filter((node) => node.getClientRects().length > 0);
	}

	function move(where: DataTableToolbarMove) {
		const list = focusables();
		if (list.length === 0) return;
		const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const at = active ? list.indexOf(active) : -1;
		let next = where === 'first' ? 0 : where === 'last' ? list.length - 1 : at + (where === 'next' ? 1 : -1);
		if (next < 0) next = loop ? list.length - 1 : 0;
		if (next > list.length - 1) next = loop ? 0 : list.length - 1;
		const target = list[where === 'prev' && at < 0 ? list.length - 1 : next];
		if (!target || target === active) return;
		target.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			move('next');
			return;
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			move('prev');
			return;
		}
		if (event.key === 'Home') {
			event.preventDefault();
			move('first');
			return;
		}
		if (event.key === 'End') {
			event.preventDefault();
			move('last');
		}
	}
</script>

<div
	bind:this={ref}
	role="toolbar"
	aria-label={label}
	data-slot="data-table-toolbar"
	data-filtered={table.query() ? 'true' : undefined}
	class={['row ycenter wrap gap-sm wfull min0 px-sm py-xs bb-sub', className]}
	onkeydown={handleKeydown}
	{...restProps}
>
	{@render children?.()}
</div>
