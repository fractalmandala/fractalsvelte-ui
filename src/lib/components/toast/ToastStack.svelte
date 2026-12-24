<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { getToastRootContext } from './context.js';
	import { DEFAULT_TOAST_LIMIT } from './toast-tokens.js';
	import type { Gap } from '../../tokens.js';
	import ToastItem from './ToastItem.svelte';

	export interface ToastStackProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		limit?: number;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap,
		limit = DEFAULT_TOAST_LIMIT,
		class: className,
		children,
		...restProps
	}: ToastStackProps = $props();

	const rootCtx = getToastRootContext();

	const controller = $derived(rootCtx?.controller());
	const stackGap = $derived(gap ?? rootCtx?.gap() ?? 'gap-sm');
	const managed = $derived(controller ? controller.toasts.slice(0, limit) : []);
	const ordered = $derived(
		(rootCtx?.side() ?? 'bottom') === 'top' ? managed : [...managed].reverse()
	);
</script>

<div data-slot="toast-stack" class={['box wmax ta-l', stackGap, className]} {...restProps}>
	{#if controller}
		{#each ordered as record (record.id)}
			<ToastItem
				id={record.id}
				open={record.open}
				title={record.title}
				description={record.description}
				tone={record.tone}
				duration={record.duration}
				dismissible={record.dismissible}
				action={record.action}
				version={record.version}
				onclose={() => controller?.dismiss(record.id)}
				onhidden={() => controller?.remove(record.id)}
			/>
		{/each}
	{/if}
	{@render children?.()}
</div>
