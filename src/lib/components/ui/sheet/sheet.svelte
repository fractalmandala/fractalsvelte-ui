<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLDialogAttributes } from 'svelte/elements';
	import { wrapTab } from '../../../internal/focus.js';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends Omit<HTMLDialogAttributes, 'open' | 'title'>, StylePropsFor<'sheet'> {
		open?: boolean;
		title: string;
		description?: string;
		trigger?: Snippet<[{ onclick: () => void }]>;
		children?: Snippet;
	}

	let { open = $bindable(false), title, description, trigger, class: className, children, ...rest }: Props =
		$props();
	let dialogEl: HTMLDialogElement | undefined = $state();

	const resolved = $derived(
		resolveStyle('sheet', rest, {
			gap: 'gap-md',
			pad: 'pad-lg',
			surface: 'overlayed',
			shape: 'rect',
			side: 'right',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);

	$effect(() => {
		if (!dialogEl) return;
		if (open && !dialogEl.open) dialogEl.showModal();
		if (!open && dialogEl.open) dialogEl.close();
	});
</script>

{#if trigger}{@render trigger({ onclick: () => (open = true) })}{/if}
<dialog
	{...resolved.attrs}
	bind:this={dialogEl}
	data-shape={s.shape}
	onkeydown={(event) => dialogEl && wrapTab(event, dialogEl)}
	class={['dialog sheet box', s.surface, s.pad, s.gap, s.side && `at-${s.side}`, className]}
	onclose={() => (open = false)}
>
	<header class="box gap-xs">
		<h2 class="weight-600" data-text-size="text-lg">{title}</h2>
		{#if description}<p class="text-secondary" data-text-size={s.textSize}>{description}</p>{/if}
	</header>
	<div data-text-size={s.textSize} class={s.textColor}>{@render children?.()}</div>
	<footer class="row xright gap-sm">
		<button
			type="button"
			data-variant="outline"
			data-size="h-md"
			data-shape="mincurved"
			onclick={() => (open = false)}
			class="row xcenter ycenter px-md pointer focus-ring"
		>
			Close
		</button>
	</footer>
</dialog>
