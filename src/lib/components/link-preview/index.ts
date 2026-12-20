import LinkPreviewArrow, { type LinkPreviewArrowProps } from './LinkPreviewArrow.svelte';
import LinkPreviewContent, { type LinkPreviewContentProps } from './LinkPreviewContent.svelte';
import LinkPreviewPortal, { type LinkPreviewPortalProps } from './LinkPreviewPortal.svelte';
import LinkPreviewRoot, { type LinkPreviewRootProps } from './LinkPreviewRoot.svelte';
import LinkPreviewTrigger, { type LinkPreviewTriggerProps } from './LinkPreviewTrigger.svelte';

export const LinkPreview = {
	Root: LinkPreviewRoot,
	Trigger: LinkPreviewTrigger,
	Portal: LinkPreviewPortal,
	Content: LinkPreviewContent,
	Arrow: LinkPreviewArrow
} as const;

export type {
	LinkPreviewArrowProps,
	LinkPreviewContentProps,
	LinkPreviewPortalProps,
	LinkPreviewRootProps,
	LinkPreviewTriggerProps
};
