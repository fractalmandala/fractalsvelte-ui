<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setTagContext } from './context.js';
	import {
		defaultTagGap,
		defaultTagShape,
		defaultTagSize,
		defaultTagTextSize,
		defaultTagVariant,
		type TagGap,
		type TagShape,
		type TagSize,
		type TagTextSize,
		type TagTone,
		type TagVariant
	} from './tag-tokens.js';

	export interface TagRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role' | 'disabled'> {
		label?: string;
		labelledBy?: string;
		variant?: TagVariant;
		tone?: TagTone;
		size?: TagSize;
		shape?: TagShape;
		textSize?: TagTextSize;
		gap?: TagGap;
		wrap?: boolean;
		disabled?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		labelledBy,
		variant = defaultTagVariant,
		tone,
		size = defaultTagSize,
		shape = defaultTagShape,
		textSize = defaultTagTextSize,
		gap = defaultTagGap,
		wrap = true,
		disabled = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TagRootProps = $props();

	setTagContext({
		variant: () => variant,
		tone: () => tone,
		size: () => size,
		shape: () => shape,
		textSize: () => textSize,
		gap: () => gap,
		disabled: () => disabled
	});
</script>

<div
	bind:this={ref}
	data-slot="tag-root"
	role="list"
	aria-label={label}
	aria-labelledby={labelledBy}
	class={['row', wrap ? 'wrap' : '', gap, 'min0', disabled ? 'dim' : '', className]}
	{...restProps}
>
	{@render children?.()}
</div>
