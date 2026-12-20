<script lang="ts">
	import {
		LinkPreview as BitsLinkPreview,
		type LinkPreviewTriggerProps as BitsLinkPreviewTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface LinkPreviewTriggerProps extends Omit<BitsLinkPreviewTriggerProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: LinkPreviewTriggerProps = $props();
</script>

<BitsLinkPreview.Trigger
	bind:ref
	data-slot="link-preview-trigger"
	data-variant="link"
	class={['inline weight-500 mincurved focus-ring pointer', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsLinkPreview.Trigger>
