<script lang="ts">
	import {
		LinkPreview as BitsLinkPreview,
		type LinkPreviewPortalProps as BitsLinkPreviewPortalProps
	} from 'bits-ui';

	export type LinkPreviewPortalProps = BitsLinkPreviewPortalProps;

	let { children, ...restProps }: LinkPreviewPortalProps = $props();
</script>

<BitsLinkPreview.Portal {...restProps}>
	{@render children?.()}
</BitsLinkPreview.Portal>
