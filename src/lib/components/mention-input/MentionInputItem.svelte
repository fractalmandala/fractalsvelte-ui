<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useMentionInputContext, type MentionOptionEntry } from './context.js';

	export interface MentionInputItemState {
		highlighted: boolean;
	}

	export interface MentionInputItemProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'value' | 'onblur'> {
		value: string;
		label?: string;
		detail?: string;
		disabled?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		leading?: Snippet<[MentionInputItemState]>;
		trailing?: Snippet<[MentionInputItemState]>;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[MentionInputItemState]>;
	}

	let {
		value,
		label,
		detail,
		disabled = false,
		textSize = 'text-sm',
		textColor = 'text-primary',
		leading,
		trailing,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MentionInputItemProps = $props();

	const ctx = useMentionInputContext();
	const entryId = $derived(ctx.uid(value));

	const entry = $derived<MentionOptionEntry>({
		id: entryId,
		value,
		label: () => label ?? value,
		detail: () => detail ?? '',
		disabled: () => disabled,
		node: () => ref
	});

	$effect(() => {
		return ctx.register(entry);
	});

	const highlighted = $derived(ctx.isHighlighted(entryId));
	const state = $derived<MentionInputItemState>({ highlighted });
</script>

<div
	bind:this={ref}
	id={entryId}
	role="option"
	tabindex={-1}
	aria-selected={highlighted}
	aria-disabled={disabled || undefined}
	data-slot="mention-input-item"
	data-highlighted={highlighted || undefined}
	class={[
		'row ycenter gap-sm wfull px-sm py-xs mincurved select-none pointer focus-none',
		textSize,
		disabled ? 'text-muted' : highlighted ? 'bg-panel weight-500' : textColor,
		className
	]}
	onpointermove={(event: PointerEvent & { currentTarget: HTMLDivElement }) => {
		if (event.pointerType === 'mouse' && !disabled) ctx.hover(entryId);
	}}
	onpointerdown={(event: PointerEvent) => event.preventDefault()}
	onclick={() => {
		if (disabled) return;
		ctx.accept(entryId);
	}}
	{...restProps}
>
	{#if leading}
		<span class="row ycenter xcenter shrink-0" aria-hidden="true">{@render leading(state)}</span>
	{/if}
	<span class="box grow min0">
		<span class="truncate">
			{#if children}
				{@render children(state)}
			{:else}
				{label ?? value}
			{/if}
		</span>
		{#if detail}
			<span class="truncate text-xs text-muted">{detail}</span>
		{/if}
	</span>
	{#if trailing}
		<span class="row ycenter gap-xs shrink-0 text-xs text-muted">{@render trailing(state)}</span>
	{/if}
</div>
