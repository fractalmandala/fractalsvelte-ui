<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCircleCheck, luLoaderCircle, luTriangleAlert } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { useInlineEditContext } from './context.js';
	import { inlineEditPhaseText } from './inline-edit-tokens.js';

	export interface InlineEditMessageProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		text?: string;
		icon?: boolean;
		textSize?: TextSize;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		icon = true,
		textSize = 'text-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: InlineEditMessageProps = $props();

	const ctx = useInlineEditContext();

	const phase = $derived(ctx.phase());
	const error = $derived(ctx.error());
	const body = $derived(
		text ?? (error !== null ? error : inlineEditPhaseText(phase, ctx.label()))
	);
	const tone = $derived(
		error !== null || phase === 'failed'
			? 'text-danger'
			: phase === 'saved'
				? 'text-success'
				: 'text-muted'
	);
	const glyph = $derived(
		error !== null || phase === 'failed'
			? luTriangleAlert
			: phase === 'pending'
				? luLoaderCircle
				: luCircleCheck
	);
	const live = $derived(phase === 'pending' || phase === 'saved' || error !== null);
</script>

{#if body !== ''}
	<div
		bind:this={ref}
		id={ctx.messageId()}
		data-slot="inline-edit-message"
		data-phase={phase}
		role={error !== null ? 'alert' : 'status'}
		aria-live={error !== null ? undefined : 'polite'}
		aria-hidden={live ? undefined : 'true'}
		class={['row', 'ycenter', 'gap-xs', 'min0', 'ta-l', textSize, tone, className]}
		{...restProps}
	>
		{#if icon}
			<span
				class={['row', 'ycenter', 'xcenter', 'shrink-0', phase === 'pending' ? 'anim-spin' : ''].join(
					' '
				)}
				aria-hidden="true"
			>
				<Icon icon={glyph} size={13} />
			</span>
		{/if}
		<span class="grow min0">
			{#if children}
				{@render children()}
			{:else}
				{body}
			{/if}
		</span>
	</div>
{/if}
