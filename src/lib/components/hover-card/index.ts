import HoverCardArrow, { type HoverCardArrowProps } from './HoverCardArrow.svelte';
import HoverCardClose, { type HoverCardCloseProps } from './HoverCardClose.svelte';
import HoverCardContent, { type HoverCardContentProps } from './HoverCardContent.svelte';
import HoverCardPortal, { type HoverCardPortalProps } from './HoverCardPortal.svelte';
import HoverCardRoot, { type HoverCardRootProps } from './HoverCardRoot.svelte';
import HoverCardTrigger, { type HoverCardTriggerProps } from './HoverCardTrigger.svelte';

export const HoverCard = {
	Root: HoverCardRoot,
	Trigger: HoverCardTrigger,
	Portal: HoverCardPortal,
	Content: HoverCardContent,
	Arrow: HoverCardArrow,
	Close: HoverCardClose
} as const;

export type {
	HoverCardArrowProps,
	HoverCardCloseProps,
	HoverCardContentProps,
	HoverCardPortalProps,
	HoverCardRootProps,
	HoverCardTriggerProps
};
