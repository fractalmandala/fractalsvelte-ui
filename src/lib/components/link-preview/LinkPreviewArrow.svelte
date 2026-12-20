<script lang="ts">
	import {
		LinkPreview as BitsLinkPreview,
		type LinkPreviewArrowProps as BitsLinkPreviewArrowProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface LinkPreviewArrowProps extends Omit<BitsLinkPreviewArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor = 'text-inverse',
		width = 12,
		height = 6,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: LinkPreviewArrowProps = $props();
</script>

<BitsLinkPreview.Arrow
	{width}
	{height}
	bind:ref
	data-slot="link-preview-arrow"
	class={[textColor, className]}
	{...restProps}
	{child}
	{children}
/>
