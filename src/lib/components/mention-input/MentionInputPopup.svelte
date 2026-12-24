<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ContainerShape, Pad } from '../../tokens.js';
	import { useMentionInputContext } from './context.js';
	import {
		mentionPlacementClasses,
		mentionPopupFrame,
		type MentionPopupMaxHeight
	} from './mention-input-tokens.js';

	export interface MentionInputPopupProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		shape?: ContainerShape;
		maxHeight?: MentionPopupMaxHeight;
		pad?: Pad;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		shape = 'modern',
		maxHeight = 'max-h-bs',
		pad = 'pad-none',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MentionInputPopupProps = $props();

	const ctx = useMentionInputContext();

	const frame = $derived(mentionPopupFrame(maxHeight));
	const placement = $derived(mentionPlacementClasses(ctx.placement()));
</script>

{#if ctx.open()}
	<div
		bind:this={ref}
		id={ctx.listId()}
		role="listbox"
		aria-label={ctx.label()}
		data-slot="mention-input-popup"
		data-anchored={ctx.anchored() || undefined}
		class={[
			...placement,
			'box',
			'elevated',
			'select-none',
			'anim-in',
			...frame,
			shape,
			pad,
			className
		]}
		{...restProps}
	>
		{@render children?.()}
	</div>
{/if}
