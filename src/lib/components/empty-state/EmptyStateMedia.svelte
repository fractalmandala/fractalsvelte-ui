<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { Icon } from '@fractaldesign/icons';
	import type { IconData } from '@fractaldesign/icons';
	import { luInbox } from '@fractaldesign/icons/lucide';
	import { defaultShape, type Shape } from '../../tokens.js';
	import { useEmptyStateContext } from './context.js';
	import { EMPTY_STATE_ICON_SIZES, EMPTY_STATE_MEDIA_SIZES } from './empty-state-tokens.js';

	export interface EmptyStateMediaProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		icon?: IconData | false;
		iconSize?: number;
		frame?: boolean;
		shape?: Shape;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		icon = luInbox,
		iconSize,
		frame = true,
		shape = defaultShape,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: EmptyStateMediaProps = $props();

	const emptyState = useEmptyStateContext();

	const glyphSize = $derived(iconSize ?? EMPTY_STATE_ICON_SIZES[emptyState.size()]);
</script>

<div
	bind:this={ref}
	role="presentation"
	data-slot="empty-state-media"
	data-framed={frame ? 'true' : 'false'}
	class={[
		'row xcenter ycenter shrink-0',
		frame ? `${EMPTY_STATE_MEDIA_SIZES[emptyState.size()]} square ${shape} bg-panel border-subtle` : '',
		className
	]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if icon}
		<span class="row xcenter ycenter text-secondary dim" aria-hidden="true">
			<Icon {icon} size={glyphSize} />
		</span>
	{/if}
</div>
