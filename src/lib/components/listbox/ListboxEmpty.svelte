<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luSearch } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface ListboxEmptyProps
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
		text = 'No options',
		icon = true,
		textSize = 'text-sm',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxEmptyProps = $props();
</script>

<div
	bind:this={ref}
	role="presentation"
	data-slot="listbox-empty"
	class={['row ycenter gap-sm wfull px-sm py-md ta-l select-none', textSize, textColor, className]}
	{...restProps}
>
	{#if icon}
		<span class="row ycenter xcenter shrink-0" aria-hidden="true">
			<Icon icon={luSearch} size={14} />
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
