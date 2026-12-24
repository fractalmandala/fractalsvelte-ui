<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luListTree } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface TreeEmptyProps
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
		text = 'Nothing to show',
		icon = true,
		textSize = 'text-sm',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TreeEmptyProps = $props();
</script>

<div
	bind:this={ref}
	role="presentation"
	data-slot="tree-empty"
	class={['row ycenter gap-sm wfull min0 px-xs py-md ta-l select-none', textSize, textColor, className]}
	{...restProps}
>
	{#if icon}
		<span class="row xcenter ycenter shrink-0" aria-hidden="true">
			<Icon icon={luListTree} size={14} />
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
