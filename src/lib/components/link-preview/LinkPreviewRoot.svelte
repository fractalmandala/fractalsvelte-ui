<script lang="ts">
	import {
		LinkPreview as BitsLinkPreview,
		type LinkPreviewRootProps as BitsLinkPreviewRootProps
	} from 'bits-ui';

	export type LinkPreviewRootProps = BitsLinkPreviewRootProps;

	let {
		open = $bindable(false),
		openDelay = 300,
		closeDelay = 150,
		disabled = false,
		ignoreNonKeyboardFocus = false,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: LinkPreviewRootProps = $props();
</script>

<BitsLinkPreview.Root
	bind:open
	{openDelay}
	{closeDelay}
	{disabled}
	{ignoreNonKeyboardFocus}
	{onOpenChange}
	{onOpenChangeComplete}
>
	{@render children?.()}
</BitsLinkPreview.Root>
