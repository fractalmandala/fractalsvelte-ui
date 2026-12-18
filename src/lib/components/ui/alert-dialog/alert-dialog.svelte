<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLDialogAttributes } from 'svelte/elements';
	import { wrapTab } from '../../../internal/focus.js';
	import { axisProp, resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';
	import Button from '../button/button.svelte';

	interface Props extends Omit<HTMLDialogAttributes, 'open' | 'title'>, StylePropsFor<'alert-dialog'> {
		open?: boolean;
		title: string;
		description: string;
		actionLabel?: string;
		onAction?: () => void;
		trigger?: Snippet<[{ onclick: () => void }]>;
	}

	let {
		open = $bindable(false),
		title,
		description,
		actionLabel = 'Continue',
		onAction,
		trigger,
		class: className,
		...rest
	}: Props = $props();
	let dialogEl: HTMLDialogElement | undefined = $state();
	const uid = $props.id();

	const resolved = $derived(
		resolveStyle('alert-dialog', rest, {
			gap: 'gap-md',
			pad: 'pad-lg',
			surface: 'overlayed',
			shape: 'modern',
			textSize: 'text-sm',
			textColor: 'text-secondary'
		})
	);
	const s = $derived(resolved.style);

	$effect(() => {
		if (!dialogEl) return;
		if (open && !dialogEl.open) dialogEl.showModal();
		if (!open && dialogEl.open) dialogEl.close();
	});

	const act = () => {
		onAction?.();
		open = false;
	};
</script>

{#if trigger}{@render trigger({ onclick: () => (open = true) })}{/if}
<dialog
	{...resolved.attrs}
	bind:this={dialogEl}
	data-shape={s.shape}
	onkeydown={(event) => dialogEl && wrapTab(event, dialogEl)}
	role="alertdialog"
	class={['dialog box', s.surface, s.pad, s.gap, className]}
	onclose={() => (open = false)}
	aria-labelledby={`${uid}-title`}
	aria-describedby={`${uid}-desc`}
>
	<header class="box gap-xs">
		<h2 id={`${uid}-title`} class="weight-600" data-text-size="text-lg">{title}</h2>
		<p id={`${uid}-desc`} class={s.textColor} data-text-size={s.textSize}>{description}</p>
	</header>
	<footer class="row xright gap-sm">
		<Button
			{...axisProp('button', 'variant', 'outline')}
			{...axisProp('button', 'size', 'h-md')}
			{...(s.shape ? axisProp('button', 'shape', s.shape) : {})}
			onclick={() => (open = false)}
		>
			Cancel
		</Button>
		<Button
			{...axisProp('button', 'variant', 'primary')}
			{...axisProp('button', 'size', 'h-md')}
			{...(s.shape ? axisProp('button', 'shape', s.shape) : {})}
			onclick={act}
		>
			{actionLabel}
		</Button>
	</footer>
</dialog>
