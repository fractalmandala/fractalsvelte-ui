<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		resolveMeasureClass,
		type ContainerShape,
		type Gap,
		type Measure,
		type Pad,
		type TextSize
	} from '../../tokens.js';
	import {
		defaultChatSide,
		defaultChatSurface,
		type ChatSide,
		type ChatSurface
	} from './chat-bubble-tokens.js';
	import { setChatBubbleContext } from './context.js';

	export interface ChatBubbleRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'style' | 'value' | 'label' | 'icon' | 'open' | 'prefix' | 'onkeydown'
		> {
		side?: ChatSide;
		surface?: ChatSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		textSize?: TextSize;
		measure?: Measure;
		tail?: boolean;
		avatar?: Snippet;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = defaultChatSide,
		surface = defaultChatSurface,
		shape = defaultContainerShape,
		pad = 'pad-bs',
		gap = 'gap-xs',
		textSize = 'text-md',
		measure = 'measure-md',
		tail = false,
		avatar,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleRootProps = $props();

	const own = $derived(side === 'own');
	const uid = $props.id();
	const columnClass = $derived(own ? 'box xright min0' : 'box xleft min0');
	const frameClass = $derived(resolveMeasureClass(measure));

	setChatBubbleContext({
		side: () => side,
		surface: () => surface,
		shape: () => shape,
		pad: () => pad,
		gap: () => gap,
		textSize: () => textSize,
		measure: () => measure,
		tail: () => tail,
		uid: (part) => `${uid}-${part}`
	});
</script>

<div
	bind:this={ref}
	data-slot="chat-bubble"
	data-side={side}
	data-tail={tail || undefined}
	class={['row wfull ytop gap-sm', own ? 'xright' : 'xleft', className]}
	{...restProps}
>
	{#if avatar && !own}
		<div class="row ytop shrink-0" data-slot="chat-bubble-avatar">
			{@render avatar()}
		</div>
	{/if}
	<div class={[columnClass, gap, frameClass]} data-slot="chat-bubble-column">
		{@render children?.()}
	</div>
	{#if avatar && own}
		<div class="row ytop shrink-0" data-slot="chat-bubble-avatar">
			{@render avatar()}
		</div>
	{/if}
</div>
