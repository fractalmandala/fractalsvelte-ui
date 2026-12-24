<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luAtSign } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useMentionInputContext } from './context.js';

	export interface MentionInputEmptyProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		text?: string;
		icon?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text = 'No matches',
		icon = true,
		textSize = 'text-sm',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MentionInputEmptyProps = $props();

	const ctx = useMentionInputContext();
</script>

{#if ctx.optionCount() === 0}
	<div
		bind:this={ref}
		role="presentation"
		data-slot="mention-input-empty"
		class={[
			'row ycenter gap-sm wfull px-sm py-md ta-l select-none',
			textSize,
			textColor,
			className
		]}
		{...restProps}
	>
		{#if icon}
			<span class="row ycenter xcenter shrink-0" aria-hidden="true">
				<Icon icon={luAtSign} size={14} />
			</span>
		{/if}
		<span class="grow min0">
			{#if children}
				{@render children()}
			{:else}
				{text}
			{/if}
		</span>
	</div>
{/if}
